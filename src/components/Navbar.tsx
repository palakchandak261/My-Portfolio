import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { ArrowLeft, Layers } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  if (location.pathname !== "/projects") return null;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border/60">
      <div className="container mx-auto flex items-center justify-between h-15 px-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors glass border border-border/70 px-4 py-2 rounded-full hover:border-primary/40 hover:-translate-y-0.5 duration-200"
        >
          <ArrowLeft size={14} /> Back to Portfolio
        </Link>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-primary flex items-center justify-center shadow-lg">
            <Layers size={14} className="text-white" />
          </div>
          <span className="font-display text-base font-bold text-gradient">Palak Chandak</span>
        </div>
        <span className="text-xs font-semibold tracking-widest uppercase text-primary bg-primary/10 border border-primary/20 px-3 py-1.5 rounded-full">
          Projects
        </span>
      </div>
    </nav>
  );
};

export default Navbar;
