import React from "react";
import { Sword, Database, Sheet, Brain } from "lucide-react";
import { skills } from "../../mock/mock";

const iconFor = (name) => {
  const map = {
    Python: Sword,
    SQL: Database,
    Excel: Sheet,
    "Machine Learning": Brain,
  };
  return map[name] || Sword;
};

const Skills = ({ pirateMode }) => {
  return (
    <section
      id="skills"
      className="relative py-28 px-6 md:px-10"
      style={{
        background:
          "linear-gradient(180deg, #071428 0%, #0a1628 50%, #071428 100%)",
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[1px] w-10 bg-[#e8b73b]" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-[#e8b73b] font-cinzel">
              The Arsenal
            </span>
            <div className="h-[1px] w-10 bg-[#e8b73b]" />
          </div>
          <h2 className="font-pirate text-5xl md:text-6xl text-[#e8d5a7]">
            Weapons of the <span className="text-[#ff6b35]">Data Seas</span>
          </h2>
          <p className="mt-4 text-[#e8d5a7]/70 max-w-2xl mx-auto">
            Every pirate needs their arsenal. These are the tools I wield to
            carve insight from oceans of raw data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skills.map((s) => {
            const Icon = iconFor(s.name);
            return (
              <div
                key={s.id}
                className="group relative overflow-hidden bg-gradient-to-br from-[#0a1628] to-[#0d2340] border border-[#e8b73b]/20 p-7 hover:border-[#ff6b35]/70 transition-all duration-300"
              >
                {/* subtle corner ornaments */}
                <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#e8b73b]/50" />
                <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#e8b73b]/50" />
                <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#e8b73b]/50" />
                <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#e8b73b]/50" />

                <div className="flex items-start gap-5">
                  <div className="shrink-0 w-14 h-14 rounded-full bg-[#0a1628] border border-[#e8b73b]/40 flex items-center justify-center group-hover:shadow-[0_0_24px_rgba(255,107,53,0.35)] transition-shadow">
                    <Icon className="w-6 h-6 text-[#ff6b35]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <h3 className="font-pirate text-3xl text-[#e8d5a7]">
                        {s.name}
                      </h3>
                      <span className="text-[10px] uppercase tracking-[0.3em] px-2 py-1 border border-[#e8b73b]/50 text-[#e8b73b] font-cinzel">
                        Rank {s.rank}
                      </span>
                    </div>
                    <p className="text-sm text-[#e8b73b]/80 italic mt-1 font-cinzel">
                      “{s.weapon}”
                    </p>
                    <p className="mt-3 text-[#e8d5a7]/70 text-sm leading-relaxed">
                      {s.description}
                    </p>

                    <div className="mt-5">
                      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.25em] text-[#e8d5a7]/60 mb-2 font-cinzel">
                        <span>Haki Level</span>
                        <span>{s.level}%</span>
                      </div>
                      <div className="h-2 bg-[#050b14] border border-[#e8b73b]/20 relative overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#8b1a1a] via-[#ff6b35] to-[#e8b73b] transition-all duration-700"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
