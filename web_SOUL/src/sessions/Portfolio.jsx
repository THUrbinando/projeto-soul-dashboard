import { ExternalLink, BarChart3 } from "lucide-react"

const projects = [
  {
    type: "Web Application",
    name: "TitanPower Academia",
    description: "Sistema completo para gestao de academias com controle de alunos, planos e treinos.",
    link: null,
  },
  {
    type: "E-commerce",
    name: "TechForge E-commerce",
    description: "Plataforma de e-commerce robusta com gestao de produtos, pedidos e pagamentos.",
    link: "https://github.com/Mxthxzy000/techforge-ecommerce",
  },
]

export function PortfolioSection() {
  return (
    <section className="portfolio-section">
      <div className="container">
        <div className="section-header">
          <div className="section-badge">
            <BarChart3 className="h-4 w-4" />
            <span>Nosso Portfolio</span>
          </div>
          <h2 className="section-title">
            Projetos que entregamos
          </h2>
        </div>

        <div className="portfolio-grid">
          {projects.map((project) => (
            <a
              key={project.name}
              href={project.link || "#"}
              target={project.link ? "_blank" : undefined}
              rel={project.link ? "noopener noreferrer" : undefined}
              className={`portfolio-card ${project.link ? "portfolio-card--clickable" : ""}`}
              onClick={project.link ? undefined : (e) => e.preventDefault()}
            >
              <div className="portfolio-card-header">
                <span className="portfolio-type">
                  {project.type}
                </span>
                {project.link && <ExternalLink className="portfolio-link-icon h-5 w-5" />}
              </div>
              <h3 className="portfolio-name">
                {project.name}
              </h3>
              <p className="portfolio-desc">
                {project.description}
              </p>
              {project.link && (
                <div className="portfolio-link-text">
                  Ver no GitHub
                </div>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
