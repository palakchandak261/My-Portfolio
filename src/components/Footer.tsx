import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/60 relative overflow-hidden">
    <div className="absolute inset-0 dot-grid opacity-8 pointer-events-none" />
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

    <div className="container mx-auto px-6 py-7 relative z-10">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-5">

        <div className="flex flex-col items-center sm:items-start gap-1">
          <span className="font-display font-bold text-sm text-gradient">Palak Chandak</span>
          <p className="text-xs text-muted-foreground flex items-center gap-1.5">
            © 2026 · Built with <Heart size={10} className="fill-accent text-accent animate-pulse" /> in Pune, India
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { href: "https://github.com/palakchandak261", icon: Github, label: "GitHub" },
            { href: "https://linkedin.com/in/palakchandak-44b84733a", icon: Linkedin, label: "LinkedIn" },
            { href: "mailto:chandakpalak78@gmail.com", icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 glass border border-border rounded-xl flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon size={15} />
            </a>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="w-9 h-9 bg-gradient-primary rounded-xl flex items-center justify-center text-white shadow-lg hover:-translate-y-1 transition-transform duration-200 ml-1"
          >
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
