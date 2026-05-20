# TatamIA — Landing Page

Single-page landing focada em uma única conversão: **mandar mensagem no WhatsApp**.

Stack: Astro 5 + TypeScript + Tailwind 3 + Vercel adapter.

---

## Antes de começar

Você precisa ter instalado:
- **Node.js 20+** (`node --version`)
- **npm** ou pnpm (vem com o Node)

Você precisa decidir 3 coisas antes de subir pra produção:
1. **Seu número de WhatsApp** (formato internacional, sem espaços nem caracteres especiais — ex: `5511987654321`)
2. **Domínio final** (recomendado: `tatamia.com.br`)
3. **Conta no Vercel** (gratuita) — onde a landing vai rodar

---

## Passo 1 — Rodar localmente

```bash
cd tatamia-landing
npm install
npm run dev
```

A landing abre em `http://localhost:4321`. Salva qualquer arquivo, recarrega sozinho.

---

## Passo 2 — Editar o conteúdo

Todo o conteúdo da landing está em **um único arquivo**: `src/content/copy.json`.

Estrutura:

```
copy.json
├── brand           ← nome, tagline, signature, domínio
├── site            ← <title>, <meta description>, OG alt
├── whatsapp        ← NÚMERO e mensagem pré-preenchida
├── hero            ← headline, subhead, eyebrow
├── problem         ← seção "O problema"
├── agitate         ← 4 momentos onde o lead escapa
├── solution        ← 4 capacidades da TatamIA
├── how_it_works    ← 3 passos do onboarding
├── objections      ← 3 objeções principais respondidas
├── pricing         ← 4 pacotes
├── faq             ← 6 perguntas frequentes
├── final_cta       ← CTA final
└── footer          ← rodapé
```

**Trocar o número do WhatsApp:** edita `whatsapp.number` (sem +, sem espaços). Exemplo: `5511987654321`.

**Trocar uma headline:** edita o campo correspondente. O `.` no final é vermelho automaticamente — não inclui ele no texto se não quiser.

**Adicionar mais 1 momento de agitação:** vai em `agitate.moments`, adiciona um item novo com `num`, `time`, `title`, `body`. Renderiza sozinho.

---

## Passo 3 — Trocar imagem OG (compartilhamento)

A imagem que aparece no preview do WhatsApp/Twitter/LinkedIn quando alguém compartilha o link.

Já existe um SVG estático em `public/og-image.svg`. Mas o WhatsApp/Facebook **só aceitam PNG**.

Pra converter:

1. Abre `public/og-image.svg` no Chrome.
2. F12 → Cmd/Ctrl+Shift+P → digita "Capture full size screenshot".
3. Renomeia o PNG baixado pra `og-image.png` e move pra `public/`.

Pronto.

Alternativa programática: usa o tool `sharp` ou `puppeteer` num build step (fora do escopo desse README).

---

## Passo 4 — Build de produção (teste local)

```bash
npm run build
npm run preview
```

`npm run build` gera o site otimizado em `dist/`. `npm run preview` serve essa pasta em `http://localhost:4321` pra você ver como vai ficar em produção.

---

## Passo 5 — Deploy no Vercel

### Opção A — Via GitHub (recomendado, deploy automático)

```bash
# 1. Cria repo local
git init
git add .
git commit -m "Initial landing"

# 2. Cria repo no GitHub (precisa de gh CLI: brew install gh, gh auth login)
gh repo create tatamia-landing --private --source=. --push

# 3. Vai no vercel.com/new e importa o repo
#    Vercel detecta Astro automaticamente, não precisa configurar nada
```

Cada `git push` vai pra produção automaticamente. Branches viram preview deployments.

### Opção B — Via CLI (deploy pontual)

```bash
npm install -g vercel
vercel login
vercel
```

Segue o wizard. No fim do processo, te dá uma URL `.vercel.app`.

### Conectar domínio próprio (tatamia.com.br)

1. No dashboard do Vercel, vai em **Settings → Domains**.
2. Adiciona `tatamia.com.br` e `www.tatamia.com.br`.
3. Vercel mostra registros DNS pra você adicionar no seu provedor (registro.br).
4. No registro.br: vai em **Editar Zona DNS** e adiciona os registros que o Vercel pediu.
5. Aguarda propagação (5 min a 24h).

---

## Estrutura do projeto

```
tatamia-landing/
├── astro.config.mjs            ← configuração do Astro
├── tailwind.config.ts          ← tokens da marca em Tailwind
├── tsconfig.json               ← TypeScript strict
├── package.json                ← dependências
├── public/                     ← assets estáticos
│   ├── favicon.svg
│   ├── logo.svg
│   ├── og-image.svg            (converter pra PNG antes de deploy)
│   ├── robots.txt
│   └── brand-data.json
└── src/
    ├── layouts/
    │   └── Layout.astro        ← <head>, OG tags, JSON-LD
    ├── components/             ← cada seção da landing
    │   ├── Hero.astro
    │   ├── Problem.astro
    │   ├── Agitate.astro
    │   ├── Solution.astro
    │   ├── HowItWorks.astro
    │   ├── Objections.astro
    │   ├── Pricing.astro
    │   ├── FAQ.astro
    │   ├── FinalCTA.astro
    │   └── Footer.astro
    ├── pages/
    │   └── index.astro         ← monta a landing em ordem
    ├── styles/
    │   └── global.css          ← tokens CSS + classes utilitárias
    └── content/
        └── copy.json           ← TODO O CONTEÚDO ESTÁ AQUI
```

---

## Performance esperada

Targets (Lighthouse):
- **Performance:** 95+ (Astro gera HTML estático, zero JS por padrão)
- **Accessibility:** 95+ (contraste AAA, focus rings, ARIA labels)
- **Best Practices:** 100
- **SEO:** 100

Pra rodar o Lighthouse: F12 no Chrome → aba Lighthouse → Analyze.

---

## Quando você tiver o Henrique formalizado

Pra adicionar prova social do Henrique (Gracie Barra) depois:

1. Cria uma seção `Proof.astro` em `src/components/`.
2. Adiciona o conteúdo em `copy.json` numa chave nova `proof`.
3. Importa e renderiza em `src/pages/index.astro` entre `<Solution />` e `<HowItWorks />`.

Sugestão de localização no fluxo: **logo depois da Solution**, pra confirmar visualmente a tese ("não é só promessa, tem academia rodando").

---

## Quando começar a ter números reais

Edita `copy.json` e adiciona uma seção `stats` com os números reais (tempo médio de resposta, conversão, etc). Coloca um componente `Stats.astro` entre HowItWorks e Pricing.

**Importante:** os números são tratados como prova social — só entram quando forem **reais e atribuídos**. Nunca invente.

---

## Analytics

Recomendo:
- **Plausible** ou **Umami** (gratuitos, sem cookie banner, GDPR-friendly)
- Adicionar via script no `<head>` do `Layout.astro`

Evite GA4 — adiciona peso, exige cookie banner, e é overkill pra landing simples.

---

## Próximos passos sugeridos (em ordem)

1. **Rodar local** (`npm run dev`), navegar, ler tudo, ajustar copy se quiser
2. **Trocar o número de WhatsApp** em `copy.json`
3. **Gerar o PNG** do og-image
4. **Registrar tatamia.com.br** no registro.br se ainda não fez
5. **Deploy no Vercel**
6. **Apontar domínio** pro Vercel
7. **Adicionar Plausible** pra ter analytics
8. **Depois do Henrique:** adicionar Proof.astro

---

## Suporte ao seu desenvolvimento

Esta landing foi construída com Claude usando a skill `landing-builder`. Pra adicionar novas seções, mudanças visuais grandes, ou A/B tests, abre uma nova conversa com o Claude e pede ajuda referenciando este projeto.

---

**TatamIA** · Operada pela Asynnc · Maio 2026
