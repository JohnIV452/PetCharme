# PetCharme 🐾

Site institucional desenvolvido para apresentar os serviços e as informações da PetCharme, em Araras (SP). O projeto é uma página única, adaptada para celular, tablet e computador..

## Integrantes

- André Luis Soares
- João Gabriel de Castro
- Murilo Moi
- Pedro Henrique de Faria

## Funcionalidades

- Apresentação da empresa, serviços de banho e tosa e acessórios;
- Quatro materiais em Dicas e cuidados, incluindo o cartaz de agendamento de banho;
- Menu responsivo com abertura e fechamento pelo botão, seleção de links, clique externo e tecla Esc;
- Formulário de avaliações com nota de 1 a 5 estrelas;
- Informações de endereço, horários e contato;
- Links para WhatsApp e localização no mapa;
- Perguntas frequentes.

O formulário de avaliações usa o armazenamento local do navegador (`localStorage`). As avaliações registradas aparecem somente para quem as cadastrou naquele navegador; não há banco de dados ou envio para a empresa.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript

Não é necessário instalar bibliotecas ou dependências.

## Estrutura do projeto

```text
index.html
css/
  style.css
js/
  script.js
img/
  logo-petcharme.jpg
  dica-banho.jpg
  tipos-pelagem.jpg
  cuidados-banho.jpg
  agendamento-banho.jpg
  favicon.svg
README.md
```

## Requisitos técnicos

- HTML5 semântico, navegação por âncoras e imagens com textos alternativos.
- CSS3 com Flexbox, Grid e media queries para celulares, tablets e computadores.
- JavaScript com captura do evento de envio, `preventDefault()`, validação e atualização do DOM sem recarregar a página.

## Executar no computador

Abra o arquivo `index.html` no navegador. Se estiver usando o VS Code, você também pode abrir o projeto com a extensão Live Server.

## Publicar no GitHub

1. Entre no GitHub e crie um repositório com o nome `petcharme` (ou outro nome de sua preferência).
2. Descompacte o arquivo ZIP e envie **todos os arquivos e pastas que estão dentro dele** para a raiz do repositório. Se o repositório já existir, atualize os arquivos nele, preservando o histórico de commits. O `index.html` deve aparecer ao lado do `README.md`, e não dentro de outra pasta.
3. No GitHub, use **Add file → Upload files**, selecione o conteúdo extraído e confirme em **Commit changes**.
4. Para publicar o site, acesse **Settings → Pages** no repositório.
5. Em **Build and deployment**, escolha **Deploy from a branch**; selecione a branch `main`, a pasta `/(root)` e salve.
6. Assim que o GitHub Pages concluir a publicação, o endereço costuma ter este formato: `https://SEU-USUARIO.github.io/petcharme/` (substitua pelo nome real do repositório).

Não é preciso configurar hospedagem, banco de dados ou servidor para exibir a página.

## Informações da empresa

- **Endereço:** Rua José Luiz Melari, 130 — Jardim Tangará, Araras/SP — CEP 13607-476
- **WhatsApp:** (19) 99791-8817 (Carol)
- **Terça a sexta:** 08h às 12h e 13h30 às 18h
- **Sábado:** 08h às 13h
- **Domingo e segunda:** fechado

O número de WhatsApp coincide com o cartaz de agendamento fornecido pela PetCharme. O endereço e os horários foram mantidos conforme o material inicial do projeto.
