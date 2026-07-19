# Site TaTu Construções

Institucional + captação de leads (formulário + modal WhatsApp qualificador).

## Pendências conhecidas

- **Logo**: ainda não existe. O header/footer usam um wordmark em texto
  ("Ta**Tu**", com "Tu" em terracota) como placeholder. Quando a logo real
  chegar, troca por `<img>` seguindo o mesmo padrão dos outros sites
  (Header.astro e Footer.astro têm o texto marcado, fácil de achar).
- **Número de WhatsApp**: placeholder em `BotaoWhatsapp.astro`
  (`NUMERO_WHATSAPP`), procura o comentário de aviso no topo do arquivo.
- **Domínio**: ainda não definido.
- **E-mail**: placeholder (`contato@tatu.example.com.br`).
- **Não menciona região de atuação** — decisão de propósito (17/jul), vale
  pra esse site e os próximos que vierem, mas não é retroativa aos que já
  mencionam (Syon, Viabilix, MTM Group).

Por decisão do Marco (17/jul): construir mas **não publicar ainda** — vai
publicar todos os sites do grupo juntos, depois de finalizar todos.

## Setup (WSL2)

```bash
cd ~/projetos
# extrai o zip aqui dentro, ou clona um repo vazio e copia o conteúdo
cd tatu-site
pnpm install
pnpm run build
```

Se pedir aprovação de build (`sharp`/`esbuild`): `pnpm approve-builds`.

Variáveis de ambiente (quando for publicar):
```
SUPABASE_URL=https://ndabjzvtuelpuooyngdw.supabase.co
SUPABASE_SERVICE_ROLE_KEY=<secret key do Supabase>
```

`empresa_id` já fixado em `src/pages/api/lead.ts` (Tatu:
`d166f428-e9d3-427c-abce-39884b550887`).
