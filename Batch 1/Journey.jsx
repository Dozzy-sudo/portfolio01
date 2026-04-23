import React from "react";
import { MapPin, Flag } from "lucide-react";
import { journey } from "../../mock/mock";

const Journey = () => {
  return (
    <section
      id="journey"
      className="relative py-28 px-6 md:px-10 bg-[#071428]"
    >
      {/* Parchment-style faint grid */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#e8b73b 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="h-[1px] w-10 bg-[#e8b73b]" />
              <span className="text-[11px] uppercase tracking-[0.4em] text-[#e8b73b] font-cinzel">
                The Voyage Log
              </span>
            </div>
            <h2 className="font-pirate text-5xl md:text-6xl text-[#e8d5a7]">
              Chart of the <span className="text-[#ff6b35]">Journey</span>
            </h2>
          </div>
          <p className="max-w-md text-[#e8d5a7]/70 text-sm leading-relaxed">
            Every pirate has a map. Every voyage has chapters. Here's the course
            I'm sailing — from the sleepy shores of East Blue to the uncharted
            waters ahead.
          </p>
        </div>

        <div className="relative">
          {/* Dotted ocean route */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 hidden md:block">
            <svg className="w-full h-6" viewBox="0 0 800 24" preserveAspectRatio="none">
              <path
                d="M10,12 C200,2 320,22 500,12 C620,6 720,18 790,12"
                stroke="#e8b73b"
                strokeWidth="2"
                strokeDasharray="4 8"
                fill="none"
                opacity="0.4"
              />
            </svg>
          </div>

          <div className="grid md:grid-cols-4 gap-6 md:gap-4 relative">
            {journey.map((j, idx) => (
              <div
                key={j.id}
                className="group relative bg-[#0a1628] border border-[#e8b73b]/25 p-6 hover:border-[#ff6b35] transition-all duration-300 hover:-translate-y-2 shadow-[0_8px_0_0_rgba(232,183,59,0.1)] hover:shadow-[0_12px_20px_rgba(255,107,53,0.15)]"
                style={{ marginTop: idx % 2 === 0 ? "0" : "40px" }}
              >
                <div className="flex items-center justify-between mb-4">
                  <MapPin className="w-5 h-5 text-[#ff6b35]" />
                  <span className="text-[10px] uppercase tracking-[0.25em] text-[#e8b73b] font-cinzel">
                    {j.chapter}
                  </span>
                </div>
                <h3 className="font-pirate text-2xl text-[#e8d5a7] mb-1">
                  {j.title}
                </h3>
                <div className="flex items-center gap-2 mb-3">
                  <Flag className="w-3 h-3 text-[#e8b73b]" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#e8b73b]/80 font-cinzel">
                    {j.island}
                  </span>
                </div>
                <p className="text-sm text-[#e8d5a7]/70 leading-relaxed">
                  {j.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
