import './App.css'

const navItems = [
  ['Início', '#inicio'],
  ['Sobre', '#sobre'],
  ['Projetos', '#projetos'],
  ['Habilidades', '#habilidades'],
  ['Contato', '#contato'],
]

const quickSignals = [
  ['Base real', 'Operações e sistemas corporativos'],
  ['Formação', 'Ciência da Computação'],
  ['Foco', 'Dados, BI e Analytics'],
  ['Prática', 'Python, SQL, dashboards e web'],
]

const dataProjects = [
  {
    eyebrow: 'Case principal',
    title: 'Brazilian E-commerce Analytics',
    intro:
      'Análise de dados públicos da Olist para investigar vendas, entregas, categorias, pagamentos, localização e satisfação do cliente.',
    image: '/images/projects/ecommerce-takeaways.png',
    alt: 'Dashboard do projeto Brazilian E-commerce Analytics com tabela e principais conclusões de negócio.',
    metrics: [
      ['99.441', 'pedidos analisados'],
      ['30', 'colunas na base tratada'],
      ['4,29 → 2,27', 'queda na nota média com atraso'],
    ],
    stack: ['Python', 'Pandas', 'SQL', 'SQLite', 'Streamlit', 'Plotly'],
    notes: [
      'Criação de tabela analítica consolidada no nível do pedido.',
      'Consultas SQL para responder perguntas de negócio.',
      'Dashboard com KPIs, filtros e visualizações para exploração operacional.',
    ],
    link: 'https://github.com/luthhop/brazilian-ecommerce-analytics',
  },
  {
    eyebrow: 'Entrada em dados',
    title: 'Análise de Vagas de Dados no Brasil',
    intro:
      'Projeto de Data Analytics para entender quais habilidades aparecem com mais frequência em vagas de entrada em dados no Brasil.',
    image: '/images/projects/vagas-dashboard.png',
    alt: 'Dashboard do projeto Análise de Vagas de Dados para Iniciantes no Brasil.',
    metrics: [
      ['24', 'vagas na versão inicial'],
      ['SQL', 'skill mais recorrente'],
      ['R$ 2.410', 'média salarial simulada'],
    ],
    stack: ['Python', 'Pandas', 'SQLite', 'SQL', 'Streamlit'],
    notes: [
      'Pipeline para tratamento de CSV e extração de skills por texto.',
      'Base simulada usada para validar o fluxo analítico antes da coleta real.',
      'Projeto conectado à minha própria jornada de entrada na área de dados.',
    ],
    link: 'https://github.com/luthhop/analise-vagas-dados-brasil',
  },
]

const webLab = [
  {
    title: 'Travelgram',
    text: 'Projeto de prática com layout, estrutura visual e fundamentos de HTML/CSS.',
    meta: 'HTML, CSS e layout responsivo',
  },
  {
    title: 'Local Turístico',
    text: 'Página estática para praticar organização de conteúdo, hierarquia e responsividade.',
    meta: 'HTML, CSS e composição editorial',
  },
  {
    title: 'Página de Receita',
    text: 'Exercício de semântica, espaçamento, tipografia e composição de página simples.',
    meta: 'HTML, CSS e semântica',
  },
]

const skillGroups = [
  {
    title: 'Dados e BI',
    items: ['Python', 'Pandas', 'SQL', 'SQLite', 'Power BI', 'Excel', 'Streamlit', 'Plotly'],
  },
  {
    title: 'Desenvolvimento',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'Git', 'GitHub'],
  },
  {
    title: 'Operações e sistemas',
    items: ['Planejamento operacional', 'SAP', 'Quintiq', 'Zeus', 'UE', 'Kaffa'],
  },
  {
    title: 'IA e produtividade',
    items: ['ChatGPT', 'Claude', 'Claude Code', 'Prototipagem', 'Documentação'],
  },
]

const timeline = [
  {
    period: 'nov/2023 - jul/2025',
    title: 'Aprendiz Administrativo',
    detail: 'Rotinas administrativas e operacionais, controle de materiais, EPIs, medidores e documentação.',
  },
  {
    period: 'jul/2025 - atual',
    title: 'Técnico de Programação e Execução I',
    detail: 'Planejamento, acompanhamento de demandas, sistemas corporativos e comunicação entre áreas.',
  },
  {
    period: '2025 - 2029',
    title: 'Ciência da Computação',
    detail: 'Bacharelado na UNINTER, construindo base técnica para dados, BI, analytics e desenvolvimento.',
  },
]

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Lucas Lima dos Santos - início">
        Lucas Lima
      </a>
      <nav aria-label="Navegação principal">
        {navItems.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
    </header>
  )
}

function SectionTitle({ kicker, title, children }) {
  return (
    <div className="section-title">
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  )
}

function ProjectCase({ project }) {
  return (
    <article className="case">
      <div className="case-copy">
        <p className="kicker">{project.eyebrow}</p>
        <h3>{project.title}</h3>
        <p>{project.intro}</p>

        <div className="metric-row" aria-label={`Métricas do projeto ${project.title}`}>
          {project.metrics.map(([value, label]) => (
            <div className="metric" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <ul className="note-list">
          {project.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>

        <div className="tag-row">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <a className="text-link" href={project.link} target="_blank" rel="noreferrer">
          Ver repositório
        </a>
      </div>
      <figure className="case-visual">
        <img src={project.image} alt={project.alt} loading="lazy" />
      </figure>
    </article>
  )
}

function App() {
  return (
    <>
      <Header />
      <main>
        <section className="hero section-shell" id="inicio">
          <div className="hero-copy">
            <p className="kicker">Operações → Ciência da Computação → Dados/BI</p>
            <h1>Dados, BI e Analytics em construção, com base em operações e projetos reais.</h1>
            <p className="lead">
              Sou Lucas Lima dos Santos, estudante de Ciência da Computação. Venho de uma rotina
              operacional com sistemas, processos, prazos e informação. Hoje estou transformando
              essa experiência em projetos com Python, SQL, dashboards e desenvolvimento web.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#projetos">
                Ver projetos
              </a>
              <a className="button secondary" href="mailto:lucaslimadossantos1206@gmail.com">
                Entrar em contato
              </a>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Resumo técnico de Lucas">
            <div className="panel-grid" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p className="panel-label">Portfolio em evolução</p>
            <div className="panel-metrics">
              <div>
                <strong>99.441</strong>
                <span>pedidos analisados</span>
              </div>
              <div>
                <strong>24</strong>
                <span>vagas mapeadas</span>
              </div>
              <div>
                <strong>SQL + Python</strong>
                <span>base dos cases</span>
              </div>
            </div>
          </aside>
        </section>

        <section className="signals section-shell" aria-label="Sinais rápidos">
          {quickSignals.map(([title, text]) => (
            <div className="signal" key={title}>
              <span>{title}</span>
              <strong>{text}</strong>
            </div>
          ))}
        </section>

        <section className="section-shell about" id="sobre">
          <SectionTitle kicker="Sobre" title="Uma trajetória que começa na operação e encontra os dados.">
            Antes de pensar em dashboards, eu já lidava com informação no dia a dia:
            demandas, equipes, sistemas corporativos e processos.
          </SectionTitle>
          <div className="about-grid">
            <p>
              Essa vivência me ajuda a olhar para dados como parte da operação real, não
              só como visualização. No trabalho, aprendi a organizar demandas, acompanhar
              prazos, conversar com áreas diferentes e registrar informações em sistemas
              corporativos. Na Ciência da Computação, estou conectando essa base prática
              com programação, análise, BI e desenvolvimento.
            </p>
            <div className="timeline">
              {timeline.map((item) => (
                <article key={`${item.period}-${item.title}`}>
                  <span>{item.period}</span>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell projects" id="projetos">
          <SectionTitle kicker="Projetos em dados" title="Cases que mostram raciocínio, código e comunicação.">
            Meus projetos partem de perguntas práticas: o que está acontecendo, quais
            padrões aparecem e que decisão isso pode apoiar?
          </SectionTitle>
          <div className="case-stack">
            {dataProjects.map((project) => (
              <ProjectCase key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section className="section-shell product">
          <div>
            <p className="kicker">Produto em construção</p>
            <h2>ProfileAI</h2>
            <p>
              Plataforma SaaS de carreira com IA para o mercado brasileiro. O projeto
              reúne autenticação, banco de dados, APIs de IA, geração de currículo,
              match de vagas e acompanhamento de candidaturas.
            </p>
          </div>
          <div className="architecture" aria-label="Arquitetura do ProfileAI">
            {['React + Vite', 'Node + Express', 'Supabase', 'Claude API', 'Stripe', 'Railway'].map(
              (item) => (
                <span key={item}>{item}</span>
              ),
            )}
          </div>
        </section>

        <section className="section-shell web-lab">
          <SectionTitle kicker="Laboratório web" title="Fundamentos de interface praticados em projetos menores.">
            Projetos simples entram aqui como base: estrutura, semântica, tipografia,
            espaçamento e organização visual.
          </SectionTitle>
          <div className="lab-grid">
            {webLab.map((project) => (
              <article key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <small>{project.meta}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell skills" id="habilidades">
          <SectionTitle kicker="Habilidades" title="Ferramentas organizadas por contexto.">
            Estou construindo uma base técnica voltada a resolver problemas com dados,
            organizar informação e comunicar resultados.
          </SectionTitle>
          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-row">
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-shell method">
          <SectionTitle kicker="Como eu trabalho" title="IA como apoio, contexto como direção.">
            Uso IA para estudar, prototipar e documentar, mas a direção continua
            humana: escolher o problema certo, revisar resultados, entender contexto e
            comunicar decisões.
          </SectionTitle>
          <div className="method-steps">
            {['Entender o problema', 'Organizar os dados', 'Construir e testar', 'Comunicar o resultado'].map(
              (step, index) => (
                <div key={step}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{step}</strong>
                </div>
              ),
            )}
          </div>
        </section>

        <section className="section-shell contact" id="contato">
          <div>
            <p className="kicker">Contato</p>
            <h2>Aberto a estágio, primeira oportunidade e conversas sobre dados e tecnologia.</h2>
          </div>
          <div className="contact-card">
            <p>
              Se você trabalha com tecnologia, dados, BI ou recrutamento para estágio,
              fico à disposição para conversar e apresentar meus projetos com mais detalhe.
            </p>
            <div className="contact-links">
              <a href="https://github.com/luthhop" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/lucas-santos-br/" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
              <a href="mailto:lucaslimadossantos1206@gmail.com">E-mail</a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
