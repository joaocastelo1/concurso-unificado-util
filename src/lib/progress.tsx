"use client";

import type { User } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from "react";
import { getSupabase, supabaseConfigured } from "@/lib/supabase/client";

export type CardStatus = "known" | "review";

export type Attempt = {
  id: string;
  questionId: string;
  subject: string;
  selectedIndex: number | null;
  correct: boolean;
  createdAt: string;
};

export type SyncState = "local" | "syncing" | "online" | "error";

type ProgressData = {
  studied: Record<string, true>;
  cards: Record<string, CardStatus>;
  attempts: Attempt[];
};

type ProgressState = ProgressData & {
  ready: boolean;
  syncState: SyncState;
};

type Action =
  | {
      type: "hydrate";
      studied: Record<string, true>;
      cards: Record<string, CardStatus>;
      attempts: Attempt[];
    }
  | { type: "setStudied"; studied: Record<string, true> }
  | { type: "setCards"; cards: Record<string, CardStatus> }
  | { type: "addAttempt"; attempt: Attempt }
  | { type: "clear" }
  | { type: "sync"; syncState: SyncState };

type ProgressContextValue = {
  ready: boolean;
  syncState: SyncState;
  studied: Record<string, true>;
  cards: Record<string, CardStatus>;
  attempts: Attempt[];
  studiedCount: number;
  knownCount: number;
  toggleStudied: (id: string) => void;
  setCardStatus: (id: string, status: CardStatus) => void;
  recordAttempt: (attempt: {
    questionId: string;
    subject: string;
    selectedIndex: number | null;
    correct: boolean;
  }) => void;
  clearProgress: () => void;
};

const SHORTCUT_KEY = "copese-ti:atalhos-estudados:v1";
const CARD_KEY = "copese-ti:flashcards:v1";
const ATTEMPT_KEY = "copese-ti:tentativas:v1";
const MAX_ATTEMPTS = 800;

const initialState: ProgressState = {
  studied: {},
  cards: {},
  attempts: [],
  ready: false,
  syncState: supabaseConfigured ? "syncing" : "local",
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

function reducer(state: ProgressState, action: Action): ProgressState {
  switch (action.type) {
    case "hydrate":
      return {
        ...state,
        studied: action.studied,
        cards: action.cards,
        attempts: action.attempts,
        ready: true,
      };
    case "setStudied":
      return { ...state, studied: action.studied };
    case "setCards":
      return { ...state, cards: action.cards };
    case "addAttempt":
      return {
        ...state,
        attempts: [action.attempt, ...state.attempts].slice(0, MAX_ATTEMPTS),
      };
    case "clear":
      return { ...state, studied: {}, cards: {}, attempts: [] };
    case "sync":
      return { ...state, syncState: action.syncState };
    default:
      return state;
  }
}

function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // O armazenamento pode estar cheio ou bloqueado; o app continua funcionando.
  }
}

function loadLocal(): ProgressData {
  return {
    studied: readStorage<Record<string, true>>(SHORTCUT_KEY, {}),
    cards: readStorage<Record<string, CardStatus>>(CARD_KEY, {}),
    attempts: readStorage<Attempt[]>(ATTEMPT_KEY, []),
  };
}

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `local-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const stateRef = useRef<ProgressState>(state);
  const userRef = useRef<User | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    let cancelled = false;
    const local = loadLocal();

    stateRef.current = { ...stateRef.current, ...local, ready: true };
    dispatch({ type: "hydrate", ...local });

    if (!supabaseConfigured) {
      dispatch({ type: "sync", syncState: "local" });
      return;
    }

    const supabase = getSupabase();
    if (!supabase) {
      dispatch({ type: "sync", syncState: "local" });
      return;
    }

    async function bootstrap() {
      dispatch({ type: "sync", syncState: "syncing" });

      const { data: sessionData } = await supabase!.auth.getSession();
      let user = sessionData.session?.user ?? null;

      if (!user) {
        const { data, error } = await supabase!.auth.signInAnonymously();
        if (error) throw error;
        user = data.user;
      }

      if (!user) throw new Error("Não foi possível iniciar a sessão.");
      if (cancelled) return;
      userRef.current = user;

      const [shortcutResult, cardResult, attemptResult] = await Promise.all([
        supabase!.from("shortcut_progress").select("shortcut_id, studied"),
        supabase!.from("flashcard_progress").select("card_id, status"),
        supabase!
          .from("question_attempts")
          .select(
            "id, question_id, subject, selected_index, is_correct, created_at",
          )
          .order("created_at", { ascending: false })
          .limit(MAX_ATTEMPTS),
      ]);

      const firstError =
        shortcutResult.error ?? cardResult.error ?? attemptResult.error;
      if (firstError) throw firstError;

      const remoteStudied: Record<string, true> = {};
      for (const row of shortcutResult.data ?? []) {
        if (row.studied) remoteStudied[row.shortcut_id] = true;
      }

      const remoteCards: Record<string, CardStatus> = {};
      for (const row of cardResult.data ?? []) {
        if (row.status === "known" || row.status === "review") {
          remoteCards[row.card_id] = row.status;
        }
      }

      const remoteAttempts: Attempt[] = (attemptResult.data ?? []).map(
        (row) => ({
          id: row.id,
          questionId: row.question_id,
          subject: row.subject,
          selectedIndex: row.selected_index,
          correct: row.is_correct,
          createdAt: row.created_at,
        }),
      );

      const current = stateRef.current;
      const mergedStudied: Record<string, true> = {
        ...remoteStudied,
        ...current.studied,
      };
      const mergedCards: Record<string, CardStatus> = {
        ...remoteCards,
        ...current.cards,
      };

      const attemptsById = new Map<string, Attempt>();
      for (const attempt of remoteAttempts) attemptsById.set(attempt.id, attempt);
      for (const attempt of current.attempts) {
        attemptsById.set(attempt.id, attempt);
      }
      const mergedAttempts = [...attemptsById.values()]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, MAX_ATTEMPTS);

      if (cancelled) return;

      stateRef.current = {
        ...current,
        studied: mergedStudied,
        cards: mergedCards,
        attempts: mergedAttempts,
        ready: true,
      };
      dispatch({
        type: "hydrate",
        studied: mergedStudied,
        cards: mergedCards,
        attempts: mergedAttempts,
      });
      writeStorage(SHORTCUT_KEY, mergedStudied);
      writeStorage(CARD_KEY, mergedCards);
      writeStorage(ATTEMPT_KEY, mergedAttempts);

      const studiedRows = Object.keys(mergedStudied).map((shortcutId) => ({
        user_id: user!.id,
        shortcut_id: shortcutId,
        studied: true,
      }));
      const cardRows = Object.entries(mergedCards).map(([cardId, status]) => ({
        user_id: user!.id,
        card_id: cardId,
        status,
      }));
      const attemptRows = mergedAttempts.map((attempt) => ({
        id: attempt.id,
        user_id: user!.id,
        question_id: attempt.questionId,
        subject: attempt.subject,
        selected_index: attempt.selectedIndex,
        is_correct: attempt.correct,
        created_at: attempt.createdAt,
      }));

      const writes = [];
      if (studiedRows.length) {
        writes.push(
          supabase!
            .from("shortcut_progress")
            .upsert(studiedRows, { onConflict: "user_id,shortcut_id" }),
        );
      }
      if (cardRows.length) {
        writes.push(
          supabase!
            .from("flashcard_progress")
            .upsert(cardRows, { onConflict: "user_id,card_id" }),
        );
      }
      if (attemptRows.length) {
        writes.push(
          supabase!
            .from("question_attempts")
            .upsert(attemptRows, { onConflict: "id" }),
        );
      }

      if (writes.length) {
        const results = await Promise.all(writes);
        const writeError = results.find((result) => result.error)?.error;
        if (writeError) throw writeError;
      }

      if (!cancelled) dispatch({ type: "sync", syncState: "online" });
    }

    bootstrap().catch(() => {
      if (!cancelled) dispatch({ type: "sync", syncState: "error" });
    });

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleStudied = useCallback((id: string) => {
    const current = stateRef.current;
    const next = { ...current.studied };
    const willStudy = !next[id];
    if (willStudy) next[id] = true;
    else delete next[id];

    stateRef.current = { ...current, studied: next };
    dispatch({ type: "setStudied", studied: next });
    writeStorage(SHORTCUT_KEY, next);

    const supabase = getSupabase();
    const user = userRef.current;
    if (!supabase || !user) return;

    if (willStudy) {
      void supabase.from("shortcut_progress").upsert(
        {
          user_id: user.id,
          shortcut_id: id,
          studied: true,
        },
        { onConflict: "user_id,shortcut_id" },
      );
    } else {
      void supabase
        .from("shortcut_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("shortcut_id", id);
    }
  }, []);

  const setCardStatus = useCallback((id: string, status: CardStatus) => {
    const current = stateRef.current;
    const next = { ...current.cards };
    if (next[id] === status) delete next[id];
    else next[id] = status;

    stateRef.current = { ...current, cards: next };
    dispatch({ type: "setCards", cards: next });
    writeStorage(CARD_KEY, next);

    const supabase = getSupabase();
    const user = userRef.current;
    if (!supabase || !user) return;

    if (next[id]) {
      void supabase.from("flashcard_progress").upsert(
        {
          user_id: user.id,
          card_id: id,
          status: next[id],
        },
        { onConflict: "user_id,card_id" },
      );
    } else {
      void supabase
        .from("flashcard_progress")
        .delete()
        .eq("user_id", user.id)
        .eq("card_id", id);
    }
  }, []);

  const recordAttempt = useCallback(
    (attempt: Omit<Attempt, "id" | "createdAt">) => {
      const row: Attempt = {
        ...attempt,
        id: newId(),
        createdAt: new Date().toISOString(),
      };
      const current = stateRef.current;
      const nextAttempts = [row, ...current.attempts].slice(0, MAX_ATTEMPTS);

      stateRef.current = { ...current, attempts: nextAttempts };
      dispatch({ type: "addAttempt", attempt: row });
      writeStorage(ATTEMPT_KEY, nextAttempts);

      const supabase = getSupabase();
      const user = userRef.current;
      if (!supabase || !user) return;

      void supabase.from("question_attempts").insert({
        id: row.id,
        user_id: user.id,
        question_id: row.questionId,
        subject: row.subject,
        selected_index: row.selectedIndex,
        is_correct: row.correct,
        created_at: row.createdAt,
      });
    },
    [],
  );

  const clearProgress = useCallback(() => {
    stateRef.current = {
      ...stateRef.current,
      studied: {},
      cards: {},
      attempts: [],
    };
    dispatch({ type: "clear" });
    writeStorage(SHORTCUT_KEY, {});
    writeStorage(CARD_KEY, {});
    writeStorage(ATTEMPT_KEY, []);

    const supabase = getSupabase();
    const user = userRef.current;
    if (!supabase || !user) return;

    void supabase
      .from("shortcut_progress")
      .delete()
      .eq("user_id", user.id);
    void supabase
      .from("flashcard_progress")
      .delete()
      .eq("user_id", user.id);
    void supabase.from("question_attempts").delete().eq("user_id", user.id);
  }, []);

  const value = useMemo<ProgressContextValue>(
    () => ({
      ready: state.ready,
      syncState: state.syncState,
      studied: state.studied,
      cards: state.cards,
      attempts: state.attempts,
      studiedCount: Object.keys(state.studied).length,
      knownCount: Object.values(state.cards).filter(
        (status) => status === "known",
      ).length,
      toggleStudied,
      setCardStatus,
      recordAttempt,
      clearProgress,
    }),
    [
      state,
      toggleStudied,
      setCardStatus,
      recordAttempt,
      clearProgress,
    ],
  );

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useProgress deve ser usado dentro de ProgressProvider");
  }
  return context;
}
