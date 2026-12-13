import type { SubjectConcepts } from "../types";
import { hardwareConcepts } from "./hardware";
import { sistemasConcepts } from "./sistemas";
import { redesConcepts } from "./redes";
import { escritorioConcepts } from "./escritorio";
import { internetConcepts } from "./internet";
import { segurancaConcepts } from "./seguranca";
import { bancoProgramacaoConcepts } from "./banco-programacao";
import { iaConcepts } from "./ia";
import { suporteConcepts } from "./suporte";

export const conceptSubjects: SubjectConcepts[] = [
  hardwareConcepts,
  sistemasConcepts,
  redesConcepts,
  escritorioConcepts,
  internetConcepts,
  segurancaConcepts,
  bancoProgramacaoConcepts,
  iaConcepts,
  suporteConcepts,
];
