# Guia de assets — Nuráli Odontologia

Neste projeto Vite, a pasta pública fica em `client/public/`: por exemplo, o caminho documental `/public/images/hero-dor-de-dente.jpg` corresponde ao arquivo `client/public/images/hero-dor-de-dente.jpg`, servido no site como `/images/hero-dor-de-dente.jpg`.

## Marca oficial

Utilize os arquivos oficiais existentes em `/public/brand/`. Não redesenhe a marca nem substitua seus elementos por ilustrações.

- `/public/brand/logo-principal.png` — logotipo principal; o componente também tenta `/public/brand/logo-principal.jpg` como fallback.
- `/public/brand/selo-circular.png` — selo circular oficial (fallback `.jpg` quando necessário).
- `/public/brand/simbolo-estrela.png` — símbolo estrela oficial utilizado com discrição no rodapé (fallback `.jpg`).

## Imagem principal

- `/public/images/hero-dor-de-dente.jpg` — **obrigatório em formato paisagem 16:9, mínimo 1920×1080 px**. Foto editorial ampla de mulher adulta com dor de dente, posicionada preferencialmente no terço direito para equilibrar o texto à esquerda. Iluminação limpa e respeitosa; sem aparência alarmista ou hospitalar.

Enquanto a imagem não existir, a página exibe um placeholder editorial com o caminho esperado e a descrição da cena.

## Galeria e equipe

Os componentes mostram placeholders informativos até os arquivos serem fornecidos:

- `/public/images/estrutura-consultorio.jpg` — consultório, iluminação natural e acabamento acolhedor.
- `/public/images/estrutura-equipamentos.jpg` — equipamentos modernos usados no diagnóstico.
- `/public/images/estrutura-recepcao.jpg` — recepção confortável, organizada e com identidade Nuráli.
- `/public/images/equipe-principal.jpg` — retrato profissional da equipe principal / responsável técnico.

As imagens de galeria abrem em lightbox. Adicione somente fotos autorizadas e compatíveis com a identidade premium da clínica. Não utilizar fotografias de profissionais de outra clínica.
