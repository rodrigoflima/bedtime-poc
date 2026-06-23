# Bedtime POC

Protótipo web para criar livros infantis em capítulos.

## Rodar localmente

1. Instale dependências:

```bash
npm install
```

2. Crie `.env.local`:

```bash
OPENAI_API_KEY=sua_chave_aqui
OPENAI_STORY_MODEL=gpt-5.4-mini
```

3. Rode:

```bash
npm run dev
```

Abra o endereço mostrado pelo Vercel CLI.

## Deploy na Vercel

1. Crie um projeto na Vercel apontando para este repositório.
2. Em **Settings -> Environment Variables**, adicione:

```bash
OPENAI_API_KEY=sua_chave_aqui
OPENAI_STORY_MODEL=gpt-5.4-mini
```

3. Faça deploy.

## Controle de custo

- Use `gpt-5.4-mini` no POC.
- Defina limite de gasto na conta da OpenAI.
- Não coloque `OPENAI_API_KEY` no HTML.
- A rota `/api/generate-chapter` chama a OpenAI no servidor.

Se a API não estiver configurada, o front usa o gerador local como fallback para a experiência não quebrar.
