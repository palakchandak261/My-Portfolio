import { GraduationCap, Award, Flag, MapPin } from "lucide-react";

const journey = [
  {
    icon: Award,
    degree: "X (SSC) — District Topper",
    institution: "PNL Kanya School, Jalgaon",
    period: "2021 – 2022",
    score: "97% · 3rd District Rank",
    location: "Jalgaon, Maharashtra",
    note: "Journey begins — first milestone, finishing 3rd in the district among thousands of students.",
    color: "from-emerald-500 to-teal-600",
    glow: "hover:shadow-emerald-500/20",
    current: false,
  },
  {
    icon: Award,
    degree: "XII (Science — PCM)",
    institution: "MJ College, Jalgaon",
    period: "2022 – 2024",
    score: "83.33%",
    location: "Jalgaon, Maharashtra",
    note: "Built the core science foundation in Physics, Chemistry and Mathematics.",
    color: "from-pink-500 to-rose-600",
    glow: "hover:shadow-pink-500/20",
    current: false,
  },
  {
    icon: Flag,
    degree: "JEE Mains",
    institution: "National Engineering Entrance Exam",
    period: "2024",
    score: "92.75 Percentile",
    location: "India",
    note: "First national-level checkpoint on the road.",
    color: "from-amber-500 to-orange-500",
    glow: "hover:shadow-amber-500/20",
    current: false,
  },
  {
    icon: Flag,
    degree: "MHT CET",
    institution: "Maharashtra State Entrance Exam",
    period: "2024",
    score: "98.6 Percentile",
    location: "Maharashtra",
    note: "The turn that led to engineering — high enough percentile to choose Computer Engineering.",
    color: "from-cyan-500 to-blue-600",
    glow: "hover:shadow-cyan-500/20",
    current: false,
  },
  {
    icon: GraduationCap,
    degree: "B.Tech Computer Engineering",
    institution: "Vishwakarma Institute of Technology, Pune",
    period: "2024 – Present",
    score: "CGPA: 8.95",
    location: "Pune, Maharashtra",
    note: "Current station — building AI systems, full-stack platforms and mobile apps along the way.",
    color: "from-indigo-500 to-purple-600",
    glow: "hover:shadow-indigo-500/25",
    current: true,
  },
];

const EducationSection = () => (
  <section id="education" className="py-24 relative overflow-hidden">
    <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

    <div className="container mx-auto px-4 relative z-10">
      {/* Heading */}
      <div className="mb-14 text-center">
        <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/8 border border-primary/20 px-3 py-1.5 rounded-full mb-4">BACKGROUND</p>
        <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-3">
          My <span className="text-gradient">Education</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          The journey so far — every milestone on the road from Jalgaon classrooms to engineering at VIT Pune
        </p>
      </div>

      {/* ── The road ── */}
      <div className="relative max-w-4xl mx-auto">
        {/* Asphalt surface */}
        <div className="road absolute left-6 md:left-1/2 top-2 bottom-16 w-4 md:-translate-x-1/2 rounded-full">
          <div className="road-center-line" />
        </div>

        {/* Glowing traveler driving down the road */}
        <div className="road-traveler" aria-hidden="true" />

        {/* Milestone stations */}
        <div className="space-y-10 md:space-y-14">
          {journey.map((stop, i) => {
            const rightSide = i % 2 === 1;
            return (
              <div
                key={stop.degree}
                className="relative pl-16 md:pl-0 md:grid md:grid-cols-[1fr_7rem_1fr] md:items-center"
              >
                {/* Station node on the road */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 md:row-start-1 md:col-start-2 md:flex md:justify-center">
                  <div className="relative">
                    {stop.current && <div className="station-ring absolute inset-0 rounded-2xl" aria-hidden="true" />}
                    <div className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${stop.color} flex items-center justify-center shadow-lg z-10`}>
                      <stop.icon size={19} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Milestone card — alternating side on desktop, below node on mobile */}
                <div className={`${rightSide ? "md:col-start-3 md:row-start-1" : "md:col-start-1 md:row-start-1"}`}>
                  <div className={`group glass border border-border rounded-2xl p-5 relative overflow-hidden card-shadow ${stop.glow} hover:-translate-y-1.5 hover:border-primary/30 transition-all duration-300 ${
                    stop.current ? "border-primary/40" : ""
                  }`}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                    {/* Period signpost */}
                    <div className="flex items-center gap-2 mb-2 relative z-10 flex-wrap">
                      <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full text-white bg-gradient-to-r ${stop.color} shadow-md`}>
                        {stop.period}
                      </span>
                      {stop.current && (
                        <span className="text-[10px] font-bold tracking-widest uppercase text-green-400 border border-green-400/30 bg-green-400/10 px-2 py-1 rounded-full flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> You are here
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-bold text-base leading-snug group-hover:text-primary transition-colors relative z-10">
                      {stop.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-0.5 relative z-10">{stop.institution}</p>
                    <p className="text-xs text-muted-foreground/70 mt-0.5 flex items-center gap-1 relative z-10">
                      <MapPin size={10} /> {stop.location}
                    </p>
                    <p className="text-xs text-muted-foreground mt-3 leading-relaxed relative z-10">{stop.note}</p>

                    <div className="mt-3 relative z-10">
                      <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r ${stop.color} text-white shadow-lg tracking-wide`}>
                        {stop.score}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Destination signpost at the end of the road */}
        <div className="relative mt-12 pl-16 md:pl-0 flex justify-start md:justify-center">
          <div className="absolute left-6 md:left-1/2 -translate-x-1/2 -top-8 text-2xl select-none" aria-hidden="true">🚗</div>
          <div className="glass-strong border border-primary/30 rounded-2xl px-6 py-4 text-center card-shadow">
            <p className="text-[10px] font-bold tracking-widest uppercase text-primary mb-1">Next milestone</p>
            <p className="font-display font-bold text-sm text-foreground">SDE Internship · 2026 🚀</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default EducationSection;
