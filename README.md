# SOS Desentupidora — proposta de nova home

Apresentação: https://edsantos93.github.io/sosdesentupidora-home/

## Executar

HTML, CSS e JavaScript estáticos, sem dependências npm ou etapa de build.

```sh
npm start
# http://127.0.0.1:4176
npm run check
```

O diretório `dist/` contém o conteúdo publicável. `main` armazena projeto e documentação; `gh-pages` recebe apenas a árvore de `dist/`. A publicação usa HTTPS na raiz de `gh-pages`.

## Interface

- H1 único: **Desentupidora em Porto Alegre e região.**
- Marca original e direção em azul, ciano e amarelo, com fotografias do site existente.
- Ligações e WhatsApp acessíveis na primeira dobra e na barra inferior do celular.
- Escolha de serviço e cidade preservada no atendimento; cidades e serviços também abrem o diálogo no contexto correspondente.
- Diálogos nativos, navegação por teclado, FAQ e menu móvel acessíveis.
- Contatos por links diretos continuam disponíveis sem JavaScript; o seletor interativo requer JavaScript.
- Fontes e imagens servidas localmente, WebP e carregamento tardio das imagens abaixo da primeira dobra.

## SEO e privacidade

As metas `robots` e `googlebot` contêm **noindex,nofollow,noarchive**. Manter durante a apresentação até autorização explícita para indexação. A página é pública; noindex não restringe o acesso.

Title, description, canonical da apresentação, Open Graph e dados estruturados Plumber estão presentes. A entidade faz referência ao site oficial; não foi criada localização física não verificada. Não há sitemap de produção nem bloqueio por robots.txt que impeça ler noindex.

Não há analytics, publicidade, cookies de rastreamento, backend ou envio de formulário a servidor. Serviço, cidade e ambiente ficam na página até a abertura opcional do WhatsApp; o visitante confirma a mensagem naquele serviço.

## Dados comerciais e materiais

Fontes em `asset-sources.json`. Informações consultadas em 04/12/2026 na home e nas páginas regionais de Porto Alegre e Canoas.

O site original exibe (51) 99241-6666 e usa wa.me/5551992416666 nos CTAs comerciais. Alguns links tel antigos apontam para (51) 98450-6499. A proposta unifica ligações no número comercial destacado e correspondente ao WhatsApp. Isso não comprova disponibilidade operacional ou titularidade da linha.

O e-mail visível no original é diferente do destino mailto. Por isso, a proposta usa somente os contatos telefônicos consistentes. O WhatsApp de crédito de desenvolvimento, DDD11, não foi tratado como contato da empresa.

Marca e fotografias foram obtidas do próprio site; a presença ali não comprova autoria, licença ou vínculo das pessoas retratadas com a equipe. Homologar materiais, contatos, cobertura e condições comerciais antes de implantação definitiva.

Não foram reproduzidas promessas absolutas de sucesso, prazos de chegada, estatísticas ou descontos do site anterior. Esses termos dependem de validação comercial atual. A proposta orienta consultar disponibilidade, escopo e orçamento.

## Atualizar publicação

Após confirmar mudanças em main, publicar novamente a árvore dist, mantendo noindex:

```sh
git subtree split --prefix=dist -b pages-update
git push github pages-update:gh-pages
```
