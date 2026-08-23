import Section from "./Section";

const GITHUB_PROFILE = "https://github.com/crysthian-pires";

const projects = [
  {
    title: "Sistema de Gestão de Clientes e Estoque",
    description:
      "Sistema criado para recrutadores explorarem fluxos completos.",
    tags: ["Java", "Spring Boot", "React", "PostgreSQL", "Docker"],
  },
  {
    title: "Compra de dados por CPF",
    description: "API REST para compra e consulta de CPFs.",
    tags: ["Python", "Flask", "MongoDB", "AWS S3", "Swagger"],
  },
  {
    title: "Sistema para o usuário bater ponto",
    description:
      "API REST para controle de ponto, cadastro de usuários e geração de relatórios.",
    tags: ["Java", "Spring Boot", "Angular", "MySQL"],
  },
  {
    title: "Sistema Sinqia com foco bancário",
    description: "Sistema corporativo com foco em soluções do setor bancário.",
    tags: ["Java", "JSF", "SQL Server"],
  },
  {
    title: "Sistema de Testes da Porto Seguro",
    description:
      "Testes automatizados de fluxo de automóveis e API auxiliar para alimentação dos testes.",
    tags: ["Java", "Spring Boot", "Cypress", "MySQL"],
  },
  {
    title: "Premier Pet",
    description:
      "API de leitura de planilhas Excel referentes a embalagens e cruzamento com OCR.",
    tags: ["Python", "TesseractOCR", "openpyxl"],
  },
];

export default function Projects() {
  return (
    <Section
      id="projetos"
      title="projects"
      command="git log --oneline projects/"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="flex flex-col rounded-md border border-border bg-card p-5 transition-colors hover:border-accent/50"
          >
            <h3 className="font-mono text-sm font-medium text-foreground-muted">
              <span className="text-accent" aria-hidden="true">
                {"//"}
              </span>{" "}
              {String(index + 1).padStart(2, "0")}. {project.title}
            </h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-foreground">
              {project.description}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-foreground-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-5 border-t border-border pt-4">
              <a
                href={GITHUB_PROFILE}
                target="_blank"
                rel="noreferrer noopener"
                className="text-accent transition-opacity hover:opacity-80"
              >
                ./code
              </a>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
