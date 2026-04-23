import React from "react";
import { ChevronDown, Anchor, Star } from "lucide-react";
import WaveBackground from "./WaveBackground";
import { profile } from "../../mock/mock";
import { Button } from "../ui/button";

const Hero = ({ pirateMode }) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
      style={{
        background: pirateMode
          ? "linear-gradient(180deg, #2a0a0a 0%, #0a1628 60%, #050b14 100%)"
          : "linear-gradient(180deg, #0a1628 0%, #0d2340 50%, #050b14 100%)",
      }}
    >
      <WaveBackground pirateMode={pirateMode} />

      {/* Decorative top rope */}
      <div className="absolute top-20 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#e8b73b]/30 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-32 pb-24 w-full">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[1px] w-10 bg-[#e8b73b]" />
              <span className="text-[11px] uppercase tracking-[0.4em] text-[#e8b73b] font-cinzel">
                Chapter 01 — The Beginning
              </span>
            </div>

            <h1 className="font-pirate text-[64px] leading-[0.95] md:text-[120px] md:leading-[0.92] text-[#e8d5a7] drop-shadow-[0_6px_20px_rgba(0,0,0,0.5)]">
              {profile.name.split(" ")[0]}
              <span className="block text-[#ff6b35]">
                {profile.name.split(" ")[1]}
              </span>
            </h1>

            <p className="mt-6 text-base md:text-lg text-[#e8d5a7]/80 max-w-xl font-cinzel tracking-wide">
              {profile.tagline}
            </p>

            <p className="mt-6 text-[#e8d5a7]/70 max-w-xl leading-relaxed">
              {profile.bio}
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button
                asChild
                className="bg-[#ff6b35] hover:bg-[#ff7f4d] text-[#0a1628] font-cinzel tracking-[0.2em] uppercase px-8 py-6 text-xs rounded-none border-2 border-[#e8b73b] shadow-[0_6px_0_0_#8b1a1a] hover:shadow-[0_3px_0_0_#8b1a1a] hover:translate-y-[3px] transition-all duration-200"
              >
                <a href="#projects">Explore the Bounties</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="bg-transparent text-[#e8b73b] border-2 border-[#e8b73b]/60 hover:bg-[#e8b73b]/10 hover:text-[#e8b73b] font-cinzel tracking-[0.2em] uppercase px-8 py-6 text-xs rounded-none"
              >
                <a href="#contact">Send a Message in a Bottle</a>
              </Button>
            </div>

            <div className="mt-12 flex items-center gap-6 text-[#e8d5a7]/70 text-xs uppercase tracking-[0.3em] font-cinzel">
              <div className="flex items-center gap-2">
                <Anchor className="w-4 h-4 text-[#e8b73b]" />
                {profile.origin}
              </div>
              <div className="hidden md:flex items-center gap-2">
                <Star className="w-4 h-4 text-[#e8b73b]" />
                Bounty: {profile.bounty} Berries
              </div>
            </div>
          </div>

          {/* Compass / emblem */}
          <div className="md:col-span-4 hidden md:flex justify-center">
            <div className="relative w-72 h-72">
              <div className="absolute inset-0 rounded-full border-2 border-[#e8b73b]/40 op-compass-spin-slow" />
              <div className="absolute inset-4 rounded-full border border-[#e8b73b]/30" />
              <div className="absolute inset-10 rounded-full border border-[#e8b73b]/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width="180" height="180" viewBox="0 0 180 180">
                  <g className="op-compass-needle origin-center">
                    <polygon
                      points="90,20 100,90 90,100 80,90"
                      fill="#ff6b35"
                    />
                    <polygon
                      points="90,160 100,90 90,80 80,90"
                      fill="#e8d5a7"
                    />
                  </g>
                  <circle cx="90" cy="90" r="6" fill="#e8b73b" />
                  <text
                    x="90"
                    y="14"
                    textAnchor="middle"
                    fill="#e8b73b"
                    fontSize="12"
                    fontFamily="Cinzel, serif"
                  >
                    N
                  </text>
                  <text
                    x="90"
                    y="176"
                    textAnchor="middle"
                    fill="#e8b73b"
                    fontSize="12"
                    fontFamily="Cinzel, serif"
                  >
                    S
                  </text>
                  <text
                    x="10"
                    y="94"
                    textAnchor="middle"
                    fill="#e8b73b"
                    fontSize="12"
                    fontFamily="Cinzel, serif"
                  >
                    W
                  </text>
                  <text
                    x="170"
                    y="94"
                    textAnchor="middle"
                    fill="#e8b73b"
                    fontSize="12"
                    fontFamily="Cinzel, serif"
                  >
                    E
                  </text>
                </svg>
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-[#e8b73b]/80 font-cinzel">
                {profile.crew}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#e8d5a7]/70 flex flex-col items-center gap-2 z-20">
        <span className="text-[10px] uppercase tracking-[0.3em] font-cinzel">
          Scroll to voyage
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;
