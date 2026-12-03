# Iara Games - Plataforma de Jogos Brasileiros
Para quem quer **jogar algo novo mas não sabe o quê**, a Iara Games é uma plataforma de descoberta que organiza jogos de forma clara e acessível, com uma identidade brasileira própria — diferente das lojas globais, que otimizam para transação, e das agregadoras, que otimizam para volume.

## Visão Geral
A Iara Games é um projeto desenvolvido para um trabalho da [Fiap.com](http://Fiap.com) que consiste em uma plataforma digital voltada ao universo dos games.

## Evolução do projeto
### Sprint 1
- Analise de concorrentes
- Definição da identidade visual, design system e logotipos da plataforma
- Homepage estática da primeira página do site com seções de Hero, Jogos, Categorias, Sobre, Banner CTA e Footer

### Sprint 2
- Usabilidade e Jornada do nosso usuário na plataforma
- Criação de 3 personas que nos guiaram na jornada de criação do projeto
- Banner de captação de cadastro para novos jogadores e com desconto

### Sprint 3
- Aprofundamento de identidade visual completo da plataforma.
- Criação do Logotipo oficial da página, elementos gráficos proprios
- Reforma total do código-fonte que foi migrado de Tailwind para Bootstrap 

### Sprint 4
- Home reformulada a partir de uma análise de interação (Cooper, 2014)
- Busca rápida com sugestões de jogos, estúdios e categorias, que também funciona pelo teclado (setas, Enter, Esc e atalho `/`)
- Vitrine "Escolhas da Iara" com filtros por gênero e preço, contagem de resultados e aviso quando nenhum jogo é encontrado
- Cards com estúdio, cidade, nota e número de avaliações, além de botões para favoritar e adicionar ao carrinho, com opção de desfazer
- Micro-interação de hover e foco nos cards
- Página de detalhes para cada jogo, com arte, preço, requisitos, avaliações e jogos relacionados
- Catálogo de exemplo ampliado para 8 jogos
- Menu lateral com o selo "Em breve" nas seções que ainda não estão disponíveis
- Barra de navegação inferior no celular
- Cadastro com validação campo a campo, requisitos da senha e opção de mostrar a senha
- Favicon com versões para tema claro e escuro

## Páginas
| Página | Arquivo |
|--------|---------|
| Home | `index.html` |
| Detalhes do jogo | `jogo.html` (Iyá e o círculo da natureza) e `jogo-<nome>.html` para os outros 8 jogos |
| Cadastro | `login.html` |
| Em breve | `breve.html` |

## Público Alvo e Personas
Pessoas interessadas em jogos digitais que usam plataformas online para descobrir novos games, conhecer lançamentos, pesquisar títulos e acompanhar conteúdos do universo gamer.

### Persona: O jogador clássico
Bruno Almeida tem 24 anos e é um apreciador do mercado nacional de jogos. Ele gosta de jogar, pesquisa, lê avaliações e assiste a gameplays antes de comprar o jogo.
Participa de comunidades e segue criadores de jogos brasileiros.

### Persona: A jogadora Pragmática
Iara Moreira tem 29 anos e joga ocasionalmente.
Joga duas a três noites por semana no mesmo notebook modesto que usa para trabalhar.
Compra três a quatro jogos por ano e pensa bastante antes de cada compra. Já comprou
jogo que travava na primeira fase e não pediu reembolso porque não sabia que podia

### Persona: O Criador
Zé Boto Nascimento tem 33 anos e publicou dois jogos com um estúdio de três pessoas e verba de marketing zero. Nas duas
vezes o jogo apareceu alguns dias na lista de lançamentos e sumiu. O que mais o
incomoda é que “brasileiro” existe como metadado na ficha do produto, mas não como
caminho de descoberta.

## Identidade Visual
![Imagem da home do site Iara Games](public/images/home.png)

## Paleta de Cores e Tipografia

| Aplicação | Token |
|----------|--------|
| Primary| #24B956 |
| Secondary | #F0B933 |
| Background | #031209 e #24B956 |
| Textos | #F9FBFA  |
| Bordas | #F9FBFA · 24% de opacidade |
| Fonte Títulos | Big Shoulders |
| Fonte Texto | Raleway |


## Acessibilidade
- Uso de regiões semânticas como `header`, `main`, `section` e `footer` para organizar o conteúdo.
- Hierarquia de títulos para indicar a estrutura das informações.
- Links utilizados para navegação e botões utilizados para ações ou envio de formulários.
- As imagens recebem textos alternativos descritivos por meio do atributo alt. 
- Foco visível em links, botões e cards para quem navega pelo teclado.
- As animações respeitam a preferência do sistema de reduzir movimento (`prefers-reduced-motion`).
- Itens do menu que ainda não funcionam são marcados com `aria-disabled="true"`.

### Formulários e Controles
- Cada campo possui um label associado por meio dos atributos `for` e `id`.
- Campos obrigatórios utilizam `required` e tipos apropriados, como `email` e `password`.
- Mensagens de feedback para orientar o usuário durante o preenchimento.
- As abas possuem atributos de acessibilidade como `role`, `aria-controls` e `aria-selected`.
- Ícones decorativos são marcados com `aria-hidden="true"` quando o texto adjacente já comunica a ação.
- A busca segue o padrão de combobox do ARIA (`role="combobox"` e `aria-activedescendant`), então o leitor de tela anuncia a sugestão destacada.
- O número de jogos exibidos após um filtro e as confirmações de ações, como "adicionado ao carrinho", são anunciados por leitores de tela (`aria-live`).

## Tecnologias utilizadas
- **HTML** → Estrutura moderna com tags semânticas.
- **Bootstrap 5** → Estilização rápida, responsividade, componentes padronizados e consistentes.
- **Sass** → Organização dos estilos em arquivos parciais, com os tokens do design system em variáveis.
- **JavaScript** → Busca, filtros, carrinho, favoritos e validação do cadastro, sem bibliotecas extras.
- **Iconify** → Icones próprios que ajudam a reforçar a identidade visual.
- **Google Fonts** → Tipografia personalizada para reforçar identidade visual.

## Como rodar localmente
O CSS é gerado a partir do Sass e não fica no repositório, então é preciso compilá-lo antes de abrir o site:

```bash
npm install
npm run build   # gera build/css/main.css
```

Depois, abra a pasta com um servidor local (por exemplo, a extensão Live Server do VS Code) e acesse `index.html`. Durante o desenvolvimento, `npm run dev` recompila o CSS a cada alteração.

## Créditos das imagens
Os jogos, estúdios, preços e avaliações da vitrine são fictícios e servem apenas de exemplo. As artes das páginas de detalhes e as capas dos jogos novos são fotos livres do Wikimedia Commons (licenças CC BY e CC BY-SA). O autor e a licença de cada foto aparecem na legenda da imagem, na página do jogo, e em [public/images/CREDITOS.md](public/images/CREDITOS.md).

## Deploy
Para ver o site no ar use o link → [https://iaragames.vercel.app/](https://iaragames.vercel.app/)

## Autores
Esse projeto foi possível graças a uma equipe foda:

- Ananda - Time de Produto
- Vidal - Time de Ilustração
- Pamella - Time de Marketing
- Vinicius - Time de UI Design
- Thais - Time de desenvolvimento
