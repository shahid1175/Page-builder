/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Leaf, 
  Smartphone, 
  Zap, 
  Star, 
  Plus, 
  Minus, 
  Laptop,
  Briefcase,
  ChevronDown,
  Settings
} from "lucide-react";
import { useState } from "react";

// --- CUSTOMIZABLE CONTENT DATA ---
const INITIAL_CONTENT = {
  theme: {
    accent: "#D4AF37",
    fontFamily: "sans", // "sans" or "serif"
    borderRadius: "24px"
  },
  hero: {
    tagline: "Sustainability Meets Luxury",
    headline: "Precision Meets Purpose. Infinite Protection for Your Ambition.",
    subheadline: "Handcrafted from 100% recycled luxury leather. The ultimate tech companion for the modern visionary who refuses to compromise.",
    ctaPrimary: "Elevate Your Essentials",
    ctaSecondary: "View Gallery",
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a49dd5?q=80&w=2000&auto=format&fit=crop",
    price: "$189"
  },
  narrative: {
    title: "Mastery in Every Stitch",
    description: "The Aura Heritage Folio isn’t just a case—it’s a statement of intent. Designed for those who value the tactile warmth of premium materials and the cold precision of high-end tech, our folio bridges the gap between traditional craftsmanship and future-ready function.",
    image: "https://images.unsplash.com/photo-1621330396167-b1a9733a7c1a?q=80&w=1000&auto=format&fit=crop",
    points: ["Ethically Sourced Materials", "Designed for Longevity"]
  },
  features: [
    { title: "Recycled Leather", desc: "Premium feel with zero footprint.", icon: "Leaf" },
    { title: "360° Impact Shield", desc: "Architectural-grade protection.", icon: "ShieldCheck" },
    { title: "Modular Grid", desc: "Custom bands for cables/pens.", icon: "Zap" },
    { title: "Magnetic Seal", desc: "Invisible, effortless access.", icon: "CheckCircle2" }
  ],
  testimonials: [
    { name: "Marcus Thorne", role: "Creative Director", text: "The weight and feel are unparalleled. It fits my minimalist lifestyle perfectly.", rating: 5 },
    { name: "Sarah Jenkins", role: "Founder", text: "Nothing comes close to Aura's attention to detail and sustainable mission.", rating: 5 }
  ],
  faqs: [
    { q: "Does it fit the 16-inch MacBook Pro?", a: "Yes, we offer two distinct sizes tailored specifically for 14-inch and 16-inch laptops." },
    { q: "Is the leather water-resistant?", a: "The recycled leather is treated with an organic wax finish for splash resistance." }
  ],
  footer: {
    copyright: "© 2026 Aura Sustainables. Crafted with intent."
  }
};

const IconMap: Record<string, any> = { Leaf, ShieldCheck, Zap, CheckCircle2, Star, Plus, Minus, ArrowRight, Settings, Smartphone, Laptop };

// --- COMPONENTS ---

const FAQItem = ({ faq }: { faq: typeof INITIAL_CONTENT.faqs[0], key?: any }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-[var(--accent)] transition-colors"
      >
        <span className="text-lg font-medium">{faq.q}</span>
        {isOpen ? <Minus className="w-5 h-5 text-[var(--accent)]" /> : <Plus className="w-5 h-5 text-[var(--accent)]" />}
      </button>
      <AnimatePresence mode="wait">
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-gray-400 leading-relaxed max-w-2xl text-base">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const [content, setContent] = useState(INITIAL_CONTENT);
  const [isCustomizing, setIsCustomizing] = useState(false);

  const updateContent = (path: string, value: any) => {
    const newContent = JSON.parse(JSON.stringify(content));
    const parts = path.split('.');
    let current: any = newContent;
    for (let i = 0; i < parts.length - 1; i++) {
      if (parts[i].includes('[') && parts[i].includes(']')) {
        const index = parseInt(parts[i].match(/\[(.*?)\]/)![1]);
        const key = parts[i].split('[')[0];
        current = current[key][index];
      } else {
        current = current[parts[i]];
      }
    }
    const lastPart = parts[parts.length - 1];
    if (lastPart.includes('[') && lastPart.includes(']')) {
        const index = parseInt(lastPart.match(/\[(.*?)\]/)![1]);
        const key = lastPart.split('[')[0];
        current[key][index] = value;
    } else {
        current[lastPart] = value;
    }
    setContent(newContent);
  };

  return (
    <div 
      className={`min-h-screen bg-dark text-white selection:bg-[var(--accent)] selection:text-black relative transition-all duration-500 ${content.theme.fontFamily === 'serif' ? 'font-serif' : 'font-sans'}`}
      style={{ '--accent': content.theme.accent, '--radius': content.theme.borderRadius } as any}
    >
      
      {/* Customizer Sidebar Trigger */}
      <button 
        onClick={() => setIsCustomizing(!isCustomizing)}
        className="fixed top-8 left-8 z-[100] bg-[var(--accent)] text-black p-4 rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all group"
      >
        <Settings className={`w-6 h-6 transition-transform duration-500 ${isCustomizing ? 'rotate-180' : ''}`} />
      </button>

      {/* Editor Sidebar */}
      <AnimatePresence>
        {isCustomizing && (
          <motion.aside
            initial={{ x: -450 }}
            animate={{ x: 0 }}
            exit={{ x: -450 }}
            className="fixed top-0 left-0 bottom-0 w-[450px] bg-neutral-900 border-r border-white/10 z-[90] p-8 pt-24 overflow-y-auto shadow-2xl space-y-12"
          >
            <div>
              <h2 className="text-2xl font-bold mb-2">Aura Builder</h2>
              <p className="text-xs text-gray-500 uppercase tracking-widest">v2.0 Elements Dashboard</p>
            </div>
            
            {/* Theme Config */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-bold">00. Global Aesthetics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase">Accent Color</label>
                  <div className="flex gap-2">
                    <input 
                      type="color" 
                      value={content.theme.accent} 
                      onChange={(e) => updateContent('theme.accent', e.target.value)}
                      className="w-10 h-10 rounded-lg bg-black border border-white/10 p-1 cursor-pointer"
                    />
                    <input 
                      type="text" 
                      value={content.theme.accent}
                      onChange={(e) => updateContent('theme.accent', e.target.value)}
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg p-2 text-xs font-mono"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase">Typography</label>
                  <select 
                    value={content.theme.fontFamily}
                    onChange={(e) => updateContent('theme.fontFamily', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs"
                  >
                    <option value="sans">Modern Sans</option>
                    <option value="serif">Classic Serif</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Hero Config */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-bold">01. Hero & Branding</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase">Headline</label>
                  <textarea 
                    value={content.hero.headline}
                    onChange={(e) => updateContent('hero.headline', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-gray-300 h-24"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase">CTA Label</label>
                    <input 
                      value={content.hero.ctaPrimary}
                      onChange={(e) => updateContent('hero.ctaPrimary', e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-gray-500 uppercase">Price</label>
                    <input 
                      value={content.hero.price}
                      onChange={(e) => updateContent('hero.price', e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] text-gray-500 uppercase">Hero Image URL</label>
                  <input 
                    value={content.hero.image}
                    onChange={(e) => updateContent('hero.image', e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Features Config */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-bold">02. Feature Grid</h3>
              {content.features.map((f, i) => (
                <div key={i} className="p-4 bg-black/20 border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-600 uppercase">Feature {i+1}</span>
                  </div>
                  <input 
                    value={f.title}
                    onChange={(e) => updateContent(`features[${i}].title`, e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm"
                    placeholder="Title"
                  />
                  <input 
                    value={f.desc}
                    onChange={(e) => updateContent(`features[${i}].desc`, e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-gray-400"
                    placeholder="Sub-description"
                  />
                </div>
              ))}
            </div>

            {/* Narrative Config */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-bold">03. Narrative & Values</h3>
              <div className="space-y-4 font-mono text-[10px]">
                {content.narrative.points.map((p, i) => (
                  <div key={i} className="flex gap-2">
                    <input 
                      value={p}
                      onChange={(e) => updateContent(`narrative.points[${i}]`, e.target.value)}
                      className="flex-1 bg-black/40 border border-white/10 rounded-lg p-2 text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials Config */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-bold">04. Peer Reviews</h3>
              {content.testimonials.map((t, i) => (
                <div key={i} className="p-4 bg-black/20 border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-600 uppercase">Reviewer {i+1}</span>
                  </div>
                  <input 
                    value={t.name}
                    onChange={(e) => updateContent(`testimonials[${i}].name`, e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-sm"
                    placeholder="Name"
                  />
                  <textarea 
                    value={t.text}
                    onChange={(e) => updateContent(`testimonials[${i}].text`, e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs h-16"
                    placeholder="Review text"
                  />
                </div>
              ))}
            </div>

            {/* FAQ Config */}
            <div className="space-y-4">
              <h3 className="text-[10px] uppercase tracking-widest text-[var(--accent)] font-bold">05. Q&A Section</h3>
              {content.faqs.map((f, i) => (
                <div key={i} className="p-4 bg-black/20 border border-white/5 rounded-xl space-y-3">
                  <div className="flex justify-between items-center text-[10px] text-gray-600 uppercase">
                    Question {i+1}
                  </div>
                  <input 
                    value={f.q}
                    onChange={(e) => updateContent(`faqs[${i}].q`, e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs"
                    placeholder="Question"
                  />
                  <textarea 
                    value={f.a}
                    onChange={(e) => updateContent(`faqs[${i}].a`, e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs h-16"
                    placeholder="Answer"
                  />
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-white/5">
              <button 
                onClick={() => setIsCustomizing(false)}
                className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gray-200 transition-colors"
              >
                Close Builder & Preview
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <div className={`transition-all duration-500 ${isCustomizing ? 'pl-[450px]' : ''}`}>
        
        {/* Section: Hero */}
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 px-6 overflow-hidden hero-gradient">
          <div className="max-w-4xl text-center z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--accent)]/10 text-xs font-bold uppercase tracking-widest text-[var(--accent)] mb-6 border border-[var(--accent)]/20">
                {content.hero.tagline}
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                {content.hero.headline.split('.')[0]}. <span className="text-[var(--accent)]">{content.hero.headline.split('.')[1]}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
                {content.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button className="group bg-[var(--accent)] text-black px-8 py-4 rounded-full text-lg font-bold flex items-center gap-2 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[var(--accent)]/20">
                  {content.hero.ctaPrimary}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <div className="text-sm font-bold tracking-widest text-gray-500 uppercase px-4 border-l border-white/10 hidden sm:block">
                  Starting at {content.hero.price}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4, duration: 1 }} className="mt-16 w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl relative aspect-[16/9] border border-white/10">
            <img src={content.hero.image} alt="Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          </motion.div>
        </section>

        {/* Section: Features */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {content.features.map((feature, i) => {
              const FeatureIcon = IconMap[feature.icon] || Zap;
              return (
                <div key={i} className="p-8 border border-white/5 rounded-3xl bg-white/[0.03] hover:border-[var(--accent)]/30 transition-all">
                  <div className="w-12 h-12 bg-[var(--accent)]/10 border border-[var(--accent)]/30 rounded-2xl flex items-center justify-center mb-6 text-[var(--accent)]">
                    <FeatureIcon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-gray-400 font-light text-sm">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section: Narrative */}
        <section className="py-32 bg-black/40 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">{content.narrative.title}</h2>
              <p className="text-xl text-gray-400 font-light leading-relaxed mb-10">{content.narrative.description}</p>
              <div className="space-y-4">
                {content.narrative.points.map((p, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 rounded-full border border-[var(--accent)]/40 flex items-center justify-center text-[10px] text-[var(--accent)]">{i + 1}</div>
                    <span className="text-xs uppercase tracking-[0.2em]">{p}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
              <img src={content.narrative.image} alt="Process" className="rounded-3xl border border-white/10 shadow-2xl" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-6 -left-6 bg-white text-black p-6 rounded-3xl shadow-2xl max-w-xs">
                <div className="flex gap-1 mb-2 text-[var(--accent)]"><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /></div>
                <p className="text-sm font-bold">"Exceptional craft."</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Section: Social Proof */}
        <section className="py-32 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {content.testimonials.map((t, i) => (
              <div key={i} className="p-10 border border-white/10 rounded-3xl bg-white/[0.02]">
                <p className="text-2xl font-light italic text-gray-300 mb-8">"{t.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent)]/10 flex items-center justify-center font-bold text-[var(--accent)] border border-[var(--accent)]/20">{t.name[0]}</div>
                  <div><div className="font-bold">{t.name}</div><div className="text-[10px] uppercase text-gray-500 tracking-widest">{t.role}</div></div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section: FAQ */}
        <section className="py-32 bg-white/[0.01] px-6 border-y border-white/5">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-12">Frequently Asked</h2>
            {content.faqs.map((faq, i) => <FAQItem key={i} faq={faq} />)}
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 px-6 text-center">
          <h2 className="text-5xl font-bold mb-8">Elevate your workspace.</h2>
          <button className="bg-[var(--accent)] text-black px-12 py-6 rounded-full text-xl font-bold hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-[var(--accent)]/20">
            {content.hero.ctaPrimary}
          </button>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-white/5 px-6 text-center">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest">{content.footer.copyright}</p>
        </footer>
      </div>
    </div>
  );
}

