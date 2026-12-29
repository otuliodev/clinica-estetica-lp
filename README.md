# Essenza Clínica Estética — Landing Page

Landing page estática (HTML + CSS + JS puro, sem dependências).

## Como abrir
Dê dois cliques em `index.html` ou publique a pasta inteira em qualquer hospedagem estática
(Netlify, Vercel, Hostinger, GitHub Pages etc.).

## O que personalizar
| O quê | Onde |
|---|---|
| Número do WhatsApp, mensagem padrão e endereço do mapa | `js/main.js` → objeto `CONFIG` |
| Nome da clínica, textos, endereço, horários, CRM, CNPJ | `index.html` |
| Mensagem específica de cada botão | atributo `data-wa-msg` no botão |
| Cores e fontes | `css/style.css` → bloco `:root` |
| Fotos | `assets/img/` (mesmos nomes; ideal ≤ 150 KB cada) |
| Depoimentos | `index.html`, seção `#depoimentos` (use avaliações reais do Google) |

## Rastreamento de conversão
Todo clique em botão de WhatsApp envia `whatsapp_click` para o `dataLayer`
(com `cta_location`), pronto para Google Tag Manager / GA4 / Meta Pixel via GTM.
