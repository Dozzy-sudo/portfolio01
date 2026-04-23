import React, { useState } from "react";
import { Skull, Coins, Wrench } from "lucide-react";
import { projects } from "../../mock/mock";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "../ui/dialog";

const Projects = ({ pirateMode }) => {
  const [active, setActive] = useState(null);

  return (
    <section
      id="projects"
      className="relative py-28 px-6 md:px-10 bg-[#050b14]"
    >
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(#e8b73b 1px, transparent 1px), linear-gradient(90deg, #e8b73b 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-10 bg-[#e8b73b]" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-[#e8b73b] font-cinzel">
              Bounty Board
            </span>
            <div className="h-[1px] w-10 bg-[#e8b73b]" />
          </div>
          <h2 className="font-pirate text-5xl md:text-6xl text-[#e8d5a7]">
            The <span className="text-[#ff6b35]">Bounties</span> I've Claimed
          </h2>
          <p className="mt-4 text-[#e8d5a7]/70 max-w-2xl mx-auto">
            Hunted down. Studied. Conquered. Each project is a bounty brought
            to the treasury.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => setActive(p)}
              className="group relative text-left focus:outline-none"
              style={{
                transform: `rotate(${idx % 2 === 0 ? "-1.5deg" : "1.5deg"})`,
              }}
            >
              <div className="relative bg-[#e8d5a7] text-[#2a1810] p-6 md:p-8 border-[3px] border-[#2a1810] shadow-[12px_14px_0_0_rgba(0,0,0,0.55)] group-hover:shadow-[8px_10px_0_0_rgba(255,107,53,0.55)] group-hover:-translate-y-1 transition-all duration-300 op-parchment">
                {/* WANTED banner */}
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#2a1810]/70 pb-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Skull className="w-5 h-5" />
                    <span className="text-[10px] tracking-[0.3em] uppercase font-cinzel">
                      {p.code}
                    </span>
                  </div>
                  <span className="font-pirate text-3xl tracking-wider">
                    {p.status}
                  </span>
                </div>

                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden border-2 border-[#2a1810] mb-5">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover grayscale-[40%] sepia-[30%] group-hover:grayscale-0 group-hover:sepia-0 transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a1810]/60 via-transparent to-transparent" />
                </div>

                <h3 className="font-pirate text-3xl md:text-4xl leading-tight">
                  {p.title}
                </h3>
                <p className="text-sm italic mt-1 font-cinzel text-[#2a1810]/80">
                  “{p.subtitle}”
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#2a1810]/80 line-clamp-3">
                  {p.description}
                </p>

                <div className="mt-5 flex items-center justify-between border-t-2 border-dashed border-[#2a1810]/70 pt-4">
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5" />
                    <div>
                      <div className="text-[9px] uppercase tracking-[0.3em] font-cinzel">
                        Reward
                      </div>
                      <div className="font-pirate text-xl leading-none">
                        Ƀ {p.bounty}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4" />
                    <div className="text-[10px] uppercase tracking-[0.25em] font-cinzel">
                      {p.tools.join(" • ")}
                    </div>
                  </div>
                </div>

                {/* Tape */}
                <span className="absolute -top-4 left-8 w-24 h-6 bg-[#e8b73b]/70 rotate-[-4deg] shadow-md" />
                <span className="absolute -top-3 right-10 w-20 h-5 bg-[#ff6b35]/70 rotate-[6deg] shadow-md" />
              </div>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="bg-[#e8d5a7] text-[#2a1810] border-[3px] border-[#2a1810] max-w-2xl op-parchment">
          {active && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Skull className="w-5 h-5" />
                  <span className="text-[10px] tracking-[0.3em] uppercase font-cinzel">
                    {active.code} • {active.status}
                  </span>
                </div>
                <DialogTitle className="font-pirate text-4xl text-[#2a1810]">
                  {active.title}
                </DialogTitle>
                <DialogDescription className="italic font-cinzel text-[#2a1810]/80">
                  “{active.subtitle}”
                </DialogDescription>
              </DialogHeader>
              <img
                src={active.image}
                alt={active.title}
                className="w-full aspect-video object-cover border-2 border-[#2a1810] my-4"
              />
              <p className="text-sm leading-relaxed">{active.description}</p>
              <div className="mt-4 flex items-center justify-between border-t-2 border-dashed border-[#2a1810]/70 pt-4">
                <div>
                  <div className="text-[9px] uppercase tracking-[0.3em] font-cinzel">
                    Bounty
                  </div>
                  <div className="font-pirate text-2xl">Ƀ {active.bounty}</div>
                </div>
                <div className="flex flex-wrap gap-2 justify-end">
                  {active.tools.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-[0.25em] px-2 py-1 border border-[#2a1810] font-cinzel"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
