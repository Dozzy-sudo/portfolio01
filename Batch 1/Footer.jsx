import React from "react";
import { Skull, Github, Instagram, Anchor } from "lucide-react";
import { contact, profile } from "../../mock/mock";

const Footer = () => {
  return (
    <footer className="relative bg-[#030810] border-t border-[#e8b73b]/20 pt-14 pb-8 px-6 md:px-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#e8b73b]/50 to-transparent" />

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mb-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <Skull className="w-6 h-6 text-[#e8b73b]" />
            <span className="font-pirate text-3xl text-[#e8d5a7]">
              {profile.name}
            </span>
          </div>
          <p className="text-sm text-[#e8d5a7]/60 leading-relaxed">
            {profile.dream}
          </p>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#e8b73b] font-cinzel mb-4">
            Quick Ports
          </div>
          <ul className="space-y-2 text-sm text-[#e8d5a7]/80">
            <li><a href="#hero" className="hover:text-[#ff6b35] transition-colors">Start</a></li>
            <li><a href="#journey" className="hover:text-[#ff6b35] transition-colors">Journey</a></li>
            <li><a href="#skills" className="hover:text-[#ff6b35] transition-colors">Arsenal</a></li>
            <li><a href="#projects" className="hover:text-[#ff6b35] transition-colors">Bounties</a></li>
            <li><a href="#contact" className="hover:text-[#ff6b35] transition-colors">Set Sail</a></li>
          </ul>
        </div>
        <div>
          <div className="text-[10px] uppercase tracking-[0.3em] text-[#e8b73b] font-cinzel mb-4">
            Follow the Flag
          </div>
          <div className="flex items-center gap-3">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-[#e8b73b]/40 flex items-center justify-center hover:bg-[#e8b73b]/10 hover:border-[#e8b73b] transition-colors"
            >
              <Github className="w-4 h-4 text-[#e8b73b]" />
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-10 h-10 rounded-full border border-[#e8b73b]/40 flex items-center justify-center hover:bg-[#e8b73b]/10 hover:border-[#e8b73b] transition-colors"
            >
              <Instagram className="w-4 h-4 text-[#e8b73b]" />
            </a>
          </div>
          <div className="mt-5 flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-[#e8d5a7]/50 font-cinzel">
            <Anchor className="w-3 h-3" />
            {profile.crew}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto pt-6 border-t border-[#e8b73b]/10 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.25em] text-[#e8d5a7]/50 font-cinzel">
        <div>© {new Date().getFullYear()} {profile.name}. All seas conquered.</div>
        <div>Built with code, coffee &amp; the spirit of the Grand Line.</div>
      </div>
    </footer>
  );
};

export default Footer;
