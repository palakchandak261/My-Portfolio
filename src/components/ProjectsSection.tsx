import { ExternalLink, Github, ArrowRight, Star, Play } from "lucide-react";
import { Link } from "react-router-dom";

const ProjectImage = ({
  gradient, icon, title, src,
}: {
  gradient: string; icon: string; title: string; src?: string;
}) => {
  if (src) {
    return <img src={src} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />;
  }
  return (
    <div className={`w-full h-full bg-gradient-to-br ${gradient} flex flex-col items-center justify-center relative overflow-hidden`}>
      <div className="absolute top-0 left-0 right-0 h-7 bg-black/30 flex items-center px-3 gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/80" />
        <div className="flex-1 mx-3 h-3.5 bg-white/10 rounded-full" />
      </div>
      <div className="absolute top-10 left-4 right-4 space-y-2 opacity-30">
        <div className="h-2 bg-white/40 rounded w-3/4" />
        <div className="h-2 bg-white/30 rounded w-1/2" />
        <div className="h-2 bg-white/20 rounded w-2/3" />
      </div>
      <div className="text-5xl drop-shadow-2xl z-10 mt-4">{icon}</div>
      <div className="text-white/70 text-xs font-medium mt-2 z-10 tracking-wide">{title}</div>
      <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full" />
      <div className="absolute -top-4 -left-4 w-20 h-20 bg-white/5 rounded-full" />
    </div>
  );
};

const projects = [
  {
    id: "wealthmap",
    title: "WealthMap",
    subtitle: "Personal Finance & Risk Prediction System",
    year: "2026",
    category: "FinTech / Full-Stack",
    tech: ["React", "TypeScript", "Node.js", "Express", "MySQL", "Docker"],
    description: "A proactive finance platform for expense tracking, budgeting, spending forecasts, and financial risk analysis, with what-if simulations and personalized recommendations.",
    points: [
      "Tracks budgets, expenses, recurring obligations, and safe-to-spend limits",
      "Forecasts spending and analyzes financial risk with anomaly detection",
      "Supports what-if simulations, dependency graphs, and personalized recommendations",
    ],
    github: "https://github.com/palakchandak261/WealthMap",
    link: "https://wealthmappalak.vercel.app",
    imgSrc: "/projects/wealthmap.png",
    color: "from-amber-500 to-orange-500",
    icon: "💰",
    featured: true,
    rating: 5,
  },
  {
    id: "skillgraph-ai",
    title: "SkillGraph AI",
    subtitle: "Indian Career Intelligence Platform",
    year: "2026",
    category: "AI / Full-Stack",
    tech: ["React", "TypeScript", "FastAPI", "Python", "spaCy", "NetworkX", "SQLite"],
    description: "AI-powered career intelligence platform for Indian students — skill graph, gap analysis, demand forecasting, NLP skill extraction from resumes, and personalized learning roadmaps aligned to Indian job market data.",
    points: [
      "Interactive skill graph built with NetworkX — maps career paths, skill clusters, and lateral moves",
      "NLP skill extraction from resumes and job descriptions using a spaCy-based ML pipeline",
      "Demand forecasting, gap analysis, and AI-powered career recommendations",
    ],
    github: "https://github.com/palakchandak261/SkillGraph-AI",
    link: "https://skillgraph-palak.vercel.app",
    imgSrc: "/projects/skillgraph-ai.png",
    color: "from-yellow-400 to-amber-500",
    icon: "🧠",
    featured: true,
    rating: 5,
  },
  {
    id: "onionsure",
    title: "OnionSure",
    subtitle: "AI + IoT Onion Quality Assessment",
    year: "2026",
    category: "AI / IoT",
    tech: ["React", "TypeScript", "Node.js", "Python", "OpenCV", "ESP32"],
    description: "A Smart India Hackathon winning solution for transparent onion procurement, combining computer vision, gas sensing, and environmental data to assess quality and detect early spoilage before it becomes visible.",
    points: [
      "Combines YOLO-based vision detection with gas and environmental sensor data from ESP32 units",
      "Assesses visible defects and early-stage internal spoilage that manual grading misses",
      "Provides real-time dashboards and QR-verifiable quality certificates for every lot",
    ],
    github: "https://github.com/samarthdarak24-cpu/onion-spoilage",
    imgSrc: undefined as string | undefined,
    color: "from-yellow-400 to-amber-500",
    icon: "🧅",
    featured: true,
    rating: 5,
  },
  {
    id: "twinforge",
    title: "TwinForge",
    subtitle: "AI-Powered Digital Twin Code Optimization",
    year: "2026",
    category: "AI / Full-Stack",
    tech: ["React.js", "Flask", "Python", "PostgreSQL", "Docker", "Prometheus", "WebSocket"],
    description: "A zero-risk autonomous IT system that tests every fix on a shadow digital twin before touching production. AI anomaly detection, tournament-based fix selection, and confidence-score deployment gating.",
    points: [
      "Shadow digital twins of production systems for zero-risk autonomous testing",
      "Tournament-based selection where code variants compete to pick the most efficient fix",
      "Confidence-score gating deploys only validated fixes, with Prometheus metrics throughout",
    ],
    github: "https://github.com/sonali110806/TwinForge",
    imgSrc: "/projects/twinforge.png",
    color: "from-yellow-400 to-amber-500",
    icon: "🤖",
    featured: true,
    rating: 5,
  },
  {
    id: "pocket-court",
    title: "Pocket Court",
    subtitle: "AI Legal Awareness App for Indian Citizens",
    year: "2026",
    category: "Mobile / AI",
    tech: ["Flutter", "Node.js", "MongoDB", "Gemini AI", "JWT"],
    description: "A full-stack mobile app empowering Indian citizens with legal awareness — 101 Indian laws across 12 categories, an AI legal assistant powered by Gemini 2.0 Flash, and an emergency SOS system.",
    points: [
      "101 Indian laws across 12 categories — Traffic, Consumer Rights, Cyber Crime, Women Safety, Labour Rights and more",
      "AI Legal Assistant powered by Google Gemini 2.0 Flash with Hindi & English support",
      "Emergency SOS with tap-to-call helplines, offline bookmarks, and secure JWT auth with rate limiting",
    ],
    github: "https://github.com/palakchandak261/Pocket-Court-App",
    imgSrc: "/projects/pocket-court.png",
    color: "from-yellow-300 to-amber-400",
    icon: "⚖️",
    featured: false,
    rating: 5,
  },
  {
    id: "contradiction-ledger",
    title: "Semantic Contradiction Ledger",
    subtitle: "AI Contradiction Detection + Blockchain",
    year: "2026",
    category: "AI / NLP",
    tech: ["Python", "FastAPI", "DeBERTa", "MiniLM", "Docker", "SHA-256"],
    description: "Upload any PDF, DOCX, or TXT — contracts, research, reports, transcripts. The system catalogs every internal conflict: numeric mismatches, broken logic, conflicting claims, and timelines that don't add up.",
    points: [
      "NLI contradiction detection using CrossEncoder nli-deberta-v3-base transformer",
      "Semantic similarity via MiniLM embeddings with a word-level visual diff viewer",
      "Custom SHA-256 blockchain — every analysis permanently recorded as an immutable block",
    ],
    github: "https://github.com/palakchandak261/Contradiction-Ledger",
    link: "https://palakchandak25-contradiction-ledger.hf.space",
    imgSrc: "/projects/contradiction-ledger.png",
    color: "from-amber-400 to-yellow-600",
    icon: "🔗",
    featured: false,
    rating: 5,
  },
  {
    id: "foodie-hub",
    title: "Foodie Hub",
    subtitle: "Full-Stack Food Ordering System",
    year: "2025",
    category: "Full-Stack Web",
    tech: ["Node.js", "Express.js", "MySQL", "EJS", "Bootstrap 5", "Leaflet.js"],
    description: "A complete food ordering platform with restaurant browsing, live order tracking on a real map, animated scratch-card coupons, a reward points system, and multiple payment options including UPI and QR.",
    points: [
      "Real-time order tracking with Leaflet.js — rider animating toward you on a live map",
      "Animated golden scratch cards with 7-day expiry and reward points (1000 pts = ₹50 OFF)",
      "Admin panel, session auth, and COD / UPI / QR payments with live coupon validation",
    ],
    github: "https://github.com/palakchandak261/Foodie-Hub1",
    link: "https://foodiehub-ib7u.onrender.com",
    imgSrc: "/projects/foodie-hub.png",
    color: "from-yellow-400 to-amber-600",
    icon: "🍕",
    featured: false,
    rating: 4,
  },
  {
    id: "tree-visualizer",
    title: "Advanced Tree Visualizer",
    subtitle: "Voice-Narrated DSA Visualizer with C++ Backend",
    year: "2026",
    category: "DSA / Visualization",
    tech: ["C++", "Node.js", "SVG", "Chart.js", "Web Speech API"],
    description: "An interactive, voice-narrated visualizer for BST, AVL, Red-Black, B-Tree, and B+ Tree — with all core logic implemented in C++, bridged to a Node.js backend via a custom JSON pipe architecture.",
    points: [
      "All tree logic in C++ bridged to Node.js via child_process stdin/stdout JSON pipe",
      "Voice narration using Web Speech API — narrates every rotation, recoloring, split/merge",
      "Side-by-side structure comparison, quiz mode, shareable URLs, and SVG export",
    ],
    github: "https://github.com/palakchandak261/Advanced-Tree-Rotation-Visualizer",
    link: "https://advanced-tree-rotation-visualizer-s.vercel.app",
    imgSrc: "/projects/tree-visualizer.png",
    color: "from-yellow-200 to-amber-400",
    icon: "🌳",
    featured: false,
    rating: 4,
  },
  {
    id: "os-simulator",
    title: "MULTI/PROG OS Simulator",
    subtitle: "Multiprogramming OS Visual Simulator",
    year: "2026",
    category: "Systems / Academic",
    tech: ["React 18", "TypeScript", "Tailwind CSS", "Vite"],
    description: "A browser-based OS simulator implementing a classical multiprogramming system — Paging, Interrupt Handling (SI/PI/TI), and FCFS CPU Scheduling across three phases with fully visual dashboards.",
    points: [
      "3 phases: basic execution → paging + interrupts → multiprogramming with FCFS scheduling",
      "Visual Gantt CPU timeline, physical memory frame view, and virtual→physical page table",
      "Job Control Language input with live execution logs and interrupt events",
    ],
    github: "https://github.com/palakchandak261/os-control-panel",
    imgSrc: "/projects/os-simulator.png",
    color: "from-yellow-300 to-amber-500",
    icon: "🖥️",
    featured: false,
    rating: 4,
  },
  {
    id: "smart-fridge",
    title: "Smart Kitchen System",
    subtitle: "Browser-Based Inventory & Expiry Tracker",
    year: "2025",
    category: "Frontend / MVC",
    tech: ["HTML5", "CSS3", "JavaScript ES6+", "MVC", "LocalStorage"],
    description: "A browser-based smart kitchen assistant built in vanilla JavaScript with strict MVC separation — a 3D animated fridge, accelerated expiry simulation, recipe rescue for expiring items, and a nutrition dashboard.",
    points: [
      "3D fridge door animation with live inventory shelves rendered inside",
      "Accelerated expiry simulation (1 day = 10s) with popup alerts and recipe suggestions for items expiring soon",
      "Auto-generated shopping lists with CSV export, waste-rate stats, and nutrition balance across 7 food groups",
    ],
    github: "https://github.com/palakchandak261/Smart-Fridge-System",
    imgSrc: "/projects/smart-fridge.png",
    color: "from-amber-300 to-yellow-500",
    icon: "🥬",
    featured: false,
    rating: 4,
  },
  {
    id: "red-light-override",
    title: "Smart Traffic Signal Optimizer",
    subtitle: "IoT Signal Control + React Dashboard",
    year: "2025",
    category: "Web App",
    tech: ["React.js", "Tailwind CSS", "Vite", "ESP32", "IR Sensors", "RFID"],
    description: "An IoT-driven traffic management system pairing an ESP32 roadside controller — IR density sensors, RFID emergency tagging, 7-segment timers — with a React dashboard for adaptive timing, emergency preemption, and violation monitoring.",
    points: [
      "Adaptive signal timing computed from live IR sensor traffic density per approach",
      "RFID-triggered emergency-vehicle priority that overrides normal signal cycles",
      "React dashboard with visual traffic simulation, manual override controls, and violation alerts",
    ],
    github: "https://github.com/palakchandak261/red-light-override",
    imgSrc: "/projects/red-light.png",
    color: "from-yellow-400 to-amber-700",
    icon: "🚦",
    featured: false,
    rating: 4,
  },
  {
    id: "medisure",
    title: "MediSure",
    subtitle: "AI-Powered Healthcare & Insurance Assistant",
    year: "2026",
    category: "AI / Healthcare",
    tech: ["React.js", "Node.js", "MongoDB", "AI/ML", "NLP"],
    description: "An AI-powered healthcare companion that decodes insurance policies, walks users through claims, and answers plain-language coverage questions — making insurance jargon and claim timelines understandable for ordinary users.",
    points: [
      "AI-driven policy analysis that summarizes coverage, exclusions, and claim eligibility",
      "Natural-language Q&A for complex insurance and health queries",
      "Document parsing for policy PDFs with personalized health guidance from user profile data",
    ],
    imgSrc: "/projects/medisure.png",
    color: "from-yellow-200 to-amber-500",
    icon: "🏥",
    featured: false,
    rating: 4,
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex gap-0.5">
    {[1, 2, 3, 4, 5].map((s) => (
      <Star key={s} size={11} className={s <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"} />
    ))}
  </div>
);

const ProjectsSection = () => (
  <section id="projects" className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-primary/4 rounded-full blur-[140px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      {/* Heading */}
      <div className="mb-12">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/8 border border-primary/20 px-3 py-1.5 rounded-full mb-4">PORTFOLIO</p>
        <div className="flex items-end gap-4 mb-4">
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="h-1 flex-1 max-w-xs bg-gradient-primary rounded-full mb-3 hidden sm:block" />
        </div>
        <p className="text-muted-foreground max-w-xl">
          From AI systems and mobile apps to full-stack platforms — projects that solve real problems.
        </p>
      </div>

      {/* Single continuous grid — every project gets the same detailed card */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-14">
        {projects.map((project) => (
          <article
            key={project.id}
            className="group relative glass border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2.5 hover:border-primary/30 card-shadow flex flex-col"
          >
            {/* Image */}
            <div className="relative h-44 overflow-hidden">
              <ProjectImage gradient={project.color} icon={project.icon} title={project.title} src={project.imgSrc} />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 glass border border-white/20 text-white text-xs font-medium px-4 py-2 rounded-full hover:bg-white/20 transition-colors">
                    <Github size={13} /> Code
                  </a>
                )}
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-primary text-black text-xs font-medium px-4 py-2 rounded-full hover:bg-primary/90 transition-colors">
                    <Play size={11} className="fill-white" /> Live Demo
                  </a>
                )}
              </div>

              {/* Badges */}
              {project.featured && (
                <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-gradient-primary text-black text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg tracking-wide uppercase">
                  <Star size={10} className="fill-white" /> Featured
                </div>
              )}
              <div className="absolute top-3 right-3 z-10 glass border border-white/10 px-2 py-1 rounded-full">
                <StarRating rating={project.rating} />
              </div>
            </div>

            {/* Content — full-width text column, richer details */}
            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-2 flex-wrap">
                <span className="text-[10px] font-bold tracking-wider uppercase text-primary bg-primary/12 border border-primary/20 px-2.5 py-0.5 rounded-full">
                  {project.category}
                </span>
                <span className="text-xs text-muted-foreground">{project.year}</span>
              </div>

              <h3 className="font-display text-lg font-bold leading-snug group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-xs font-medium text-primary/80 mb-2">{project.subtitle}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                {project.description}
              </p>

              <ul className="space-y-1.5 mb-4">
                {project.points.map((point, i) => (
                  <li key={i} className="text-xs text-muted-foreground flex gap-2">
                    <span className="text-primary mt-0.5 flex-shrink-0 text-[10px]">▸</span>
                    <span className="leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="text-xs bg-secondary text-primary font-medium px-2 py-0.5 rounded-md">{t}</span>
                  ))}
                </div>

                {/* Persistent link row — usable on touch devices too */}
                <div className="flex items-center gap-2">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 glass border border-border rounded-lg px-3 py-2 text-xs font-semibold text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
                      <Github size={13} /> Source
                    </a>
                  )}
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 bg-gradient-primary rounded-lg px-3 py-2 text-xs font-semibold text-black shadow-md hover:shadow-primary/30 transition-all">
                      <ExternalLink size={12} /> Live Demo
                    </a>
                  ) : (
                    <span className="flex-1 inline-flex items-center justify-center gap-1.5 glass border border-border/60 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground/60 cursor-default">
                      <Github size={12} /> Private / Repo link
                    </span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* View All CTA */}
      <div className="text-center">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2.5 btn-shimmer text-black px-9 py-4 rounded-xl font-semibold shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 transition-transform duration-200"
        >
          Explore Project Archive <ArrowRight size={18} />
        </Link>
        <p className="text-xs text-muted-foreground mt-3 opacity-70">
          Browse every project with category filters and full technical breakdowns
        </p>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
