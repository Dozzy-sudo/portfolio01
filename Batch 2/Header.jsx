import React, { useState, useEffect } from "react";
import { Compass, Menu, X, Skull, Ship } from "lucide-react";
import { Switch } from "../ui/switch";
import { navLinks } from "../../mock/mock";

const Header = ({ pirateMode, setPirateMode }) => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#0a1628]/85 backdrop-blur-md border-b border-[#e8b73b]/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="relative">
            <Compass
              className="w-8 h-8 text-[#e8b73b] op-compass-spin"
              strokeWidth={1.6}
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-pirate text-2xl text-[#e8b73b] tracking-wide">
              Aditya
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/70">
              Captain's Log
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-[#e8d5a7]/85 hover:text-[#e8b73b] text-sm uppercase tracking-[0.2em] transition-colors duration-200 font-cinzel"
            >
              {l.label}
              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-[#ff6b35] hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2">
            <Skull className="w-4 h-4 text-[#e8b73b]/80" strokeWidth={1.6} />
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#e8d5a7]/80 font-cinzel">
              Pirate Mode
            </span>
            <Switch
              checked={pirateMode}
              onCheckedChange={setPirateMode}
              className="data-[state=checked]:bg-[#8b1a1a] data-[state=unchecked]:bg-[#1e3a5f]"
            />
          </div>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden text-[#e8b73b] p-2"
            aria-label="menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-[#0a1628]/95 border-t border-[#e8b73b]/20">
          <div className="px-6 py-4 flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="text-[#e8d5a7] text-sm uppercase tracking-[0.25em] font-cinzel py-2 border-b border-[#e8b73b]/10"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Ship className="w-4 h-4 text-[#e8b73b]" />
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#e8d5a7]">
                  Pirate Mode
                </span>
              </div>
              <Switch
                checked={pirateMode}
                onCheckedChange={setPirateMode}
                className="data-[state=checked]:bg-[#8b1a1a] data-[state=unchecked]:bg-[#1e3a5f]"
              />
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
