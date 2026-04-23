import React, { useState } from "react";
import { Send, Github, Instagram, Mail, Anchor, MapPin } from "lucide-react";
import { contact } from "../../mock/mock";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Button } from "../ui/button";
import { useToast } from "../../hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast({
        title: "All fields required, matey!",
        description: "Fill every line before sending the bottle to sea.",
      });
      return;
    }
    setLoading(true);
    // Mock send: stash in localStorage so the "message in a bottle" persists
    setTimeout(() => {
      const bottles = JSON.parse(
        localStorage.getItem("messagesInBottle") || "[]"
      );
      bottles.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("messagesInBottle", JSON.stringify(bottles));
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
      toast({
        title: "Bottle set adrift 🌊",
        description: "Your message is sailing the data seas. I'll reply soon.",
      });
    }, 900);
  };

  return (
    <section
      id="contact"
      className="relative py-28 px-6 md:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #050b14 0%, #0a1628 50%, #071428 100%)",
      }}
    >
      {/* Subtle wave at top */}
      <svg
        className="absolute top-0 left-0 w-full h-24 -translate-y-1"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,60 C240,100 480,20 720,60 C960,100 1200,20 1440,60 L1440,0 L0,0 Z"
          fill="#050b14"
        />
      </svg>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-start">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[1px] w-10 bg-[#e8b73b]" />
            <span className="text-[11px] uppercase tracking-[0.4em] text-[#e8b73b] font-cinzel">
              Message in a Bottle
            </span>
          </div>
          <h2 className="font-pirate text-5xl md:text-6xl text-[#e8d5a7] leading-[1]">
            Set <span className="text-[#ff6b35]">Sail</span> with Me
          </h2>
          <p className="mt-5 text-[#e8d5a7]/75 max-w-md leading-relaxed">
            Got a crew opening, a wild project, or just want to talk about
            data, anime, or the open sea? Drop a line — I answer every bottle.
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="w-11 h-11 rounded-full border border-[#e8b73b]/40 flex items-center justify-center group-hover:bg-[#e8b73b]/15 group-hover:border-[#e8b73b] transition-all">
                <Github className="w-5 h-5 text-[#e8b73b]" />
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/60 font-cinzel">
                  Treasure Repository
                </div>
                <div className="text-[#e8d5a7] group-hover:text-[#ff6b35] transition-colors">
                  github.com/Dozzy-sudo
                </div>
              </div>
            </a>
            <a
              href={contact.instagram}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="w-11 h-11 rounded-full border border-[#e8b73b]/40 flex items-center justify-center group-hover:bg-[#e8b73b]/15 group-hover:border-[#e8b73b] transition-all">
                <Instagram className="w-5 h-5 text-[#e8b73b]" />
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/60 font-cinzel">
                  Tavern Den
                </div>
                <div className="text-[#e8d5a7] group-hover:text-[#ff6b35] transition-colors">
                  @ay3.adi
                </div>
              </div>
            </a>
            <div className="flex items-center gap-4">
              <span className="w-11 h-11 rounded-full border border-[#e8b73b]/40 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-[#e8b73b]" />
              </span>
              <div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/60 font-cinzel">
                  Current Waters
                </div>
                <div className="text-[#e8d5a7]">{contact.location}</div>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="relative bg-[#0a1628] border border-[#e8b73b]/25 p-7 md:p-9 shadow-[0_10px_0_0_rgba(232,183,59,0.08)]"
        >
          <span className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#e8b73b]/60" />
          <span className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#e8b73b]/60" />
          <span className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#e8b73b]/60" />
          <span className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#e8b73b]/60" />

          <div className="flex items-center gap-2 mb-6">
            <Anchor className="w-4 h-4 text-[#ff6b35]" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#e8b73b] font-cinzel">
              Write your letter
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/60 font-cinzel">
                Your Name
              </label>
              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Captain, Navigator, Swordsman..."
                className="mt-2 bg-[#050b14] border-[#e8b73b]/30 text-[#e8d5a7] placeholder:text-[#e8d5a7]/30 focus-visible:ring-[#ff6b35] focus-visible:border-[#ff6b35] rounded-none h-12"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/60 font-cinzel">
                Signal (Email)
              </label>
              <Input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@grandline.com"
                className="mt-2 bg-[#050b14] border-[#e8b73b]/30 text-[#e8d5a7] placeholder:text-[#e8d5a7]/30 focus-visible:ring-[#ff6b35] focus-visible:border-[#ff6b35] rounded-none h-12"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-[#e8d5a7]/60 font-cinzel">
                The Message
              </label>
              <Textarea
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your voyage, your project, or your quest..."
                className="mt-2 bg-[#050b14] border-[#e8b73b]/30 text-[#e8d5a7] placeholder:text-[#e8d5a7]/30 focus-visible:ring-[#ff6b35] focus-visible:border-[#ff6b35] rounded-none"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full mt-6 bg-[#ff6b35] hover:bg-[#ff7f4d] text-[#0a1628] font-cinzel tracking-[0.25em] uppercase py-6 text-xs rounded-none border-2 border-[#e8b73b] shadow-[0_6px_0_0_#8b1a1a] hover:shadow-[0_3px_0_0_#8b1a1a] hover:translate-y-[3px] transition-all duration-200"
          >
            {loading ? (
              "Setting sail..."
            ) : (
              <span className="flex items-center justify-center gap-2">
                <Send className="w-4 h-4" /> Send the Bottle
              </span>
            )}
          </Button>

          <div className="mt-4 flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-[#e8d5a7]/50 font-cinzel">
            <Mail className="w-3 h-3" /> Stored locally — mock delivery
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
