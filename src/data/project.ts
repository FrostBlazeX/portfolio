export interface Project {
  name: string;
  description: string;
  longDescription: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  featured: boolean;
  image: string;
  slug: string;
  year: number;
  category: ProjectCategory;
  highlights: string[];
  challenges: string[];
  features: string[];
}

export type ProjectCategory =
  | "E-commerce"
  | "CMS"
  | "API Project"
  | "Landing Page"
  | "Travel"
  | "Web Application"
  | "Clone"
  | "AI Engineering";

export const projects: Project[] = (
  [
        {
      name: "Frost Arena RAG",
      slug: "frost-arena-rag",
      description:
        "Production RAG service — hybrid retrieval, reranking, guardrails, and a CI eval gate.",
      longDescription:
        "A production-grade Retrieval-Augmented Generation service answering questions over a venue knowledge base. Hybrid retrieval — dense pgvector search plus Postgres full-text, fused with Reciprocal Rank Fusion — and an LLM listwise reranker lift retrieval from MRR 0.68 to 0.85 (hit-rate@5 71% → 90%). Every answer passes input and output guardrails (a prompt-injection gate and a grounding check), is traced end-to-end in Langfuse, and is held to a re-runnable Promptfoo eval suite that gates CI. Deployed on Render; it's the backend behind the Frost Workbench chat UI.",
      techStack: ["FastAPI", "Python", "Postgres / pgvector", "Groq", "Langfuse", "Promptfoo", "Render"],
      githubUrl: "https://github.com/FrostBlazeX/frost-arena-rag",
      liveUrl: "https://frost-workbench.vercel.app/",
      featured: true,
      image: "/projects/frost-workbench-chat.png",
      year: 2026,
      category: "AI Engineering",
      highlights: [
        "Hybrid dense + keyword retrieval fused with Reciprocal Rank Fusion",
        "LLM reranker lifting retrieval MRR 0.68 → 0.85",
        "Input and output guardrails on every answer",
        "Promptfoo eval suite gating CI",
        "End-to-end Langfuse tracing (latency, tokens, cost)",
      ],
      features: [
        "Ask questions over a venue knowledge base",
        "Streaming answers with cited sources",
        "Graceful refusal of off-topic or unsafe questions",
      ],
      challenges: [
        "Measuring retrieval honestly with a hostile 321-doc corpus",
        "Choosing the reranker on evidence — 20B matched 120B at 3–4× the speed",
        "Keeping guardrail refusals stable enough to gate CI deterministically",
      ],
    },
    {
      name: "GitHub Repos Agent",
      slug: "github-repos-agent",
      description:
        "Multi-agent system — a supervisor routing to specialists, built hand-rolled and in LangGraph.",
      longDescription:
        "A tool-using agent over a GitHub-repositories database, evolved into a multi-agent system: a supervisor plans the work and routes to retriever and analyst specialists. Built twice — hand-rolled in plain Python, then re-expressed as a LangGraph StateGraph — and validated by a single shared orchestration eval covering routing, task decomposition, and safe termination. It streams each step as a live tool-call timeline into the Frost Workbench UI. Structured outputs (Pydantic), input/output guardrails, Langfuse tracing, deployed on Render.",
      techStack: ["FastAPI", "Python", "SQLite", "LangGraph", "Pydantic", "Groq", "Langfuse", "Render"],
      githubUrl: "https://github.com/FrostBlazeX/github-repos-api",
      liveUrl: "https://frost-workbench.vercel.app/agent",
      featured: true,
      image: "/projects/frost-workbench-agent.png",
      year: 2026,
      category: "AI Engineering",
      highlights: [
        "Supervisor + specialists orchestration (planner, retriever, analyst)",
        "Built hand-rolled and in LangGraph behind one shared eval",
        "Live tool-call timeline streamed to the UI",
        "Turn-cap + fail-safe termination (no runaway loops)",
        "Structured outputs with input/output guardrails",
      ],
      features: [
        "Ask natural-language questions about a GitHub repo set",
        "Watch the agent plan, route, and act step by step",
        "Structured repository analysis (summary, topics, difficulty)",
      ],
      challenges: [
        "Preventing runaway agent loops — a turn cap, demonstrated live",
        "A provider tool-schema issue: optional params rejecting null",
        "Writing an eval that tests orchestration, not answer prose",
      ],
    },

    {
      name: "Frontpage",
      slug: "front-page",
      description: "Read and manage RSS articles in one place.",
      longDescription:
        "A React and TypeScript application for reading and managing RSS articles, featuring a responsive interface, article organization, and a scalable component architecture.",
      techStack: ["HTML", "Tailwind CSS", "TypeScript"],
      githubUrl: "https://github.com/FrostBlazeX/Frontpage",
      liveUrl: "https://frontpage-tau.vercel.app/app",
      featured: false,
      image: "/projects/front-page.jpg",
      year: 2026,
      category: "Web Application",
      highlights: [
        "Responsive RSS article reader",
        "RSS feed integration",
        "Article reading and management",
        "Reusable UI components",
        "TypeScript integration",
      ],
      features: [
        "Read RSS articles",
        "Manage and organize articles",
        "Responsive article interface",
      ],
      challenges: [
        "RSS feed integration",
        "TypeScript application architecture",
        "Efficient article data management",
      ],
    },

    {
      name: "Storefront",
      slug: "store-front",
      description: "We are changing the way people shop.",
      longDescription:
        "A furniture e-commerce application built with modern frontend technologies, featuring product browsing, responsive layouts, and a scalable component architecture.",
      techStack: ["HTML", "Tailwind CSS", "TypeScript"],
      githubUrl: "https://github.com/FrostBlazeX/f-nextjs-store-draft",
      liveUrl: "https://f-nextjs-store-draft.vercel.app/",
      featured: true,
      image: "/projects/store-front.jpg",
      year: 2026,
      category: "E-commerce",
      highlights: [
        "Responsive e-commerce storefront",
        "Product browsing and search",
        "Reusable UI components",
        "TypeScript integration",
        "Scalable product data structure",
      ],
      features: [
        "Browse furniture collections",
        "Product search functionality",
        "Responsive storefront design",
      ],
      challenges: [
        "TypeScript integration",
        "Scalable component architecture",
        "E-commerce data handling",
      ],
    },
    {
      name: "ComfyStore",
      slug: "comfy-store",
      description: "Shop for household furniture.",
      longDescription:
        "A furniture e-commerce application built with modern frontend technologies, featuring product browsing, responsive layouts, and a scalable component architecture.",
      techStack: ["HTML", "Tailwind CSS", "JavaScript"],
      githubUrl: "https://github.com/FrostBlazeX/Comfy-Store",
      liveUrl: "https://comfys.netlify.app/",
      featured: true,
      image: "/projects/comfy-store.jpg",
      year: 2026,
      category: "E-commerce",
      highlights: [
        "Responsive furniture storefront",
        "Product search and filtering",
        "Reusable component architecture",
        "Efficient product data handling",
        "Cross-device shopping experience",
      ],
      features: [
        "Browse furniture products",
        "Search and filter items",
        "Responsive shopping interface",
      ],
      challenges: [
        "Product data management",
        "Reusable component architecture",
        "Responsive e-commerce layouts",
      ],
    },

    {
      name: "Unsplash Images",
      slug: "unsplash-images",
      description: "Search images and get unsplash images result",
      longDescription:
        "A website that sources images from unsplash API and renders them when the user searches corresponding text. Unsplash is a website that provides a large collection of high-quality stock photos that are free to use. The Unsplash API is a service that allows developers to access and use Unsplash's collection of photos and related data in their own applications. It allows developers to search, download, and use the photos in a variety of ways, such as creating photo galleries or integrating them into social media applications.",
      techStack: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/FrostBlazeX/temp-vite-imagesf",
      liveUrl: "https://f-image-search.netlify.app/",
      featured: false,
      image: "/projects/unsplash-images.jpg",
      year: 2025,
      category: "API Project",
      highlights: [
        "High-quality image search functionality",
        "Infinite scrolling image experience",
        "REST API integration",
        "Optimized lazy loading and pagination",
        "Responsive image gallery design",
      ],
      features: [
        "Search high-quality images",
        "Infinite image loading",
        "Responsive image gallery",
      ],
      challenges: [
        "REST API integration",
        "Pagination and lazy loading",
        "Efficient state management",
      ],
    },
    {
      name: "Contentful CMS",
      slug: "contentful-cms",
      description: " Website with links to web projects(web page projects)",
      longDescription:
        "A headless CMS is a back-end only content management system that provides content creators with an intuitive interface for creating and managing content, while leaving the front-end presentation layer to be handled by a separate system or platform. This approach allows for greater flexibility and scalability, as the content can be easily distributed to multiple channels and devices, without being limited by the constraints of a particular front-end system",
      techStack: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/FrostBlazeX/f-contentful-app",
      liveUrl: "https://f-contentful-app.netlify.app/",
      featured: false,
      image: "/projects/Contentful-CMS.jpg",
      year: 2025,
      category: "CMS",
      highlights: [
        "Dynamic project listing experience",
        "Headless CMS integration",
        "CMS-powered project details",
        "Asynchronous content fetching",
        "Scalable content architecture",
      ],
      features: [
        "Browse project listings",
        "Fetch CMS content",
        "View project details",
      ],
      challenges: [
        "Headless CMS integration",
        "Dynamic content rendering",
        "Asynchronous API requests",
      ],
    },

    {
      name: "MixMaster",
      slug: "mix-master",
      description: "Website for searching drinks mixes",
      longDescription:
        "A web application that dynamically updates its content without requiring a full page reload. It achieves this by loading the initial HTML, CSS, and JavaScript resources and then dynamically fetching data and updating the DOM as users interact with the application.",
      techStack: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/FrostBlazeX/f-MixMaster",
      liveUrl: "https://f-mixmaster.netlify.app/",
      featured: false,
      image: "/projects/MixMaster.jpg",
      year: 2025,
      category: "API Project",
      highlights: [
        "Cocktail recipe search functionality",
        "REST API integration",
        "Dynamic drink detail pages",
        "Asynchronous data handling",
        "Interactive recipe browsing experience",
      ],
      features: [
        "Search drink recipes",
        "View cocktail details",
        "Dynamic content updates",
      ],
      challenges: [
        "REST API integration",
        "DOM manipulation",
        "Asynchronous data fetching",
      ],
    },
    {
      name: "Forkify",
      slug: "forkify-project",
      description: "Search over 1,000,000 recipes and ingredients.",
      longDescription:
        "Recipe application with custom recipe uploads. Search over 1,000,000 recipes and ingredients",
      techStack: ["HTML", "SCSS", "JavaScript"],
      githubUrl: "https://github.com/FrostBlazeX/forkify-frost",
      liveUrl: "https://forkify-frost.vercel.app/",
      featured: false,
      image: "/projects/forkify.jpg",
      year: 2025,
      category: "API Project",
      highlights: [
        "Recipe search functionality",
        "Recipe bookmarking system",
        "Custom recipe uploads",
        "API integration",
        "Responsive recipe interface",
      ],
      features: ["Search recipes", "Save bookmarks", "Upload custom recipes"],
      challenges: ["State management", "API integration", "Responsive layouts"],
    },
    {
      name: "F-Backroads App",
      slug: "backroads-app",
      description: "Backroads website for tours and travel services.",
      longDescription:
        "A website for travel that list travel services for tours for the interested user. ",
      techStack: ["HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/FrostBlazeX/f-backroads-app",
      liveUrl: "https://backroads-app.netlify.app/",
      featured: false,
      image: "/projects/BackRoads-App.jpg",
      year: 2025,
      category: "Travel",
      highlights: [
        "Travel destination browsing experience",
        "Tour package exploration",
        "Interactive navigation features",
        "REST API integration",
        "Responsive travel interface",
      ],
      features: [
        "Browse travel destinations",
        "Explore tour packages",
        "Interactive navigation",
      ],
      challenges: [
        "Responsive page layouts",
        "JavaScript interactivity",
        "REST API integration",
      ],
    },

    {
      name: "Paystack Clone",
      slug: "paystack-clone",
      description: "Paystack clone website project",
      longDescription:
        "A clone website created to test the author's HTML and CSS skills",
      techStack: ["HTML", "CSS"],
      githubUrl: "https://github.com/FrostBlazeX/Paystack",
      liveUrl: "https://paystackf.netlify.app/",
      featured: false,
      image: "/projects/Paystackf.jpg",
      year: 2025,
      category: "Clone",
      highlights: [
        "Responsive payment landing page",
        "Paystack-inspired UI recreation",
        "Mobile-friendly navigation",
        "Pixel-perfect interface styling",
        "Advanced CSS layout techniques",
      ],
      features: [
        "Responsive homepage layout",
        "Recreated Paystack interface",
        "Mobile-friendly navigation",
      ],
      challenges: [
        "Pixel-perfect UI replication",
        "Responsive layout techniques",
        "Complex CSS styling",
      ],
    },
    {
      name: "MFRFP",
      slug: "amazon-bestseller",
      description: "Three Amazon best sellers.",
      longDescription: "A webpage showcasing three Amazon best-selling books.",
      techStack: ["HTML", "CSS"],
      githubUrl: "",
      liveUrl: "https://mfrfp.netlify.app",
      featured: false,
      image: "/projects/mfrfp.jpg",
      year: 2024,
      category: "Landing Page",
      highlights: [
        "Responsive bookstore landing page",
        "Bestselling book showcase",
        "Clean product card design",
        "Semantic HTML implementation",
        "Consistent responsive styling",
      ],
      features: [
        "Showcase bestselling books",
        "Clean product card layout",
        "Responsive landing page",
      ],
      challenges: [
        "Semantic HTML structure",
        "Responsive CSS design",
        "Visual layout consistency",
      ],
    },
  ] satisfies Project[]
).sort((a, b) => {
  if (a.featured !== b.featured) {
    return Number(b.featured) - Number(a.featured);
  }

  return b.year - a.year;
});

export const featuredProjects = projects.filter((project) => project.featured);

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}
