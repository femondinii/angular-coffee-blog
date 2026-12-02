import { Article } from '../models/article.model';

const AUTHOR = "It's Coffee Time";

export const ARTICLES: readonly Article[] = [
  {
    id: 1,
    slug: 'historia-do-cafe',
    title: 'A história do café: da Etiópia ao mundo',
    subtitle: 'Como uma pequena fruta conquistou o planeta',
    excerpt:
      'Das montanhas etíopes às fazendas brasileiras, a trajetória de uma das bebidas mais consumidas do mundo.',
    imageUrl: 'assets/images/historia-cafe.jpg',
    category: 'Curiosidades',
    author: AUTHOR,
    publishedAt: '2026-12-02',
    readingTime: 3,
    featured: true,
    tags: ['história', 'origem', 'cultura'],
    content: `
<p>O café arábica nasceu nas terras altas da Etiópia, onde a planta ainda cresce de forma silvestre. A história mais repetida fala de Kaldi, um pastor que notou suas cabras agitadas depois de comerem frutos vermelhos. É uma lenda, registrada séculos depois dos supostos acontecimentos, mas aponta para a região certa.</p>
<h2>Do Iêmen às cafeterias</h2>
<p>Os primeiros registros seguros do consumo da bebida vêm do Iêmen, no século XV, onde comunidades sufis a usavam para atravessar as noites de oração. O porto de Moca se tornou o grande ponto de saída dos grãos, e o hábito se espalhou por Meca, Cairo e Istambul. As casas de café viraram lugares de conversa, jogos e debate, e por isso chegaram a ser proibidas em alguns momentos.</p>
<h2>A chegada à Europa</h2>
<p>No século XVII, comerciantes venezianos levaram o café à Europa. Cafeterias surgiram em Veneza, Londres e Paris e passaram a reunir mercadores, escritores e cientistas. Os holandeses romperam o monopólio árabe ao cultivar a planta em Java.</p>
<h2>O café no Brasil</h2>
<p>Segundo o relato tradicional, em 1727 o sargento-mor Francisco de Melo Palheta trouxe sementes e mudas da Guiana Francesa para o Pará. Mais tarde, as lavouras avançaram pelo Vale do Paraíba, por São Paulo e por Minas Gerais. No século XIX o Brasil já era o maior produtor do mundo, posição que mantém até hoje.</p>
<p>Boa parte dessa expansão foi construída sobre o trabalho de pessoas escravizadas, um capítulo indispensável para entender a riqueza gerada pelo café no país.</p>`,
  },
  {
    id: 2,
    slug: 'arabica-vs-robusta',
    title: 'Arábica vs. Robusta: quais são as diferenças?',
    subtitle: 'Duas espécies, dois jeitos de sentir o café',
    excerpt: 'Sabor, cafeína, cultivo e preço: o que separa as duas espécies mais plantadas.',
    imageUrl: 'assets/images/arabica-robusta.jpg',
    category: 'Tipos de café',
    author: AUTHOR,
    publishedAt: '2026-11-25',
    readingTime: 2,
    featured: false,
    tags: ['arábica', 'robusta', 'grãos', 'sabor'],
    content: `
<p>Quase todo o café consumido no mundo vem de duas espécies: <em>Coffea arabica</em> e <em>Coffea canephora</em>, esta última conhecida pelas variedades robusta e conilon.</p>
<h2>No cultivo</h2>
<p>O arábica prefere altitudes maiores e temperaturas amenas, e é mais sensível a pragas e doenças. O canéfora suporta mais calor, cresce em áreas baixas e costuma render mais por planta. No Brasil, o Espírito Santo e Rondônia se destacam na sua produção.</p>
<h2>Na xícara</h2>
<ul>
<li><strong>Arábica:</strong> mais doce e aromático, com acidez perceptível e notas que podem lembrar frutas, flores ou chocolate.</li>
<li><strong>Robusta:</strong> mais encorpado e amargo, com notas de cacau amargo, cereais e madeira.</li>
</ul>
<h2>Cafeína</h2>
<p>O robusta tem aproximadamente o dobro da cafeína do arábica. A substância também ajuda a planta a se defender de insetos.</p>
<h2>Qual escolher?</h2>
<p>Não existe uma espécie sempre melhor. Robustas bem cultivados e processados podem ser excelentes, e muitos blends para espresso os usam para dar corpo e uma crema mais persistente. Vale provar os dois, sem açúcar, lado a lado.</p>`,
  },
  {
    id: 3,
    slug: 'cafe-na-prensa-francesa',
    title: 'Como preparar café na prensa francesa',
    subtitle: 'Imersão simples para uma xícara encorpada',
    excerpt: 'Proporção, moagem e tempo certos para extrair o melhor da prensa francesa.',
    imageUrl: 'assets/images/prensa-francesa.jpg',
    category: 'Métodos de preparo',
    author: AUTHOR,
    publishedAt: '2026-11-18',
    readingTime: 2,
    featured: false,
    tags: ['prensa francesa', 'imersão', 'moagem'],
    content: `
<p>Na prensa francesa o pó fica em contato com toda a água durante o preparo. Como o filtro é metálico, os óleos passam para a xícara e a bebida ganha corpo.</p>
<h2>O que você precisa</h2>
<ul>
<li>30 g de café em moagem grossa</li>
<li>450 ml de água entre 92 °C e 96 °C</li>
<li>Prensa francesa, colher e cronômetro</li>
</ul>
<h2>Passo a passo</h2>
<ol>
<li>Escalde a prensa com água quente e descarte.</li>
<li>Coloque o café e despeje toda a água, molhando o pó por igual.</li>
<li>Espere 4 minutos.</li>
<li>Mexa a camada que se formou na superfície e retire a espuma com a colher.</li>
<li>Encaixe a tampa e pressione o êmbolo devagar.</li>
<li>Sirva em seguida, para o café não continuar extraindo.</li>
</ol>
<h2>Se não ficou bom</h2>
<p>Amargo demais costuma indicar moagem fina ou tempo excessivo. Fraco e azedo pede moagem um pouco mais fina ou mais tempo. Mude uma coisa de cada vez.</p>`,
  },
  {
    id: 4,
    slug: 'guia-do-metodo-v60',
    title: 'Guia completo do método V60',
    subtitle: 'Controle e clareza no café coado',
    excerpt: 'Entenda o cone japonês e siga uma receita confiável para começar.',
    imageUrl: 'assets/images/metodo-v60.jpg',
    category: 'Métodos de preparo',
    author: AUTHOR,
    publishedAt: '2026-11-11',
    readingTime: 3,
    featured: false,
    tags: ['v60', 'coado', 'filtro', 'moagem'],
    content: `
<p>O V60, da japonesa Hario, é um cone com ângulo de 60 graus, nervuras em espiral e uma abertura grande no fundo. A velocidade da extração depende principalmente da moagem e da forma de despejar a água.</p>
<h2>Receita base</h2>
<ul>
<li>15 g de café em moagem média-fina</li>
<li>250 ml de água a cerca de 93 °C</li>
<li>Filtro de papel, balança e, se possível, chaleira de bico fino</li>
</ul>
<h2>Passo a passo</h2>
<ol>
<li>Lave o filtro com água quente para tirar o gosto de papel e aquecer o conjunto.</li>
<li>Adicione o café e nivele.</li>
<li>Pré-infusão: despeje 40 ml e aguarde 30 a 45 segundos. O pó incha ao liberar gás.</li>
<li>Despeje em círculos, do centro para fora, até 150 ml.</li>
<li>Quando o nível baixar um pouco, complete até 250 ml.</li>
<li>O escoamento deve terminar por volta de 3 minutos.</li>
</ol>
<h2>Como ajustar</h2>
<p>Se escorreu rápido e ficou aguado ou azedo, moa mais fino. Se demorou muito e ficou amargo ou seco, moa mais grosso.</p>`,
  },
  {
    id: 5,
    slug: 'o-que-e-cafe-especial',
    title: 'O que é café especial?',
    subtitle: 'Muito além de uma embalagem bonita',
    excerpt: 'Pontuação, rastreabilidade e cuidado: os critérios por trás do termo.',
    imageUrl: 'assets/images/cafe-especial.jpg',
    category: 'Curiosidades',
    author: AUTHOR,
    publishedAt: '2026-11-04',
    readingTime: 2,
    featured: false,
    tags: ['café especial', 'produção', 'sabor'],
    content: `
<p>Café especial é aquele que alcança pelo menos 80 pontos, em uma escala de 100, na avaliação sensorial consagrada pela Specialty Coffee Association.</p>
<h2>Como a nota é dada</h2>
<p>Provadores treinados fazem a chamada <em>cupping</em>: várias xícaras preparadas do mesmo modo, avaliadas em aroma, sabor, acidez, corpo, equilíbrio e finalização. Defeitos nos grãos reduzem a qualidade do lote.</p>
<h2>O que vem antes da xícara</h2>
<ul>
<li>Colheita dos frutos maduros</li>
<li>Secagem e processamento cuidadosos</li>
<li>Separação e armazenamento adequados</li>
<li>Torra que valoriza a origem do grão</li>
</ul>
<h2>O que procurar no pacote</h2>
<p>Fazenda ou região, variedade, processo, altitude e data de torra são bons sinais de rastreabilidade. As notas descritas, como caramelo ou frutas vermelhas, vêm do próprio grão e do processo, não de aromatizantes.</p>`,
  },
  {
    id: 6,
    slug: 'como-escolher-a-moagem',
    title: 'Como escolher a moagem ideal para seu café',
    subtitle: 'O ajuste que mais muda o resultado',
    excerpt: 'Veja qual granulometria combina com cada método e como corrigir o sabor.',
    imageUrl: 'assets/images/moagem.jpg',
    category: 'Receitas e dicas',
    author: AUTHOR,
    publishedAt: '2026-10-28',
    readingTime: 2,
    featured: false,
    tags: ['moagem', 'extração', 'armazenamento'],
    content: `
<p>Quanto mais fino o pó, maior a superfície em contato com a água e mais rápida a extração. Por isso cada método pede uma moagem diferente.</p>
<h2>Guia rápido</h2>
<ul>
<li><strong>Grossa:</strong> prensa francesa e extração a frio</li>
<li><strong>Média-grossa:</strong> Chemex</li>
<li><strong>Média-fina:</strong> V60 e coador comum</li>
<li><strong>Fina:</strong> cafeteira italiana</li>
<li><strong>Muito fina:</strong> espresso</li>
</ul>
<p>A Aeropress aceita várias moagens, desde que o tempo acompanhe.</p>
<h2>Use o paladar</h2>
<p>Azedo e ralo geralmente significa subextração: moa mais fino. Amargo e áspero sugere superextração: moa mais grosso.</p>
<h2>Moa na hora</h2>
<p>O café moído perde aroma depressa. Um moedor de mós produz partículas mais uniformes que o de lâminas. Guarde os grãos em um pote opaco e bem fechado, longe de calor e umidade.</p>`,
  },
  {
    id: 7,
    slug: 'cappuccino-em-casa',
    title: 'Como fazer um bom cappuccino em casa',
    subtitle: 'Espresso, leite e espuma em equilíbrio',
    excerpt: 'Uma receita possível mesmo sem máquina profissional.',
    imageUrl: 'assets/images/cappuccino.jpg',
    category: 'Receitas e dicas',
    author: AUTHOR,
    publishedAt: '2026-10-21',
    readingTime: 2,
    featured: false,
    tags: ['cappuccino', 'leite', 'espresso', 'receita'],
    content: `
<p>O cappuccino italiano leva espresso, leite vaporizado e espuma. Canela e chocolate são opcionais.</p>
<h2>Ingredientes para uma xícara</h2>
<ul>
<li>30 ml de espresso, ou café bem forte de cafeteira italiana</li>
<li>120 ml de leite integral gelado</li>
</ul>
<h2>Preparo</h2>
<ol>
<li>Aqueça a xícara com água quente.</li>
<li>Prepare o café.</li>
<li>Aqueça o leite até cerca de 60 °C, sem ferver.</li>
<li>Sem vaporizador, bata o leite quente na prensa francesa, subindo e descendo o êmbolo por 20 a 30 segundos.</li>
<li>Bata a jarra na bancada e gire o leite até a espuma ficar lisa e brilhante.</li>
<li>Despeje sobre o café, terminando com a espuma.</li>
</ol>
<h2>Dica</h2>
<p>Leite muito quente perde doçura e forma uma espuma pior. Se não tiver termômetro, pare quando a jarra ficar quente demais para segurar por mais de um instante.</p>`,
  },
  {
    id: 8,
    slug: 'torra-clara-media-e-escura',
    title: 'Torra clara, média e escura: entenda as diferenças',
    subtitle: 'O que o fogo faz com o grão',
    excerpt: 'Como o ponto de torra altera acidez, corpo, doçura e amargor.',
    imageUrl: 'assets/images/torra.jpg',
    category: 'Tipos de café',
    author: AUTHOR,
    publishedAt: '2026-10-14',
    readingTime: 2,
    featured: false,
    tags: ['torra', 'grãos', 'sabor'],
    content: `
<p>O grão cru é esverdeado e quase não lembra a bebida. Na torra, o calor cria centenas de compostos aromáticos e dá ao café sua cor.</p>
<h2>Clara</h2>
<p>Grãos castanho-claros e sem óleo na superfície. Preserva mais as características de origem, com acidez viva e corpo leve.</p>
<h2>Média</h2>
<p>Equilibra acidez, doçura e corpo, com notas que costumam lembrar caramelo e castanhas. É uma boa porta de entrada e funciona em muitos métodos.</p>
<h2>Escura</h2>
<p>Grãos escuros, às vezes brilhantes de óleo. Predominam o amargor e as notas de torrefação, e as diferenças de origem ficam menos perceptíveis.</p>
<h2>Um mito comum</h2>
<p>Torra escura não significa muito mais cafeína. A diferença entre os pontos é pequena e depende também de como o café é medido, por peso ou por volume.</p>`,
  },
];
