import { MapPin, GraduationCap, Code2, Trophy, Rocket, Sparkles, Users } from "lucide-react";

const stats = [
  { value: "8.95", label: "CGPA",        sub: "VIT Pune",          color: "from-yellow-400 to-amber-500", glow: "hover:shadow-yellow-400/20" },
  { value: "12+",  label: "Projects",    sub: "Built & Deployed",  color: "from-amber-300 to-yellow-500",     glow: "hover:shadow-yellow-400/20"   },
  { value: "820+", label: "DSA Solved",  sub: "LeetCode & more",   color: "from-zinc-500 to-zinc-700",     glow: "hover:shadow-yellow-400/20"   },
  { value: "5+",   label: "Hackathons",  sub: "National level",    color: "from-amber-500 to-orange-500",  glow: "hover:shadow-yellow-400/20"  },
];

const highlights = [
  { icon: GraduationCap, label: "B.Tech Computer Engineering", sub: "VIT Pune · 2024–Present",      color: "from-yellow-400 to-amber-500" },
  { icon: Code2,         label: "Full Stack Developer",        sub: "MERN · Flutter · Python",       color: "from-amber-300 to-yellow-500"     },
  { icon: Trophy,        label: "Tesseract'26 Runner-Up",      sub: "Inter-college Hackathon",        color: "from-amber-500 to-orange-500"  },
  { icon: Trophy,        label: "ISIH 2026 Winner",             sub: "Hackathon Achievement",         color: "from-amber-500 to-orange-500" },
  { icon: Rocket,        label: "AI / ML Enthusiast",          sub: "NLP · Digital Twins · LLMs",    color: "from-zinc-500 to-zinc-700"     },
];

const positions = [
  { role: "Aesthetic Coordinator", org: "Social Welfare Development Committee, VIT Pune" },
  { role: "Aesthetic Volunteer",   org: "EPEC (Event Planning & Execution Committee), VIT Pune" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 hex-grid opacity-30 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Section label + heading */}
        <div className="mb-12">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/8 border border-primary/20 px-3 py-1.5 rounded-full mb-4">WHO I AM</p>
          <div className="flex items-end gap-4 mb-4">
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="h-1 flex-1 max-w-xs bg-gradient-primary rounded-full mb-3 hidden sm:block" />
          </div>
          <p className="text-muted-foreground max-w-xl">Developer, problem solver, and hackathon enthusiast</p>
        </div>

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-10 items-start">

          {/* LEFT — Photo + stat cards */}
          <div className="flex-shrink-0 flex flex-col gap-5 w-full lg:w-auto">
            <div className="relative mx-auto lg:mx-0">
              <div className="w-64 h-[300px] md:w-72 md:h-[340px] rounded-2xl p-[2px] bg-gradient-primary shadow-lg animate-pulse-glow">
                <div className="w-full h-full rounded-2xl overflow-hidden">
                  <img
                    src="/professional.png"
                    alt="Palak Chandak"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 glass border border-primary/30 px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-lg animate-float">
                Open to Work ✨
              </div>
              <div
                className="absolute -top-3 -left-3 glass border border-accent/30 px-3 py-1.5 rounded-full text-xs font-bold text-accent shadow-lg animate-float"
                style={{ animationDelay: "1.5s" }}
              >
                <MapPin size={10} className="inline mr-1" />Pune, India
              </div>
            </div>

            {/* Stat cards 2×2 */}
            <div className="grid grid-cols-2 gap-3 w-64 md:w-72 mx-auto lg:mx-0">
              {stats.map((s) => (
                <div
                  key={s.label}
                  className={`group glass border border-border rounded-xl p-3 text-center hover:-translate-y-1 transition-all duration-300 hover:shadow-lg ${s.glow}`}
                >
                  <div className={`font-display text-xl font-bold bg-gradient-to-r ${s.color} bg-clip-text text-transparent`}>
                    {s.value}
                  </div>
                  <div className="text-xs font-semibold text-foreground/90 mt-0.5">{s.label}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{s.sub}</div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Bio + highlights */}
          <div className="flex-1 space-y-6">
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-[15px]">
                Hi! I'm a passionate full-stack developer and Computer Engineering student at{" "}
                <span className="text-foreground font-semibold">Vishwakarma Institute of Technology, Pune</span>{" "}
                with a CGPA of{" "}<span className="text-gradient font-bold">8.95</span>. My journey in tech started
                during my college years, where I discovered my love for creating innovative solutions
                through code.
              </p>
              <p className="text-muted-foreground leading-relaxed text-[15px]">
                I specialize in{" "}
                <span className="text-foreground font-medium">React, Node.js, Flutter, and Python</span>,
                with a keen interest in AI/ML systems. I've built projects ranging from an AI-powered
                legal awareness app to a voice-narrated data structure visualizer with a C++ backend —
                each solving a real problem for real users.
              </p>
              <p className="text-muted-foreground leading-relaxed text-[15px]">
                I've solved{" "}<span className="text-foreground font-semibold">820+ DSA problems</span>, competed in
                national hackathons including ISRO's Bharatiya Antariksh Hackathon and Codex'48, won{" "}
                <span className="text-foreground font-semibold">ISIH 2026</span>, placed runner-up
                at Tesseract'26, and am exploring{" "}
                <span className="text-foreground font-semibold">IEEE research</span> while learning DevOps and Data
                Science. I'm currently looking for new AI research opportunities and chances to build things that matter.
              </p>
            </div>

            {/* Highlight cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {highlights.map((h) => (
                <div
                  key={h.label}
                  className="group glass border border-border rounded-xl p-4 flex items-center gap-3 hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 card-shadow"
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${h.color} flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform duration-300`}>
                    <h.icon size={18} className="text-black" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground leading-tight truncate">{h.label}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 truncate">{h.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="mailto:chandakpalak78@gmail.com"
                className="btn-shimmer text-black px-6 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 shadow-lg hover:-translate-y-0.5 transition-transform duration-200"
              >
                <Sparkles size={14} /> Get in Touch
              </a>
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="glass border border-border px-6 py-2.5 rounded-xl text-sm font-semibold hover:border-primary/50 transition-all duration-200 hover:-translate-y-0.5"
              >
                View Projects →
              </a>
            </div>

            {/* Positions of Responsibility */}
            <div className="pt-2">
              <div className="flex items-center gap-2 mb-3">
                <Users size={14} className="text-primary" />
                <p className="text-xs font-semibold tracking-widest uppercase text-primary">
                  Positions of Responsibility
                </p>
              </div>
              <div className="space-y-2">
                {positions.map((p) => (
                  <div
                    key={p.role}
                    className="glass border border-border rounded-xl px-4 py-3 flex items-start gap-3 hover:border-primary/20 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-foreground leading-tight">{p.role}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{p.org}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;



