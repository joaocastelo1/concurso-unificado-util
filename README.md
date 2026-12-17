# concurso-unificado-util

**Site publicado:** https://concurso-ti-piaui.vercel.app

Site de estudos para o **Concurso Unificado do Piauí — Técnico em Informática (COPESE)**, feito com **Next.js 16, React 19, TypeScript e Tailwind CSS 4**.

> **Importante (Windows):** rode os comandos abaixo dentro da pasta `concurso-ti-piaui`, onde está o `package.json`. Se você executar `npm run dev` na pasta de cima, o npm não encontra o projeto e o comando não funciona.

## O que tem no site

- **Guia de atalhos** com 223 atalhos de Windows, Office e LibreOffice, busca, filtros e progresso.
- **Mapa da Banca COPESE** com perfil da banca, 10 padrões de enunciado, mapa de peso e temas quentes por disciplina, 71 bizus, plano de prova de 7 dias, estratégias e checklist pré-prova.
- **Flashcards unificados** com 755 cartões em 22 baralhos: conceitos das disciplinas de TI, Língua Portuguesa, 71 bizus COPESE e atalhos, com virar cartão, embaralhar, marcar “Já sei” e “Revisar”.
- **Flashcards de atalhos** também na página do guia, com virar cartão, embaralhar, marcar “Já sei” e “Revisar”.
- **Quiz rápido** de atalhos com comentários.
- **Banco de 657 questões únicas** (360 conceitos + 179 atalhos + 118 autorais no estilo COPESE), sem repetição de resposta correta, com filtros por disciplina, nível, situação e comentários.
- **Simulado cronometrado** por disciplina, com resultado e revisão comentada.
- **Orações diárias** com leitura, áudio, cópia e compartilhamento.
- **Jornada de fé** com oração profética, palavra e declaração de fé para imprimir.
- **Compartilhamento no WhatsApp** com cartão Open Graph e logo do projeto.
- **Progresso online no Supabase** (atalhos, flashcards e tentativas), com fallback local.
- **Sem tela de login:** o visitante não precisa criar conta. Com o Supabase ativo, o app usa uma sessão anônima invisível apenas para salvar o progresso.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

Para conferir a versão de produção:

```bash
npm run build
npm start
```

## Configurar o Supabase

O site funciona sem banco (progresso no navegador). Para sincronizar na nuvem:

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Em **SQL Editor**, execute todo o arquivo [`supabase/schema.sql`](./supabase/schema.sql).
3. Em **Authentication > Providers**, ative **Anonymous Sign-ins**.
4. Em **Project Settings > API**, copie a URL e a chave **anon public**.
5. Crie um arquivo `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_CHAVE_ANON_PUBLICA
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

O banco guarda somente o progresso: atalhos estudados, flashcards dominados e tentativas de questões. Nunca use a chave `service_role` no frontend.

## Deploy na Vercel

1. Importe o repositório na [Vercel](https://vercel.com/new).
2. Adicione as variáveis de ambiente acima em **Settings > Environment Variables**.
3. Faça o deploy. O `NEXT_PUBLIC_SITE_URL` deve ser a URL final do projeto para o cartão de compartilhamento sair correto.

## WhatsApp e logo

O arquivo [`src/app/opengraph-image.tsx`](./src/app/opengraph-image.tsx) gera a imagem 1200×630 usada na prévia do link. O botão **Compartilhar no WhatsApp** envia a URL do site com uma mensagem pronta; o WhatsApp busca a imagem e a descrição definidas nos metadados.

## Estrutura

```txt
src/
  app/           páginas (início, atalhos, flashcards, questões, banca, simulado, orações, jornada)
  components/    interface e módulos interativos
  data/          conceitos, atalhos, bizus, banco único de questões e flashcards
  lib/           Supabase e progresso do usuário
supabase/
  schema.sql     tabelas, índices e políticas RLS
scripts/
  extract-data.mjs  extrai dados dos HTMLs originais
```

## Aviso

As questões e os comentários são materiais autorais de revisão e não representam provas oficiais da COPESE. Confira sempre o edital e as fontes oficiais do concurso.
