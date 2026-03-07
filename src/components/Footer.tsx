import { Monitor } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card py-8">
    <div className="container text-center">
      <div className="flex items-center justify-center gap-2 mb-3 font-display text-sm font-bold">
        <Monitor className="h-4 w-4 text-primary" />
        <span className="text-gradient">TechFix</span>
      </div>
      <p className="text-xs text-muted-foreground">
        © {new Date().getFullYear()} TechFix — Ремонт и настройка компьютеров и техники
      </p>
    </div>
  </footer>
);

export default Footer;
