import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  return (
    <Section id="about" command="cat about.md" title="Sobre">
      <Reveal delay={80}>
        <div className="max-w-2xl space-y-4 border-l border-border pl-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <p>
            Sou analista e desenvolvedor de software com foco em back-end Java e
            Spring Boot. Trabalho na construção de APIs REST bem estruturadas,
            regras de negócio confiáveis e integrações entre sistemas — sempre
            com atenção a testes, legibilidade e manutenção do código.
          </p>
          <p>
            No front-end, uso React com TypeScript e Tailwind CSS para entregar
            interfaces limpas e objetivas. Gosto de resolver problemas de ponta
            a ponta: entender o processo, modelar os dados, implementar e medir
            o resultado.
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
