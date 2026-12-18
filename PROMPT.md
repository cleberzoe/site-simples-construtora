# Prompt: site da Simples Construtora

> Prompt usado para gerar este site. Pode ser reutilizado (no Claude ou em outra IA) para recriar ou evoluir o projeto.

---

**Papel:** Você é um designer e desenvolvedor front-end sênior, especializado em sites institucionais B2B para engenharia e construção civil.

**Tarefa:** Crie o site institucional da **Simples Construtora** (domínio `simplesconstrutora.com`), uma construtora focada em **prestação de serviços para empresas**: indústrias, varejo, redes de lojas, centros logísticos, condomínios corporativos e incorporadoras.

## Objetivo do site
- Passar credibilidade técnica a gestores de facilities, engenheiros, compradores e diretores.
- Gerar pedidos de orçamento e visitas técnicas (conversão B2B).
- Ser simples de manter: qualquer pessoa com noções básicas deve conseguir trocar textos, fotos e contatos.

## Referências de inspiração
- https://www.verticalgreen.com.br/ : hero forte com chamada de autoridade, três diferenciais logo abaixo, seção "por que escolher", vitrine de obras com fotos grandes, logos de clientes e formulário final "Pronto para começar seu projeto?" com campos de cargo, segmento e interesse.
- https://florenzanoeng.com.br/ : menu direto (Quem somos, Diferenciais, Serviços, Obras, Contato), cards de serviço com "ver mais", lista objetiva de vantagens, seção "Conheça nossas obras" e contato com formulário e dados ao lado.

Não copiar textos, imagens ou layout literal; usar apenas como referência de estrutura e tom.

## Identidade visual (extraída da logo)
Símbolo hexagonal com um "S" em degradê, e o nome "Simples" em cinza grafite com "CONSTRUTORA" em laranja.

| Papel | Cor | Origem |
|---|---|---|
| Laranja da marca (primária) | `#FF7F00` | "CONSTRUTORA" na logo |
| Degradê: vermelho-alaranjado | `#EF391F` | início do degradê do símbolo |
| Degradê: laranja | `#F57E13` | meio do degradê |
| Degradê: amarelo-ouro | `#FBC907` | fim do degradê |
| Grafite (texto da logo) | `#5B5B5C` | "Simples" na logo |
| Grafite escuro (fundo) | `#474747` | versão negativa da logo |

Cores complementares sugeridas:
| Papel | Cor | Uso |
|---|---|---|
| Carvão profundo | `#1E1F22` | hero, rodapé e seções escuras |
| Cinza concreto | `#F4F3F1` | fundos de seção claros |
| Areia | `#EDE6DC` | cartões e destaques suaves |
| Azul-aço | `#2E4A62` | detalhes técnicos, ícones secundários (contraste frio ao laranja) |
| Branco | `#FFFFFF` | fundo principal |

Tipografia: sans-serif geométrica parecida com a logo, como **Outfit** nos títulos e **Inter** nos textos (Google Fonts).

## Estrutura das páginas (one-page com âncoras)
1. **Cabeçalho fixo**: logo, menu (Sobre, Serviços, Segmentos, Como trabalhamos, Obras, Contato) e botão "Solicitar orçamento".
2. **Hero**: chamada "Construção e manutenção para empresas, sem complicação.", subtítulo B2B, dois botões (Solicitar orçamento / Conheça os serviços) e três diferenciais: prazo cumprido, orçamento transparente e um único responsável pela obra.
3. **Sobre**: quem somos, missão de simplificar a obra do cliente corporativo e uma lista de compromissos.
4. **Serviços** (cards com ícone): obras corporativas e comerciais, reformas e retrofit, galpões e estruturas, manutenção predial preventiva e corretiva, instalações elétricas e hidráulicas, gerenciamento de obras.
5. **Segmentos atendidos**: indústria, varejo e redes, logística, escritórios, saúde e educação, condomínios e incorporadoras.
6. **Como trabalhamos**: 4 etapas (visita técnica, proposta detalhada, execução com cronograma, entrega e pós-obra).
7. **Por que a Simples**: vantagens objetivas em lista (estilo "vantagens" das referências).
8. **Obras**: grade de projetos com foto, nome, segmento e cidade (com espaços para fotos reais).
9. **CTA + Contato**: "Pronto para começar seu projeto?", formulário (nome, empresa, cargo, segmento, e-mail, telefone, mensagem) e os e-mails `adm@simplesconstrutora.com` e `gerencia@simplesconstrutora.com`.
10. **Rodapé**: logo negativa, menu, contatos, © ano atual.

## Requisitos técnicos
- HTML5 + CSS3 + JavaScript puro, sem framework nem etapa de build. Funciona abrindo o `index.html` e em qualquer hospedagem estática (GoDaddy, GitHub Pages).
- Cores, fontes e espaçamentos centralizados em variáveis CSS (`:root`).
- Textos todos no `index.html`, com comentários marcando cada seção; fotos em `assets/img/`.
- Responsivo (mobile first), menu hambúrguer no celular, animações sutis ao rolar e respeito a `prefers-reduced-motion`.
- Acessibilidade: contraste AA, `alt` nas imagens, foco visível, HTML semântico.
- SEO: `title`, `meta description`, Open Graph, dados estruturados `GeneralContractor` (schema.org), `lang="pt-BR"`, favicon com o símbolo.
- Sem dados inventados: números, clientes, telefone e endereço só entram quando a empresa fornecer.
- README explicando como editar textos, cores, fotos e como publicar.
