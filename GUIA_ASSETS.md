# Guia de assets — Nuráli Odontologia

Neste projeto Vite, a pasta pública fica em `client/public/`: por exemplo, o arquivo `client/public/images/hero-dor-de-dente.webp` é servido no site como `/images/hero-dor-de-dente.webp`.

## Marca oficial

Utilize os arquivos oficiais existentes em `/public/brand/`. Não redesenhe a marca nem substitua seus elementos por ilustrações.

- `/public/brand/logo-principal.png` — logotipo principal; o componente também tenta `/public/brand/logo-principal.jpg` como fallback.
- `/public/brand/selo-circular.png` — selo circular oficial (fallback `.jpg` quando necessário).
- `/public/brand/simbolo-estrela.png` — símbolo estrela oficial utilizado com discrição no rodapé (fallback `.jpg`).

## Imagem principal

- `/public/images/hero-dor-de-dente.webp` — retrato enviado pelo cliente, otimizado para a web com transparência preservada. No desktop, a imagem fica à direita sem reduzir a largura do texto. No celular, funciona como fundo do hero, com uma camada escura para preservar a legibilidade, sem ocupar um bloco separado.

## Galeria e equipe

As fotos enviadas foram otimizadas em WebP e estão em uso:

- `/public/images/estrutura-consultorio.webp` — consultório.
- `/public/images/estrutura-equipamentos.webp` — equipamentos odontológicos.
- `/public/images/estrutura-recepcao.webp` — equipe na recepção da Nuráli.
- `/public/images/equipe-dr-mohamed.webp` — retrato do Dr. Mohamed.
- `/public/images/equipe-dr-hania.webp` — retrato da Dra. Hanin (nome original do arquivo preservado).

Os dados do corpo clínico e de responsabilidade técnica são mantidos em `siteConfig.doctors` e `siteConfig.legal`. O CRO do Dr. Mohamed e o registro da clínica ainda são provisórios e devem ser substituídos pelos números definitivos antes da publicação.

As imagens de galeria abrem em lightbox. Adicione somente fotos autorizadas e compatíveis com a identidade premium da clínica. Não utilizar fotografias de profissionais de outra clínica.

## Fachada e Google Street View

- `/public/images/clinica-streetview.jpg` — imagem horizontal em proporção **16:10**, salva em `client/public/images/clinica-streetview.jpg` e servida como `/images/clinica-streetview.jpg`.
- A imagem ainda não foi fornecida. Até ela existir, o componente mostra um placeholder com o caminho esperado, sem simular uma fachada.
- Para usar a visualização 360° interativa, preencha `siteConfig.address.streetViewEmbedUrl` com uma URL de incorporação do Google Street View. Quando preenchida, ela tem prioridade sobre a imagem.
- `siteConfig.address.streetViewLink` controla o botão externo; o mapa convencional continua usando `mapsEmbedUrl` e `mapsLink`.
