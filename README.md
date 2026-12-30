# Site Simples Construtora

Site institucional da **Simples Construtora** (simplesconstrutora.com), focado em serviços de construção, reformas e manutenção para empresas.

Feito em HTML, CSS e JavaScript puro: não precisa instalar nada nem "compilar". Para ver o site, abra o `index.html` no navegador.

O prompt usado para criar o site está em [PROMPT.md](PROMPT.md).

## Estrutura

```
index.html            todos os textos do site, separados por seção
css/style.css         visual (cores e fontes no topo, em :root)
js/main.js            menu do celular, animações e formulário
assets/img/           logo (colorida, branca e símbolo)
assets/img/obras/     coloque aqui as fotos das obras
```

## Como editar

**Textos:** abra o `index.html`. Cada seção começa com um comentário em destaque, por exemplo `<!-- ================= SERVIÇOS ================= -->`. Troque o texto entre as tags e salve.

**Adicionar um serviço:** em SERVIÇOS, copie um bloco `<article class="card"> ... </article>` inteiro, cole logo abaixo e troque título e descrição.

**Cores e fontes:** no início do `css/style.css`, dentro de `:root`. Exemplo: mudar `--laranja: #FF7F00;` muda o laranja em todo o site.

| Variável | Cor | Uso |
|---|---|---|
| `--laranja` | #FF7F00 | cor principal da marca |
| `--vermelho`, `--laranja-medio`, `--amarelo` | #EF391F, #F57E13, #FBC907 | degradê do símbolo (botões e destaques) |
| `--grafite`, `--grafite-escuro` | #5B5B5C, #474747 | cinzas da logo |
| `--carvao` | #1E1F22 | fundo escuro (topo, rodapé) |
| `--concreto`, `--areia` | #F4F3F1, #EDE6DC | fundos claros |
| `--aco` | #2E4A62 | detalhe frio complementar |

**Fotos das obras:** salve a foto (JPG, de preferência até 300 KB e 1200 px de largura) em `assets/img/obras/`. No `index.html`, na seção OBRAS, troque
`<div class="project__img project__img--1"></div>` por
`<img class="project__img" src="assets/img/obras/minha-obra.jpg" alt="Descrição da obra">`.
Depois mude o título da seção de "Tipos de obra que executamos" para "Obras realizadas".

**CEO e WhatsApp:** a seção LIDERANÇA apresenta o CEO, Augusto Martins Ferreira, com dados do currículo Lattes. Os botões "Fale com um especialista" e "Converse com o Augusto" abrem o WhatsApp (62) 9 9308-0288 com uma mensagem pronta. Para trocar o número, procure `wa.me/5562993080288` no `index.html`. Para pôr uma foto no lugar das iniciais AM, siga o comentário no início da seção.

**Endereço, números e clientes:** ainda não estão no site porque não foram informados.

## Voo de câmera em "Como trabalhamos"

Ao rolar a seção, uma "câmera" voa pelas 4 cenas da obra (terreno, estrutura, execução e entrega), inspirada na skill scroll-world, mas feita só com código, sem vídeo nem serviço pago.
- Textos: edite os `<li>` dentro de `.world__steps` no `index.html`.
- Ilustrações: `assets/img/mundo/cena-1.svg` a `cena-4.svg`. Pode trocar por outras imagens do mesmo tamanho (580 x 490).
- Velocidade: em `css/style.css`, `--world-h: 520vh`. Aumente para um voo mais lento e diminua para um mais rápido.
- Quem ativa "reduzir movimento" no sistema vê as 4 etapas em grade, sem animação.

## Formulário de contato

Hoje o formulário abre o programa de e-mail do visitante com a mensagem pronta para `adm@simplesconstrutora.com` (o endereço fica no atributo `data-email` do formulário). Isso funciona em qualquer hospedagem, sem servidor.

Para receber as mensagens direto, sem depender do e-mail do visitante, dá para ligar o formulário a um serviço como Formspree ou FormSubmit (gratuitos no plano básico).

## Publicação no GoDaddy (simplesconstrutora.com)

O site é estático: basta enviar os arquivos desta pasta para a raiz da hospedagem.

**Opção A, hospedagem GoDaddy (cPanel):** no cPanel, abra o Gerenciador de Arquivos, entre em `public_html` e envie todo o conteúdo desta pasta (sem a pasta `.git`). Também dá para usar FTP.

**Opção B, GitHub Pages + DNS no GoDaddy:** publicar pelo GitHub Pages (o repositório precisa ser público, ou a conta precisa de plano pago) e, no GoDaddy, apontar o DNS:
- 4 registros `A` para `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- 1 registro `CNAME` para `www` apontando para `cleberzoe.github.io`

Assim, cada alteração salva no GitHub vai ao ar sozinha.
