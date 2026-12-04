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

As fotos reais da clínica e da equipe foram otimizadas para a web e estão em uso:

- `/public/images/estrutura-recepcao.jpg` — recepção da clínica com iluminação orgânica em LED e balcão em mármore.
- `/public/images/estrutura-fachada.jpg` — fachada oficial da Nuráli Odontologia e Estética Orofacial.
- `/public/images/estrutura-consultorio-1.jpg` — consultório clínico com cadeira ergonômica bege e acabamento dourado.
- `/public/images/estrutura-consultorio-2.jpg` — consultório com cadeira odontológica Versa e equipamentos de ponta.
- `/public/images/estrutura-avaliacao.jpg` — sala de avaliação com luminária espiral dourada e mesa em mármore.
- `/public/images/estrutura-planejamento.jpg` — sala de planejamento com nichos arqueados e mesa em mármore.
- `/public/images/equipe-dr-mohamed.jpg` — retrato do Dr. Mohamed.
- `/public/images/equipe-dra-hanin.jpg` — retrato da Dra. Hanin.

Os dados do corpo clínico e de responsabilidade técnica são mantidos em `siteConfig.doctors` e `siteConfig.legal`. O CRO do Dr. Mohamed e o registro da clínica ainda são provisórios e devem ser substituídos pelos números definitivos antes da publicação.

As imagens de galeria abrem em lightbox. Adicione somente fotos autorizadas e compatíveis com a identidade premium da clínica. Não utilizar fotografias de profissionais de outra clínica.

