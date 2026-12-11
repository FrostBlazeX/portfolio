import Reveal from "../shared/Reveal";
import Container from "../ui/Container";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

function AboutPreview() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading name="About Me" />

                    <div className="flex max-w-4xl flex-col gap-6 md:gap-8">
            <h2 className="text-lg font-medium tracking-tight md:text-xl">
              I’m Evan — a Frontend Developer in Nigeria, expanding into AI/LLM
              engineering and turning curiosity about how things work into
              applications people actually enjoy using.
            </h2>

            <p className="text-lg leading-relaxed">
              React and Next.js are home base — I build with TypeScript and
              Tailwind CSS, from CMS-driven websites to API-powered products,
              always aiming for performance and accessibility.
            </p>

            <p className="text-lg leading-relaxed">
              Lately I’ve been taking LLM features all the way to production —
              evaluated, observable, guarded, and deployed — and building real
              projects as I go: a retrieval-augmented search service and a
              multi-agent system, each with evals, tracing, and guardrails.
            </p>

            <p className="text-lg leading-relaxed">
              Beyond the code, I’m continuously learning — staying close to
              modern tools and pushing my craft forward.
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export default AboutPreview;
