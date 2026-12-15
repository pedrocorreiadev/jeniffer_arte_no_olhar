# Jeni — Arte no Olhar

Site de Jeniffer Souza, com design de sobrancelhas, henna e Cílios Look Francês em Rio Branco, Acre. Next.js App Router, React, TypeScript e Tailwind CSS.

## Executar

```bash
npm install
npm run dev
```

Abra http://localhost:3000. Para a versão de produção:

```bash
npm run build
npm run start
```

## Verificar

```bash
npm run lint
npm run typecheck
npm run build
```

## Informações comerciais

Edite `src/config/site.ts` para atualizar nome, localização, Instagram, WhatsApp, serviços e valores. Os quatro procedimentos e seus preços originais foram preservados. O site não contém endereço completo, horários, certificações ou avaliações não informados.

`src/lib/whatsapp.ts` centraliza a mensagem geral de agendamento e a mensagem que inclui procedimento e valor escolhidos.

## Fotografias e resultados

As fotos reais ficam em `public/images/perfil/` e `public/images/antes-depois/`. As dimensões cadastradas devem corresponder aos arquivos originais.

Cadastre um par em `beforeAfterPairs` para disponibilizar o comparador interativo:

```ts
{
  id: "identificador-unico",
  before: {
    src: "/images/antes-depois/nome-antes.jpg",
    alt: "Descrição do antes",
    width: 1080,
    height: 1440,
  },
  after: {
    src: "/images/antes-depois/nome-depois.jpg",
    alt: "Descrição do depois",
    width: 1080,
    height: 1440,
  },
  category: "sobrancelhas",
  title: "Design de sobrancelhas",
}
```

Fotografias sem um par devem ser cadastradas em `beforeAfterResults` com `id`, `src`, `alt`, `width`, `height`, `category`, `title` e `label: "Depois"`. A galeria tem filtros, ampliação, navegação por teclado, retorno de foco e comparadores acessíveis. A ampliação respeita a categoria selecionada.

A apresentação dos procedimentos, incluindo imagens e características, fica em `servicePresentation`, em `src/components/PortfolioSite.tsx`.

## Depoimentos

O componente `src/components/Testimonials.tsx` já está preparado. A seção fica oculta enquanto o array `testimonials`, em `src/config/site.ts`, estiver vazio. Adicione apenas avaliações reais autorizadas, preenchendo `id`, `name`, `quote`, `authorized: true` e, opcionalmente, `service`.

## Identidade visual e acessibilidade

A paleta e os estilos responsivos ficam em `app/globals.css`; os estilos da galeria, em `src/components/results-gallery.css`. Cormorant Garamond e Jost são servidas localmente com `next/font/local`; os arquivos e as licenças OFL ficam em `public/fonts/`. O build não precisa baixar fontes.

As animações respeitam `prefers-reduced-motion`. Há navegação por teclado, foco visível, link para pular ao conteúdo, menu mobile com Escape e bloqueio de rolagem, e barra de agendamento mobile depois da escolha de um serviço.

## SEO e Vercel

O projeto inclui metadata, Open Graph, Twitter Card, dados estruturados `BeautySalon` com o catálogo real, favicon, `/robots.txt` e `/sitemap.xml`.

Na Vercel, o endereço é detectado por `VERCEL_PROJECT_PRODUCTION_URL` ou `VERCEL_URL`. Para usar seu domínio principal, configure a variável de ambiente `NEXT_PUBLIC_SITE_URL` com a URL HTTPS real antes de executar o build. Fora da Vercel, essa configuração é necessária para gerar canonical, imagem de compartilhamento absoluta e as URLs do sitemap. Sem endereço configurado em produção, o projeto omite essas URLs para evitar publicar um domínio fictício.
