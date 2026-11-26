# Preparar a Nuráli para hospedagem compartilhada

O site pode ser publicado como conteúdo estático em Hostinger, HostGator e hospedagens compatíveis com Apache. Não é necessário configurar Node.js, PostgreSQL ou API para esta versão: os contatos abrem diretamente no WhatsApp ou telefone.

## Gerar o pacote

Na raiz do projeto, execute:

```sh
npm run build:hosting
```

O comando verifica os tipos, gera a versão otimizada e cria:

`generated-artifacts/nurali-hospedagem-compartilhada.zip`

## Enviar para a hospedagem

1. Faça backup do conteúdo atual da pasta pública do domínio (`public_html` ou equivalente).
2. Envie o ZIP pelo gerenciador de arquivos da hospedagem e extraia-o **dentro** da pasta pública, sem criar uma pasta intermediária.
3. Confira se `index.html`, a pasta `assets/`, a pasta `images/`, a pasta `brand/` e `.htaccess` aparecem diretamente na pasta pública.
4. Ative o certificado SSL do domínio no painel da hospedagem e abra o endereço com `https://`.

O `.htaccess` incluído desativa listagem de diretórios, permite fallback para `index.html` e configura cache para os arquivos do site.

## Conteúdo estático

A saída pronta também fica em `dist/public/`. Se preferir não usar o ZIP, envie **o conteúdo dessa pasta** para a pasta pública do domínio, incluindo o arquivo oculto `.htaccess`.

O telefone, endereço, horários e mapa da unidade ficam definidos em `client/src/config/siteConfig.ts`. Depois de alterar os dados, gere um novo pacote. As fotos da fachada/Street View não fazem parte da versão atual; a localização usa o mapa do Google.
