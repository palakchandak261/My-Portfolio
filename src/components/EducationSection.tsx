import { useEffect, useMemo, useRef, useState } from "react";
import { GraduationCap, Award, Flag, MapPin } from "lucide-react";

const journey = [
  {
    icon: Award,
    degree: "X (SSC) — District Topper",
    institution: "PNL Kanya School, Jalgaon",
    period: "2021 – 2022",
    score: "97% · 3rd District Rank",
    location: "Jalgaon, Maharashtra",
    note: "Journey begins — first milestone, finishing 3rd in the district.",
    color: "from-amber-500 to-orange-500",
    glow: "hover:shadow-yellow-400/20",
    current: false,
  },
  {
    icon: Award,
    degree: "XII (Science — PCM)",
    institution: "MJ College, Jalgaon",
    period: "2022 – 2024",
    score: "83.33%",
    location: "Jalgaon, Maharashtra",
    note: "Core science foundation in Physics, Chemistry and Mathematics.",
    color: "from-amber-300 to-yellow-500",
    glow: "hover:shadow-yellow-400/20",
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
    glow: "hover:shadow-yellow-400/20",
    current: false,
  },
  {
    icon: Flag,
    degree: "MHT CET",
    institution: "Maharashtra State Entrance Exam",
    period: "2024",
    score: "98.6 Percentile",
    location: "Maharashtra",
    note: "The turn that led to Computer Engineering at VIT Pune.",
    color: "from-zinc-500 to-zinc-700",
    glow: "hover:shadow-yellow-400/20",
    current: false,
  },
  {
    icon: GraduationCap,
    degree: "B.Tech Computer Engineering",
    institution: "Vishwakarma Institute of Technology, Pune",
    period: "2024 – Present",
    score: "CGPA: 8.95",
    location: "Pune, Maharashtra",
    note: "Current station — building AI systems, full-stack platforms and mobile apps.",
    color: "from-yellow-400 to-amber-500",
    glow: "hover:shadow-yellow-400/20",
    current: true,
  },
];

const EducationSection = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const destRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [road, setRoad] = useState<{ w: number; h: number; d: string } | null>(null);

  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  // Trace the winding road through every milestone station and the destination signpost
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const build = () => {
      const wr = wrap.getBoundingClientRect();
      const pts = nodeRefs.current
        .filter((n): n is HTMLDivElement => Boolean(n))
        .map((n) => {
          const r = n.getBoundingClientRect();
          return { x: r.left + r.width / 2 - wr.left, y: r.top + r.height / 2 - wr.top };
        });
      if (!pts.length) return;

      const dest = destRef.current
        ? (() => {
            const r = destRef.current!.getBoundingClientRect();
            return { x: r.left + r.width / 2 - wr.left, y: r.top + r.height / 2 - wr.top };
          })()
        : pts[pts.length - 1];

      const all = [...pts, dest];
      const bulge = Math.min(90, wr.width * 0.16);

      let d = `M ${all[0].x} 0 L ${all[0].x} ${all[0].y}`;
      for (let i = 0; i < all.length - 1; i++) {
        const p = all[i];
        const q = all[i + 1];
        const dir = i % 2 === 0 ? 1 : -1;
        const seg = q.y - p.y;
        d += ` C ${p.x + bulge * dir} ${p.y + seg * 0.45}, ${q.x + bulge * dir} ${q.y - seg * 0.45}, ${q.x} ${q.y}`;
      }
      d += ` L ${all[all.length - 1].x} ${wr.height - 4}`;

      setRoad({ w: wr.width, h: wr.height, d });
    };

    build();
    const ro = new ResizeObserver(build);
    ro.observe(wrap);
    nodeRefs.current.forEach((n) => n && ro.observe(n));
    const t = setTimeout(build, 400); // re-measure after fonts settle
    return () => {
      ro.disconnect();
      clearTimeout(t);
    };
  }, []);

  return (
    <section id="education" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-15 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <div className="mb-12 text-center">
          <p className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/8 border border-primary/20 px-3 py-1.5 rounded-full mb-4">BACKGROUND</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-3">
            My <span className="text-gradient">Education</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            The winding road from Jalgaon classrooms to engineering at VIT Pune
          </p>
        </div>

        {/* ── The curved road ── */}
        <div ref={wrapRef} className="relative max-w-4xl mx-auto">
          {road && (
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
              viewBox={`0 0 ${road.w} ${road.h}`}
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(222 20% 15%)" />
                  <stop offset="100%" stopColor="hsl(222 20% 10%)" />
                </linearGradient>
                <radialGradient id="travelerGlow">
                  <stop offset="0%" stopColor="hsl(52 100% 72%)" />
                  <stop offset="100%" stopColor="hsl(45 93% 55%)" />
                </radialGradient>
              </defs>

              {/* Road edge + asphalt + animated dashed center line */}
              <path d={road.d} fill="none" stroke="hsl(240 4% 24%)" strokeWidth={21} strokeLinecap="round" />
              <path d={road.d} fill="none" stroke="url(#asphalt)" strokeWidth={17} strokeLinecap="round" />
              <path
                className="road-dash"
                d={road.d}
                fill="none"
                stroke="hsl(48 98% 78% / 0.55)"
                strokeWidth={2.5}
                strokeDasharray="12 16"
                strokeLinecap="round"
              />

              {/* Traveler gliding along the curve */}
              {!reducedMotion && (
                <circle r={6} fill="url(#travelerGlow)" style={{ filter: "drop-shadow(0 0 8px hsl(45 93% 55% / 0.8))" }}>
                  <animateMotion key={road.d} dur="9s" repeatCount="indefinite" path={road.d} />
                </circle>
              )}
            </svg>
          )}

          {/* Milestone stations */}
          <div className="relative space-y-6 md:space-y-8">
            {journey.map((stop, i) => {
              const rightSide = i % 2 === 1;
              return (
                <div
                  key={stop.degree}
                  className="relative pl-16 md:pl-0 md:grid md:grid-cols-[1fr_7rem_1fr] md:items-center"
                >
                  {/* Station node on the road */}
                  <div
                    ref={(el) => {
                      nodeRefs.current[i] = el;
                    }}
                    className="absolute left-6 md:left-1/2 -translate-x-1/2 md:row-start-1 md:col-start-2 md:flex md:justify-center"
                  >
                    <div className="relative">
                      {stop.current && <div className="station-ring absolute inset-0 rounded-2xl" aria-hidden="true" />}
                      <div className={`relative w-11 h-11 rounded-xl bg-gradient-to-br ${stop.color} flex items-center justify-center shadow-lg z-10`}>
                        <stop.icon size={19} className="text-black" />
                      </div>
                    </div>
                  </div>

                  {/* Milestone card */}
                  <div className={`${rightSide ? "md:col-start-3 md:row-start-1 md:justify-self-start" : "md:col-start-1 md:row-start-1 md:justify-self-end"} md:max-w-[92%]`}>
                    <div className={`group glass border rounded-2xl p-4 relative overflow-hidden card-shadow ${stop.glow} hover:-translate-y-1 hover:border-primary/30 transition-all duration-300 ${
                      stop.current ? "border-primary/40" : "border-border"
                    }`}>
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                      <div className="flex items-center gap-2 mb-2 relative z-10 flex-wrap">
                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full text-black bg-gradient-to-r ${stop.color} shadow-md`}>
                          {stop.period}
                        </span>
                        {stop.current && (
                          <span className="text-[10px] font-bold tracking-widest uppercase text-yellow-300 border border-yellow-400/30 bg-yellow-400/10 px-2 py-1 rounded-full flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 animate-pulse" /> You are here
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
                      <p className="text-xs text-muted-foreground mt-2 leading-relaxed relative z-10">{stop.note}</p>

                      <div className="mt-2.5 relative z-10">
                        <span className={`inline-block text-xs font-bold px-3 py-1.5 rounded-full bg-gradient-to-r ${stop.color} text-black shadow-lg tracking-wide`}>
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
          <div ref={destRef} className="relative mt-8 pl-16 md:pl-0 flex justify-start md:justify-center">
            <div className="absolute left-6 md:left-1/2 -translate-x-1/2 -top-7 text-2xl select-none" aria-hidden="true">🚗</div>
            <div className="glass-strong border border-primary/30 rounded-2xl px-6 py-3 text-center card-shadow">
              <p className="text-[10px] font-bold tracking-widest uppercase text-primary mb-1">Next milestone</p>
              <p className="font-display font-bold text-sm text-foreground">SDE Internship · 2026 🚀</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
