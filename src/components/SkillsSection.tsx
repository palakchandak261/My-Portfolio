import { Code2, Layout, Server, Database, GitBranch, Wrench, Sparkles } from "lucide-react";

const skillCategories = [
  {
    icon: Code2,
    title: "Programming Languages",
    gradient: "from-yellow-400 to-amber-500",
    glow: "hover:shadow-yellow-400/20",
    border: "hover:border-yellow-400/40",
    pillBg: "bg-yellow-400/10 border-yellow-400/25 text-yellow-200/90 hover:bg-yellow-400/20 hover:border-yellow-300/50",
    skills: ["C++", "Python", "JavaScript", "Dart", "C"],
  },
  {
    icon: Layout,
    title: "Front-End Development",
    gradient: "from-amber-300 to-yellow-500",
    glow: "hover:shadow-yellow-400/20",
    border: "hover:border-yellow-400/40",
    pillBg: "bg-yellow-400/10 border-yellow-400/25 text-yellow-200/90 hover:bg-yellow-400/20 hover:border-yellow-300/50",
    skills: ["React.js", "Flutter", "HTML / CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    icon: Server,
    title: "Back-End Development",
    gradient: "from-zinc-500 to-zinc-700",
    glow: "hover:shadow-yellow-400/20",
    border: "hover:border-yellow-400/40",
    pillBg: "bg-yellow-400/10 border-yellow-400/25 text-yellow-200/90 hover:bg-yellow-400/20 hover:border-yellow-300/50",
    skills: ["Node.js", "Express.js", "FastAPI", "Flask", "REST APIs"],
  },
  {
    icon: Database,
    title: "Databases & Storage",
    gradient: "from-amber-500 to-orange-500",
    glow: "hover:shadow-yellow-400/20",
    border: "hover:border-yellow-400/40",
    pillBg: "bg-yellow-400/10 border-yellow-400/25 text-yellow-200/90 hover:bg-yellow-400/20 hover:border-yellow-300/50",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "LocalStorage API"],
  },
  {
    icon: GitBranch,
    title: "Version Control & DevOps",
    gradient: "from-amber-500 to-orange-500",
    glow: "hover:shadow-yellow-400/20",
    border: "hover:border-yellow-400/40",
    pillBg: "bg-yellow-400/10 border-yellow-400/25 text-yellow-200/90 hover:bg-yellow-400/20 hover:border-yellow-300/50",
    skills: ["Git", "GitHub","GitLab","Docker", "Prometheus", "WebSocket"],
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    gradient: "from-yellow-500 to-amber-600",
    glow: "hover:shadow-yellow-400/20",
    border: "hover:border-yellow-400/40",
    pillBg: "bg-yellow-400/10 border-yellow-400/25 text-yellow-200/90 hover:bg-yellow-400/20 hover:border-yellow-300/50",
    skills: ["VS Code", "Postman", "HuggingFace", "Gemini AI", "Arduino"],
  },
];

const alsoFamiliarWith = [
  { name: "EJS",            color: "from-amber-400 to-yellow-500"  },
  { name: "JWT",            color: "from-amber-300 to-yellow-400" },
  { name: "bcrypt",         color: "from-yellow-400 to-amber-600"      },
  { name: "Leaflet.js",     color: "from-yellow-200 to-amber-400"  },
  { name: "Chart.js",       color: "from-yellow-200 to-amber-300"  },
  { name: "Web Speech API", color: "from-yellow-300 to-amber-400" },
  { name: "SVG",            color: "from-yellow-200 to-amber-400"      },
  { name: "MVC",            color: "from-yellow-300 to-amber-500" },
  { name: "SHA-256",        color: "from-zinc-400 to-zinc-600"    },
  { name: "OpenCV",         color: "from-yellow-300 to-amber-400"    },
];

const currentlyLearning = [
  { name: "DevOps", color: "from-amber-500 to-orange-500" },
  { name: "Data Science", color: "from-yellow-300 to-amber-400" },
  { name: "System Design", color: "from-yellow-300 to-amber-400" },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 dot-grid opacity-20 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Section label + heading */}
        <div className="mb-12">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/8 border border-primary/20 px-3 py-1.5 rounded-full mb-4">EXPERTISE</p>
          <div className="flex items-end gap-4 mb-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              Technical <span className="text-gradient">Skills</span>
            </h2>
            <div className="h-1 flex-1 max-w-xs bg-gradient-primary rounded-full mb-3 hidden sm:block" />
          </div>
          <p className="text-muted-foreground text-sm max-w-xl">
            A comprehensive overview of my technical expertise and tools I work with
          </p>
        </div>

        {/* 3-column category cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
          {skillCategories.map((cat) => (
            <div
              key={cat.title}
              className={`group glass border border-border rounded-2xl p-5 transition-all duration-300 hover:-translate-y-2.5 hover:shadow-2xl card-shadow ${cat.glow} ${cat.border} relative overflow-hidden`}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.gradient} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <cat.icon size={18} className="text-black" />
                </div>
                <h3 className={`font-display font-bold text-sm bg-gradient-to-r ${cat.gradient} bg-clip-text text-transparent leading-tight`}>
                  {cat.title}
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {cat.skills.map((skill) => (
                  <div
                    key={skill}
                    className={`border rounded-lg px-2.5 py-1.5 flex items-center gap-1.5 transition-all duration-150 cursor-default ${cat.pillBg}`}
                  >
                    <span className="w-1 h-1 rounded-full bg-current opacity-60 flex-shrink-0" />
                    <span className="text-xs font-medium truncate">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="glass border border-primary/20 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
              <Sparkles size={18} className="text-black" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-foreground">Currently Learning</h3>
              <p className="text-xs text-muted-foreground">Growing my knowledge in these areas</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {currentlyLearning.map((item) => (
              <span
                key={item.name}
                className={`rounded-full bg-gradient-to-r ${item.color} px-4 py-1.5 text-xs font-bold text-black shadow-lg tracking-wide`}
              >
                {item.name}
              </span>
            ))}
          </div>
        </div>

        {/* Also familiar with */}
        <div className="glass border border-border rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center shadow-lg">
              <Code2 size={18} className="text-black" />
            </div>
            <div>
              <h3 className="font-display font-bold text-sm text-foreground">Also Familiar With</h3>
              <p className="text-xs text-muted-foreground">Additional tools &amp; libraries</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {alsoFamiliarWith.map((item) => (
              <div
                key={item.name}
                className="group relative overflow-hidden glass border border-border/70 rounded-full px-3.5 py-1.5 cursor-default transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-lg"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-200 rounded-full`} />
                <span className="relative text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-200">
                  {item.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

