export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface Article {
  slug: string;
  title: string;
  author: string;
  authorRole?: string;
  publishedAt: string;
  readingTimeMinutes: number;
  content: string;
  excerpt?: string;
  faq?: ArticleFaq[];
  heroImage?: string;
  heroImageAlt?: string;
}

export interface RelatedArticle {
  slug: string;
  title: string;
  category: string;
}

export const ARTICLES: Record<string, Article> = {
  "biohacking-sono": {
    slug: "biohacking-sono",
    title: "Biohacking do Sono: Protocolos Baseados em Evidências para Homens 30+",
    author: "Dr. Ricardo Mendes",
    authorRole: "Especialista em Medicina Integrativa",
    publishedAt: "2026-02-15",
    readingTimeMinutes: 8,
    excerpt: "Otimize seu sono com protocolos baseados em evidências.",
    content: `
      <p>O sono é um dos pilares mais negligenciados da performance masculina. Após os 30 anos, a qualidade do descanso tende a declinar, mas a ciência oferece ferramentas concretas para reverter esse quadro.</p>
      
      <h2>Por que o sono importa mais após os 30</h2>
      <p>A produção de hormônio do crescimento (GH) e a recuperação muscular dependem diretamente das fases profundas do sono. Estudos mostram que homens com privação crônica apresentam níveis mais baixos de testosterona e maior acúmulo de gordura visceral.</p>
      
      <h2>Protocolo básico de higiene do sono</h2>
      <ul>
        <li>Exposição à luz natural nas primeiras horas do dia</li>
        <li>Evitar cafeína após as 14h</li>
        <li>Ambiente escuro e frio (18-20°C)</li>
        <li>Consistência no horário de dormir e acordar</li>
      </ul>
      
      <p>Implementar essas mudanças de forma gradual pode transformar sua energia e recuperação em poucas semanas. A chave é a consistência.</p>
    `,
  },
  "testosterona-lifestyle": {
    slug: "testosterona-lifestyle",
    title: "Testosterona e Estilo de Vida: O Que a Ciência Comprova",
    author: "Dr. Fernando Costa",
    authorRole: "Endocrinologista e Nutrólogo",
    publishedAt: "2026-02-10",
    readingTimeMinutes: 10,
    excerpt: "Entenda como treino, sono e alimentação influenciam seus níveis hormonais.",
    content: `
      <p>A testosterona não é apenas um hormônio — é um marcador de saúde geral. Homens 30+ que buscam otimização precisam entender os fatores modificáveis que impactam seus níveis.</p>
      
      <h2>Treino de força e hormônios</h2>
      <p>Exercícios compostos como agachamento, supino e levantamento terra estimulam a produção natural de testosterona. A intensidade e o volume adequados são fundamentais.</p>
      
      <h2>Nutrição e micronutrientes</h2>
      <p>Zinco, vitamina D e gorduras saudáveis desempenham papéis cruciais na síntese hormonal. Uma dieta equilibrada, não restritiva demais, tende a ser mais benéfica.</p>
    `,
  },
  "foco-mental-produtividade": {
    slug: "foco-mental-produtividade",
    title: "Foco Mental e Produtividade: Técnicas para Homens em Alta Performance",
    author: "Dr. Paulo Silva",
    authorRole: "Psicólogo e Coach de Performance",
    publishedAt: "2026-02-05",
    readingTimeMinutes: 6,
    excerpt: "Técnicas e hábitos para manter a cabeça no jogo.",
    content: `
      <p>Produtividade não é sobre trabalhar mais — é sobre trabalhar com clareza. Homens 30+ que acumulam responsabilidades precisam de sistemas, não de esforço bruto.</p>
      
      <h2>Blocos de foco profundo</h2>
      <p>Reserve janelas de 90 minutos para tarefas que exigem concentração total. Entre os blocos, faça pausas de 10-15 minutos para recuperação cognitiva.</p>
      
      <h2>Gestão de energia, não de tempo</h2>
      <p>Identifique seus picos de energia ao longo do dia e alinhe as tarefas mais exigentes a esses momentos. Isso multiplica a eficiência sem aumentar as horas trabalhadas.</p>
    `,
  },
  "niveis-testosterona-30-40-50-anos": {
    slug: "niveis-testosterona-30-40-50-anos",
    title: "Níveis de Testosterona aos 30, 40 e 50 anos: O que é considerado normal?",
    author: "Dr. Rafael Costa",
    authorRole: "Especialista em Saúde Masculina",
    publishedAt: "2026-02-20",
    readingTimeMinutes: 14,
    excerpt: "Um guia completo sobre níveis de testosterona, sintomas de queda e soluções naturais para homens acima de 30 anos.",
    heroImage: "https://placehold.co/1200x630/1e293b/64748b?text=Gr%C3%A1fico+Testosterona+por+Idade",
    heroImageAlt: "Gráfico comparativo de níveis de testosterona por idade",
    faq: [
      {
        question: "Qual é o nível mínimo aceitável de testosterona?",
        answer: "Em geral, valores abaixo de 300 ng/dL associados a sintomas podem indicar hipogonadismo. O diagnóstico depende de repetição do exame e avaliação médica.",
      },
      {
        question: "Todo homem acima de 50 precisa de reposição?",
        answer: "Não. Muitos homens mantêm níveis adequados e vida funcional sem necessidade de terapia hormonal. A decisão é individualizada.",
      },
      {
        question: "Exercício realmente aumenta testosterona?",
        answer: "Sim, especialmente treino de força e exercícios de alta intensidade. Porém, o efeito depende de consistência e estilo de vida global.",
      },
    ],
    content: `
      <h2>Introdução: quando o corpo começa a dar sinais</h2>
      <p>Você acorda mais cansado do que deveria. A energia que antes sobrava agora precisa ser administrada. O treino rende menos. A libido oscila. A concentração falha. E, silenciosamente, surge a dúvida: "Será que minha testosterona está baixa?"</p>
      <p>Homens entre 30 e 50 anos vivem o período mais produtivo da vida profissional e familiar. É justamente nessa fase que o corpo começa a mudar. A testosterona — principal hormônio masculino — atinge seu pico no início da vida adulta e, a partir daí, inicia um declínio gradual. Isso é fisiológico. O problema é quando a queda ultrapassa o esperado e começa a impactar qualidade de vida, desempenho cognitivo, composição corporal e saúde cardiovascular.</p>
      <p>Este artigo esclarece, com base científica, o que é considerado normal aos 30, 40 e 50 anos, quando acender o alerta e quais medidas práticas podem ser adotadas.</p>

      <h2>O que é testosterona e por que ela importa tanto?</h2>
      <p>A testosterona é produzida principalmente nos testículos, sob estímulo do eixo hipotálamo-hipófise-gonadal. Ela influencia muito mais do que apenas desejo sexual.</p>
      <p>Entre suas funções principais estão:</p>
      <ul>
        <li>Manutenção da massa muscular</li>
        <li>Regulação da gordura corporal</li>
        <li>Produção de espermatozoides</li>
        <li>Saúde óssea</li>
        <li>Energia e vitalidade</li>
        <li>Estabilidade emocional</li>
        <li>Capacidade de foco e tomada de decisão</li>
      </ul>
      <p>Os níveis são medidos por exame de sangue, geralmente pela manhã (entre 7h e 10h), quando a concentração está mais alta.</p>
      <p>Existem dois parâmetros principais:</p>
      <ul>
        <li><strong>Testosterona total</strong> (valor geral no sangue)</li>
        <li><strong>Testosterona livre</strong> (fração biologicamente ativa)</li>
      </ul>
      <p>A interpretação correta exige avaliação médica, pois idade, sintomas e contexto clínico são determinantes.</p>

      <h2>Níveis considerados normais aos 30 anos</h2>
      <p>Por volta dos 30 anos, o homem ainda está próximo do pico hormonal.</p>
      <p>Valores de referência da testosterona total:</p>
      <ul>
        <li>Aproximadamente 300 a 1.000 ng/dL (varia conforme laboratório)</li>
        <li>Homens saudáveis nessa faixa etária costumam apresentar níveis entre 500 e 800 ng/dL.</li>
      </ul>
      <p>Se um homem de 30 anos apresenta testosterona próxima de 300 ng/dL acompanhada de sintomas como:</p>
      <ul>
        <li>Fadiga persistente</li>
        <li>Queda da libido</li>
        <li>Dificuldade de ganho muscular</li>
        <li>Irritabilidade</li>
      </ul>
      <p>Isso merece investigação.</p>
      <p><strong>Importante:</strong> um valor isolado não define diagnóstico. O exame deve ser repetido e correlacionado com sintomas.</p>

      <h2>Níveis considerados normais aos 40 anos</h2>
      <p>A partir dos 35 anos, ocorre uma redução média de cerca de 1% ao ano nos níveis de testosterona.</p>
      <p>Aos 40 anos, é comum que os níveis estejam levemente menores que aos 30, mas ainda dentro da faixa de normalidade.</p>
      <p>Intervalo esperado:</p>
      <ul>
        <li>Entre 400 e 700 ng/dL, em homens saudáveis</li>
      </ul>
      <p>O problema é que, aos 40, entram outros fatores:</p>
      <ul>
        <li>Estresse crônico</li>
        <li>Sedentarismo</li>
        <li>Aumento de gordura visceral</li>
        <li>Privação de sono</li>
        <li>Consumo frequente de álcool</li>
      </ul>
      <p>Esses elementos podem acelerar a queda hormonal além do envelhecimento natural.</p>
      <p>Muitos homens nessa idade atribuem sintomas ao "cansaço da rotina", quando, na verdade, pode haver uma combinação de hábitos ruins e redução hormonal.</p>

      <h2>Níveis considerados normais aos 50 anos</h2>
      <p>Aos 50 anos, a redução fisiológica já é mais perceptível.</p>
      <p>Valores entre 350 e 600 ng/dL podem ser considerados compatíveis com a idade, desde que não haja sintomas relevantes.</p>
      <p>Aqui é fundamental separar duas situações:</p>
      <ul>
        <li><strong>Envelhecimento natural</strong></li>
        <li><strong>Hipogonadismo tardio</strong> (andropausa)</li>
      </ul>
      <p>O hipogonadismo ocorre quando a testosterona está abaixo de 300 ng/dL associada a sintomas clínicos claros.</p>
      <p>Nem todo homem aos 50 precisa de reposição hormonal. A decisão depende de:</p>
      <ul>
        <li>Exames confirmatórios</li>
        <li>Avaliação clínica detalhada</li>
        <li>Exclusão de causas reversíveis</li>
      </ul>
      <p>Reposição sem critério é erro. Negligenciar sintomas também é.</p>

      <h2>O que realmente faz a testosterona cair?</h2>
      <p>A idade é apenas um dos fatores. Outros elementos têm impacto significativo:</p>
      <ol class="numbered-list">
        <li><strong>Excesso de gordura corporal</strong> — O tecido adiposo converte testosterona em estrogênio através da enzima aromatase.</li>
        <li><strong>Sono insuficiente</strong> — Dormir menos de 6 horas por noite pode reduzir significativamente os níveis hormonais.</li>
        <li><strong>Estresse crônico</strong> — O cortisol elevado compete com a produção de testosterona.</li>
        <li><strong>Sedentarismo</strong> — A musculação e exercícios de força estimulam produção hormonal.</li>
        <li><strong>Doenças metabólicas</strong> — Diabetes tipo 2, síndrome metabólica e resistência à insulina estão associados a níveis reduzidos.</li>
      </ol>
      <p>Em muitos casos, a queda hormonal é mais consequência do estilo de vida do que da idade isoladamente.</p>

      <h2>Quando procurar avaliação médica?</h2>
      <p>Procure investigação se houver:</p>
      <ul>
        <li>Queda persistente da libido</li>
        <li>Disfunção erétil</li>
        <li>Redução acentuada de massa muscular</li>
        <li>Aumento de gordura abdominal</li>
        <li>Desânimo contínuo</li>
        <li>Dificuldade de concentração</li>
      </ul>
      <p>O exame ideal é a testosterona total matinal, repetido em duas ocasiões.</p>
      <p><strong>Jamais inicie reposição por conta própria.</strong></p>

      <h2>Passos Práticos para Melhorar a Testosterona Naturalmente</h2>
      <p>Antes de pensar em terapia hormonal, ajuste o que está sob seu controle.</p>
      <ol class="numbered-list">
        <li><strong>Priorize musculação</strong> — Treino de força 3 a 4 vezes por semana é um dos estímulos mais eficazes.</li>
        <li><strong>Reduza gordura abdominal</strong> — Perder 5–10% do peso corporal já pode melhorar significativamente os níveis hormonais.</li>
        <li><strong>Durma 7–8 horas por noite</strong> — O pico de produção ocorre durante o sono profundo.</li>
        <li><strong>Controle o estresse</strong> — Práticas como respiração controlada e redução de sobrecarga mental fazem diferença.</li>
        <li><strong>Evite álcool em excesso</strong> — Consumo frequente prejudica o eixo hormonal.</li>
        <li><strong>Garanta ingestão adequada de:</strong> Zinco, Magnésio, Vitamina D. Suplementação só com orientação profissional.</li>
        <li><strong>Faça exames anuais após os 40</strong> — Monitorar é mais inteligente do que remediar.</li>
      </ol>

      <h2>Reposição hormonal: solução ou risco?</h2>
      <p>A terapia de reposição de testosterona (TRT) é indicada apenas quando:</p>
      <ul>
        <li>Níveis estão consistentemente baixos</li>
        <li>Há sintomas clínicos relevantes</li>
        <li>Outras causas foram descartadas</li>
      </ul>
      <p><strong>Benefícios possíveis:</strong></p>
      <ul>
        <li>Melhora da libido</li>
        <li>Aumento de energia</li>
        <li>Recuperação de massa muscular</li>
        <li>Melhora da densidade óssea</li>
      </ul>
      <p><strong>Riscos potenciais:</strong></p>
      <ul>
        <li>Aumento do hematócrito</li>
        <li>Supressão da fertilidade</li>
        <li>Alterações prostáticas</li>
        <li>Dependência do tratamento</li>
      </ul>
      <p>TRT não é atalho para performance. É tratamento médico.</p>

      <h2>Conclusão</h2>
      <p>A queda de testosterona ao longo das décadas é natural. O que não é natural é ignorar sintomas que afetam sua qualidade de vida.</p>
      <ul>
        <li><strong>Aos 30,</strong> o foco deve ser prevenção.</li>
        <li><strong>Aos 40,</strong> monitoramento estratégico.</li>
        <li><strong>Aos 50,</strong> avaliação criteriosa e decisões conscientes.</li>
      </ul>
      <p>A boa notícia é que grande parte da manutenção hormonal depende de escolhas diárias. Antes de buscar soluções externas, ajuste o básico: treino, sono, alimentação e controle do estresse.</p>
      <p>Se você quer aprofundar seu conhecimento sobre saúde masculina, metabolismo e desempenho físico após os 30, explore os outros artigos do blog. Informação sólida é o primeiro passo para decisões melhores.</p>
    `,
  },
};

export const RELATED_ARTICLES: Record<string, RelatedArticle[]> = {
  "biohacking-sono": [
    { slug: "testosterona-lifestyle", title: "Testosterona e Estilo de Vida", category: "Hormônios" },
    { slug: "niveis-testosterona-30-40-50-anos", title: "Níveis de Testosterona 30-50 anos", category: "Hormônios" },
    { slug: "foco-mental-produtividade", title: "Foco Mental e Produtividade", category: "Performance" },
  ],
  "testosterona-lifestyle": [
    { slug: "niveis-testosterona-30-40-50-anos", title: "Níveis de Testosterona 30-50 anos", category: "Hormônios" },
    { slug: "biohacking-sono", title: "Biohacking do Sono", category: "Biohacking" },
    { slug: "foco-mental-produtividade", title: "Foco Mental e Produtividade", category: "Performance" },
  ],
  "foco-mental-produtividade": [
    { slug: "biohacking-sono", title: "Biohacking do Sono", category: "Biohacking" },
    { slug: "niveis-testosterona-30-40-50-anos", title: "Níveis de Testosterona 30-50 anos", category: "Hormônios" },
    { slug: "testosterona-lifestyle", title: "Testosterona e Estilo de Vida", category: "Hormônios" },
  ],
  "niveis-testosterona-30-40-50-anos": [
    { slug: "testosterona-lifestyle", title: "Testosterona e Estilo de Vida", category: "Hormônios" },
    { slug: "biohacking-sono", title: "Biohacking do Sono", category: "Biohacking" },
    { slug: "foco-mental-produtividade", title: "Foco Mental e Produtividade", category: "Performance" },
  ],
};

export function getArticle(slug: string): Article | undefined {
  return ARTICLES[slug];
}

export function getRelatedArticles(slug: string): RelatedArticle[] {
  return RELATED_ARTICLES[slug] ?? [];
}
