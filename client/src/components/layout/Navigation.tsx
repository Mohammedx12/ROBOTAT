import { Link, useLocation } from "wouter";
import { Menu, User, Home, Tractor, Layers, MessageSquare } from "lucide-react";
import { useDemoModal } from "@/context/DemoModalContext";

import logo from "@assets/Robtat_by_Nasl_Logo-02_1771961617038.png";

export function Navigation() {
  const [location] = useLocation();
  const { openModal } = useDemoModal();

  const desktopLinks = [
    { href: "/", label: "Home" },
    { href: "/fleet", label: "Our Products" },
    { href: "/services", label: "Services" },
  ];

  const mobileLinks = [
    { href: "/", label: "Home", icon: Home },
    { href: "/fleet", label: "Products", icon: Tractor },
    { href: "/services", label: "Services", icon: Layers },
  ];

  return (
    <>
      {/* Top Header (Sticky) */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-card rounded-none border-t-0 border-x-0 bg-[#0a0612]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button className="md:hidden p-2 text-muted-foreground hover:text-primary transition-colors">
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/" className="flex items-center gap-2 group">
              <img src={logo} alt="ROBOTAT by NASL" className="h-10 w-auto object-contain" />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {desktopLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === link.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={openModal}
              className="hidden sm:flex px-5 py-2.5 rounded-full bg-white/5 border border-primary/30 text-primary font-medium text-sm hover:bg-primary hover:text-primary-foreground hover:shadow-[0_0_20px_rgba(200,111,216,0.4)] transition-all duration-300"
            >
              Book a Demo
            </button>
            <Link href="/auth">
              <button className="p-2.5 rounded-full bg-white/5 border border-white/10 text-foreground hover:bg-white/10 transition-colors">
                <User className="w-5 h-5" />
              </button>
            </Link>
          </div>
        </div>
      </header>

      {/* Bottom Mobile Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card rounded-none border-b-0 border-x-0 pb-safe bg-[#0a0612]/95">
        <div className="flex items-center justify-around h-16 px-2">
          {mobileLinks.map((link) => {
            const isActive = location === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex flex-col items-center justify-center w-full h-full gap-1 transition-colors ${
                  isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? "drop-shadow-[0_0_8px_rgba(200,111,216,0.8)]" : ""}`} />
                <span className="text-[10px] font-medium">{link.label}</span>
              </Link>
            );
          })}
          <button
            onClick={openModal}
            className="flex flex-col items-center justify-center w-full h-full gap-1 text-muted-foreground hover:text-primary transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="text-[10px] font-medium">Contact</span>
          </button>
        </div>
      </nav>
    </>
  );
}
