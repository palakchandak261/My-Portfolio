const stack = [
  "C++", "Python", "TypeScript", "JavaScript", "Dart", "React", "Flutter",
  "Node.js", "FastAPI", "MongoDB", "MySQL", "PostgreSQL", "Docker",
  "Git", "OpenCV", "Gemini AI", "HuggingFace", "Tailwind CSS",
];

const TechMarquee = () => (
  <div
    className="relative border-y border-border/60 glass overflow-hidden py-3.5 select-none"
    aria-hidden="true"
  >
    {/* Edge fades */}
    <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
    <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

    <div className="marquee-track flex items-center gap-8 w-max">
      {[...stack, ...stack].map((tech, i) => (
        <span key={`${tech}-${i}`} className="flex items-center gap-8 flex-shrink-0">
          <span className="text-sm font-medium text-muted-foreground/80 whitespace-nowrap">
            {tech}
          </span>
          <span className="w-1 h-1 rounded-full bg-primary/50 flex-shrink-0" />
        </span>
      ))}
    </div>
  </div>
);

export default TechMarquee;
