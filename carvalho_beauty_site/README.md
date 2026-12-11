# Carvalho Beauty — site

Boutique online em preto e dourado: intro animada, coleções (Semijoias, Maquiagem, Bolsas, Infantil), catálogo com busca e filtros, sacola que finaliza pelo WhatsApp, "Como comprar", dúvidas frequentes e contato.

## Como visualizar
1. Extraia o ZIP e abra a pasta no VS Code.
2. Instale a extensão **Live Server** e clique em **Go Live** (ou abra o `index.html` direto no navegador).
Precisa de internet para carregar as fontes (Google Fonts).

## Como colocar as fotos (o jeito fácil)
Os 47 produtos da tabela de preços **já estão cadastrados** em `products.js`, cada um com o nome de foto reservado. Abra o arquivo **`lista-de-fotos.txt`**: ele mostra o nome exato que cada foto precisa ter.

1. Pegue a foto do produto (ex.: a do Blush).
2. Renomeie para o nome da lista (ex.: `blush.jpg`). Pode ser .jpg, .jpeg, .png ou .webp.
3. Copie para a pasta `assets/produtos/`.
4. Atualize o navegador. Pronto: a foto aparece no produto certo.

Produto sem foto continua aparecendo, com o logo no lugar. Não precisa mexer em código para colocar fotos.

Dica: reduza as fotos para ~1000 px de largura antes (o site carrega bem mais rápido no celular).

## Como colocar várias fotos no mesmo produto (carrossel)
A primeira foto continua sendo cadastrada em `image`. Para acrescentar outras fotos, coloque os arquivos em `assets/produtos/` e adicione a propriedade opcional `images` ao produto em `products.js`.

Exemplo para o Gloss (substitua a linha original do produto, mantendo seu ID e preço):

```js
{ id: 35, name: "Gloss", category: "Maquiagem", description: "", price: 10.00,
  image: "assets/produtos/gloss",
  images: ["assets/produtos/gloss-2", "assets/produtos/gloss-3"] },
```

Salve as fotos como `gloss.jpg`, `gloss-2.jpg` e `gloss-3.jpg` (ou outra extensão compatível). Os caminhos na lista definem a ordem e também podem conter a extensão explícita. A lista `images` contém somente fotos adicionais; não é necessário cadastrar a capa novamente.

- Com duas ou mais fotos cadastradas, aparecem setas e o contador; no celular também é possível deslizar horizontalmente sobre a foto.
- Com uma foto, o card permanece como antes. Se algum arquivo estiver faltando, o logo aparece naquela posição.
- Cada carrossel funciona de forma independente e não muda o produto ou o preço na sacola. As fotos são uma galeria visual, não opções de estoque ou variações selecionáveis no pedido.
- O ZIP original não contém fotos reais de produtos. Nenhuma foto fictícia foi acrescentada.

## Como mudar preço, nome ou adicionar produto (`products.js`)
- **Mudar preço**: troque o número em `price` (use ponto: `54.90`).
- **Novo produto**: copie uma linha `{ ... }` inteira, cole embaixo, mude o `id` (número que ainda não existe), `name`, `category`, `price` e o nome em `image` (sem extensão). Mantenha a vírgula no fim, menos na última linha.
- **Remover produto**: apague a linha dele.
- `category` aceita: `Brincos`, `Colares`, `Anéis`, `Pulseiras`, `Relógios`, `Conjuntos` (todas dentro de **Semijoias**), `Maquiagem`, `Bolsas`, `Infantil`.
- `description` (opcional) é um texto curto sob o nome. `badge` (opcional) é um selo: `badge: "Novo"`.

## Onde mudar outras coisas
- **Telefones**: em `index.html`, procure `5579996736290` (Ingrid) e `5579998975618` (Yasmim) — formato internacional, sem símbolos. Aparecem em contato, sacola e botão flutuante.
- **Instagram**: procure `use.carvalhobeauty`.
- **Faixas de preço nos cartões das coleções**: em `index.html`, classe `c-price`.
- **Cores**: no topo do `styles.css`, bloco `:root` (`--g1` a `--g4` são os dourados).
- **Perguntas frequentes**: em `index.html`, seção `id="duvidas"`.

## Antes de publicar
- Troque os produtos demonstrativos por reais.
- Confirme telefones, Instagram e condições de entrega com Ingrid e Yasmim.
- Teste o WhatsApp pelo celular.
- Hospedagem estática gratuita: Netlify, GitHub Pages ou Cloudflare Pages (arraste a pasta).

O site não processa pagamento: a sacola monta a mensagem e abre o WhatsApp.
