import type { ComponentType, SVGProps } from "react";
import {
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiSass,
  SiGit,
  SiVercel,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiSqlite,
} from "react-icons/si";
import {
  Accessibility,
  Blocks,
  Gauge,
  Smartphone,
  ScanSearch,
  Bot,
  Workflow,
  Sparkles,
  FlaskConical,
  Activity,
  ShieldCheck,
  Braces,
} from "lucide-react";

type SkillIcon = ComponentType<SVGProps<SVGSVGElement>>;

export interface Skill {
  name: string;
  icon: SkillIcon;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

export const skills: SkillCategory[] = [
    {
    category: "Languages",
    items: [
      { name: "JavaScript (ES6+)", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Python", icon: SiPython },
      { name: "HTML5", icon: SiHtml5 },
      { name: "CSS3", icon: SiCss },
    ],
  },
    {
    category: "AI / LLM Engineering",
    items: [
      { name: "FastAPI", icon: SiFastapi },
      { name: "RAG & Semantic Search", icon: ScanSearch },
      { name: "Multi-Agent Systems", icon: Bot },
      { name: "LangGraph", icon: Workflow },
      { name: "Prompt Engineering", icon: Sparkles },
    ],
  },
  {
    category: "LLM in Production",
    items: [
      { name: "Evaluation (Promptfoo)", icon: FlaskConical },
      { name: "Observability (Langfuse)", icon: Activity },
      { name: "Guardrails", icon: ShieldCheck },
      { name: "Structured Outputs (Pydantic)", icon: Braces },
      { name: "Postgres / pgvector", icon: SiPostgresql },
      { name: "SQLite", icon: SiSqlite },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
    ],
  },
  {
    category: "Styling",
    items: [
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "SCSS", icon: SiSass },
    ],
  },
  {
    category: "Tools & Practices",
    items: [
      { name: "Git", icon: SiGit },
      { name: "Vercel", icon: SiVercel },
      { name: "Responsive Design", icon: Smartphone },
      { name: "Accessibility", icon: Accessibility },
      { name: "Component Architecture", icon: Blocks },
      { name: "Performance Optimization", icon: Gauge },
    ],
  },
];

export const flatSkills: Skill[] = skills.flatMap((group) => group.items);
