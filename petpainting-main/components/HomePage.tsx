import React, { useState, useEffect, useRef } from 'react';
import { PawBackground } from './Hero';

interface HomePageProps {
  onStart: () => void;
}

/* ───────────────── ANIMATED COUNTER ───────────────── */
const AnimatedCounter: React.FC<{ target: number; suffix?: string; duration?: number }> = ({ target, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
};

/* ───────────────── SCROLL FADE IN ───────────────── */
const FadeInSection: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ children, className = '', delay = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

/* ───────────────── FAQ ITEM ───────────────── */
const FAQItem: React.FC<{ question: string; answer: string; isOpen: boolean; onToggle: () => void }> = ({ question, answer, isOpen, onToggle }) => (
  <div className="border border-gray-100 rounded-2xl overflow-hidden transition-all hover:border-gray-200 bg-white">
    <button onClick={onToggle} className="w-full flex items-center justify-between p-6 text-left gap-4">
      <span className="font-bold text-gray-900 text-lg">{question}</span>
      <span className={`flex-shrink-0 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M7 1V13M1 7H13" stroke="#374151" strokeWidth="2" strokeLinecap="round"/></svg>
      </span>
    </button>
    <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-60 pb-6' : 'max-h-0'}`}>
      <p className="px-6 text-gray-600 leading-relaxed">{answer}</p>
    </div>
  </div>
);

/* ───────────────── LIVE VISITORS COUNTER ───────────────── */
const LiveCounter: React.FC = () => {
  const [count, setCount] = useState(237);
  useEffect(() => {
    const interval = setInterval(() => {
      setCount(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 8000);
    return () => clearInterval(interval);
  }, []);
  return <span className="tabular-nums">{count}</span>;
};

/* ───────────────── PROBLEM vs SOLUTION SECTION ───────────────── */
const ProblemVsSolution: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  const [activeTab, setActiveTab] = useState<'problem' | 'solution'>('problem');
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Auto-switch to solution after delay
  useEffect(() => {
    if (!inView) return;
    const timer = setTimeout(() => setActiveTab('solution'), 2800);
    return () => clearTimeout(timer);
  }, [inView]);

  const problems = [
    { icon: '💸', title: 'Commissions cost $150–$500+', desc: 'Traditional pet portrait artists charge a fortune — and that\'s if they\'re even available.' },
    { icon: '⏳', title: 'Weeks of waiting', desc: 'Most hand-painted portraits take 2–6 weeks. Some artists have months-long waitlists.' },
    { icon: '🎰', title: 'Results are unpredictable', desc: 'You pay upfront and hope for the best. Revisions cost extra — if offered at all.' },
    { icon: '😔', title: 'Generic, mass-produced art', desc: 'Cheap alternatives use cookie-cutter templates that don\'t capture your pet\'s unique personality.' },
  ];

  const solutions = [
    { icon: '🆓', title: 'Try it completely free', desc: 'Preview your portrait before spending a dime. No hidden fees, no commitments.', color: 'from-green-400 to-emerald-500' },
    { icon: '⚡', title: 'Ready in 30 seconds', desc: 'Upload → AI magic → download. Faster than making a cup of coffee.', color: 'from-blue-400 to-cyan-500' },
    { icon: '🎯', title: 'See it before you buy', desc: 'Full preview first. Not happy? Try another photo or style — unlimited attempts.', color: 'from-lavender-400 to-purple-500' },
    { icon: '✨', title: 'Truly unique to your pet', desc: 'Our AI studies every detail — fur texture, eye color, expression — and paints it with soul.', color: 'from-pink-400 to-rose-500' },
  ];

  const isProblem = activeTab === 'problem';
  const items = isProblem ? problems : solutions;

  return (
    <section ref={sectionRef} className="relative py-20 md:py-28 overflow-hidden">
      {/* Background */}
      <div className={`absolute inset-0 transition-colors duration-700 ${isProblem ? 'bg-gradient-to-b from-gray-100 to-gray-50' : 'bg-gradient-to-b from-emerald-50/40 via-white to-lavender-50/30'}`} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-12 space-y-4 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-bold transition-colors duration-500 ${isProblem ? 'bg-red-50 text-red-500' : 'bg-green-50 text-green-600'}`}>
            {isProblem ? 'Sound Familiar?' : 'Here\'s The Fix'}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900">
            {isProblem ? (
              <>Getting a Pet Portrait <span className="text-red-400">Shouldn't Be This Hard</span></>
            ) : (
              <>We Made It <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500">Ridiculously Easy</span></>
            )}
          </h2>
        </div>

        {/* Toggle */}
        <div className={`flex justify-center mb-12 transition-all duration-700 delay-100 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <div className="relative inline-flex bg-gray-100 rounded-2xl p-1.5 shadow-inner">
            <div
              className={`absolute top-1.5 bottom-1.5 w-[calc(50%-3px)] rounded-xl transition-all duration-500 ease-out shadow-lg ${isProblem ? 'left-1.5 bg-white' : 'left-[calc(50%+1.5px)] bg-white'}`}
            />
            <button
              onClick={() => setActiveTab('problem')}
              className={`relative z-10 px-6 sm:px-8 py-3 rounded-xl text-sm font-bold transition-colors duration-300 ${isProblem ? 'text-red-500' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <span className="mr-1.5">😩</span> The Problem
            </button>
            <button
              onClick={() => setActiveTab('solution')}
              className={`relative z-10 px-6 sm:px-8 py-3 rounded-xl text-sm font-bold transition-colors duration-300 ${!isProblem ? 'text-green-600' : 'text-gray-400 hover:text-gray-600'}`}
            >
              <span className="mr-1.5">🎉</span> Our Solution
            </button>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 gap-5 md:gap-6">
          {items.map((item, i) => {
            const solItem = solutions[i];
            return (
              <div
                key={`${activeTab}-${i}`}
                className={`group relative rounded-3xl p-7 sm:p-8 transition-all duration-500 cursor-default
                  ${isProblem
                    ? 'bg-white border border-gray-200 hover:border-red-200 hover:shadow-lg hover:shadow-red-100/50'
                    : 'bg-white border border-gray-200 hover:border-green-200 hover:shadow-lg hover:shadow-green-100/50'
                  }
                  ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
                `}
                style={{ transitionDelay: `${200 + i * 100}ms` }}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                {/* Animated accent bar */}
                <div className={`absolute top-0 left-8 right-8 h-1 rounded-b-full transition-all duration-500 ${hoveredIdx === i ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'} ${isProblem ? 'bg-gradient-to-r from-red-300 to-orange-300' : `bg-gradient-to-r ${solItem.color}`}`} />

                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${isProblem ? 'bg-red-50' : 'bg-gradient-to-br ' + solItem.color + ' shadow-lg'}`}>
                    <span className={!isProblem ? 'grayscale-0 drop-shadow' : ''}>{item.icon}</span>
                  </div>
                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-900 mb-1 tracking-tight">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                {/* Solution card: checkmark badge */}
                {!isProblem && (
                  <div className={`absolute -top-2.5 -right-2.5 w-7 h-7 rounded-full bg-green-500 flex items-center justify-center shadow-lg transition-all duration-300 ${inView ? 'scale-100' : 'scale-0'}`} style={{ transitionDelay: `${600 + i * 120}ms` }}>
                    <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom CTA — only on solution tab */}
        <div className={`mt-12 text-center transition-all duration-500 ${!isProblem && inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
          <button
            onClick={onStart}
            className="group inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-lavender-400 to-lavender-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-lavender-400/25 hover:shadow-lavender-400/40 hover:from-lavender-500 hover:to-lavender-600 transition-all active:scale-[0.98]"
          >
            See It With Your Pet
            <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
          </button>
          <p className="mt-3 text-sm text-gray-400 font-medium">Free preview — no account needed</p>
        </div>
      </div>
    </section>
  );
};

/* ═══════════════════════════════════════════════════════════
   MAIN HOMEPAGE COMPONENT
   ═══════════════════════════════════════════════════════════ */
export const HomePage: React.FC<HomePageProps> = ({ onStart }) => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const scrollToExamples = () => {
    document.getElementById('styles-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  /* ── DATA ── */
  const styles = [
    {
      title: 'Watercolor',
      desc: 'Soft, emotional brushstrokes that capture your pet\u2019s soul. Delicate washes of color bring out personality and warmth in every detail. The classic choice for timeless pet portraits.',
      img: '/images/styles/watercolor-cat.jpeg',
      badge: 'Most Popular',
    },
    {
      title: 'Royal Watercolor',
      desc: 'Your pet reimagined in regal watercolor splendor. Dressed in elegant royal attire with rich, regal colors and gold accents. Majestic, humorous, and absolutely frame-worthy.',
      img: '/images/styles/royal-watercolor-cat.jpeg',
      badge: 'Premium',
    },
    {
      title: 'Oil Painting',
      desc: 'Rich, textured brushwork inspired by the Old Masters. Deep shadows and luminous highlights give your pet a museum-quality presence. A bold, classic look that commands attention.',
      img: '/images/styles/oil-paint-cat.jpeg',
      badge: 'Premium',
    },
  ];

  const testimonials = [
    { name: 'Sarah J.', pet: 'Daisy the Golden Retriever', img: '/images/reviews/daisy.jpeg', text: 'I literally cried when I saw it. It captured Daisy\u2019s personality perfectly. Now it\u2019s printed on a huge canvas above our fireplace.', stars: 5 },
    { name: 'Marcus T.', pet: 'Buddy the Tabby Cat', img: '/images/reviews/buddy.jpeg', text: 'Ordered this as a birthday gift for my wife. She was speechless. The watercolor detail is incredible, way better than I expected.', stars: 5 },
    { name: 'Emily W.', pet: 'Cooper the Beagle', img: '/images/reviews/cooper.jpeg', text: 'We lost Cooper last year. This portrait helps us keep his memory alive. It\u2019s hanging right where he used to sit.', stars: 5 },
    { name: 'Jason M.', pet: 'Max the German Shepherd', img: '/images/reviews/max.jpeg', text: 'The brushstrokes look so real. I showed it to my artist friend and she couldn\u2019t believe it was AI-generated. Absolutely gallery-quality.', stars: 5 },
    { name: 'Chloe C.', pet: 'Mochi the Bunny', img: '/images/reviews/mochi.jpeg', text: 'I wasn\u2019t sure if it would work for a rabbit, but Mochi\u2019s portrait came out SO adorable. Already ordering two more for friends.', stars: 5 },
    { name: 'David S.', pet: 'Rio the Macaw', img: '/images/reviews/rio.jpeg', text: 'The colors are stunning. They captured every feather perfectly. This is the best $12 I\u2019ve ever spent.', stars: 5 },
  ];

  const faqs = [
    { q: 'What pets work best?', a: 'Dogs, cats, birds, rabbits, horses, any pet with a clear face photo works great. Close-up shots with good lighting produce the best results.' },
    { q: 'How fast is delivery?', a: 'Instant! Your portrait is generated in 15\u201330 seconds. Once you unlock HD, you can download immediately. No waiting for days.' },
    { q: 'Can I print it?', a: 'Absolutely. Your HD portrait is delivered at 300 DPI, print-ready for canvas, fine art paper, framed prints, or any size you want.' },
    { q: 'What if I don\u2019t like it?', a: 'You see a full preview before paying. If you\u2019re not happy, try a different photo. We also offer re-renders for any quality issues.' },
    { q: 'Is my photo safe?', a: 'Yes. Photos are processed in a secure, transient environment and automatically deleted after your portrait is created. We never store or share your images.' },
    { q: 'Can I add my pet\u2019s name?', a: 'Yes! Every portrait can include a custom signature with your pet\u2019s name or a personal inscription, baked directly into the artwork.' },
  ];

  const benefits = [
    { icon: '\u2764\uFE0F', title: 'Turn memories into timeless art', desc: 'Every portrait preserves your pet\u2019s unique personality forever.' },
    { icon: '\uD83C\uDF81', title: 'Perfect gift for pet lovers', desc: 'Birthdays, holidays, memorials. Nothing beats a custom portrait.' },
    { icon: '\u2B50', title: 'Celebrate your pet forever', desc: 'A beautiful tribute that hangs on your wall for years to come.' },
    { icon: '\u2728', title: 'No design skills needed', desc: 'Upload a photo, and our AI does the rest in seconds.' },
  ];

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white text-gray-900 overflow-hidden">

      {/* ─────────────────────────────────────────────────────
          HERO SECTION
         ───────────────────────────────────────────────────── */}
      <section className="relative pt-10 md:pt-20 pb-16 md:pb-28 px-4 overflow-hidden">
        {/* Subtle gradient bg */}
        <div className="absolute inset-0 bg-gradient-to-br from-lavender-100/50 via-teal-100/30 to-cream-200/20 pointer-events-none" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-lavender-200/20 to-transparent rounded-full blur-3xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-purple-200/20 to-transparent rounded-full blur-3xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

        {/* ── SINGLE-COLUMN HERO ── */}
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">

          {/* Social proof pill */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm border border-gray-200/60 rounded-full shadow-sm">
              <div className="flex -space-x-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm font-bold text-gray-600 tracking-tight">6,893+ Happy Pet Owners</span>
            </div>
          </div>

          {/* H1 + Subtext with floating framed images */}
          <div className="relative">
            {/* Floating framed testimonial images around H1/subtext */}
            <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
              {[
                { img: '/images/reviews/daisy.jpeg', top: '0%', left: '-8%', rotate: '-6deg', delay: '0s' },
                { img: '/images/reviews/buddy.jpeg', top: '5%', right: '-7%', rotate: '5deg', delay: '0.6s' },
                { img: '/images/reviews/cooper.jpeg', top: '50%', left: '-9%', rotate: '4deg', delay: '1.2s' },
                { img: '/images/reviews/max.jpeg', top: '45%', right: '-8%', rotate: '-5deg', delay: '1.8s' },
                { img: '/images/reviews/mochi.jpeg', top: '85%', left: '-5%', rotate: '-3deg', delay: '2.4s' },
                { img: '/images/reviews/rio.jpeg', top: '80%', right: '-6%', rotate: '6deg', delay: '3s' },
              ].map((frame, i) => (
                <div
                  key={i}
                  className="absolute w-12 h-12 sm:w-14 sm:h-14 md:w-20 md:h-20 opacity-50"
                  style={{
                    top: frame.top,
                    left: frame.left,
                    right: frame.right,
                    transform: `rotate(${frame.rotate})`,
                    animation: `float-frame 6s ease-in-out ${frame.delay} infinite`,
                  } as React.CSSProperties}
                >
                  <div className="w-full h-full rounded-md shadow-lg border-2 border-amber-200/80 bg-amber-50/40 p-[2px] overflow-hidden">
                    <img src={frame.img} alt="" className="w-full h-full object-cover rounded-sm" />
                  </div>
                </div>
              ))}
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-black leading-[1.1] tracking-tight">
              Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-lavender-400 via-blue-400 to-teal-300">Pet Portraits</span> From Your Photo
            </h1>

            <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed font-medium mt-8">
              Upload Your Pet Photo and Get a Amazing Watercolor Style Digital Pet Portrait, Personalized With Your Pet's Name and Signature for <span className="font-black text-lavender-400">FREE!</span> <span className="text-gray-400 line-through">$19 value</span>
            </p>
          </div>

          {/* Badge + 2 CTAs */}
          <div className="flex flex-col items-center gap-4">
            <span className="inline-block px-5 py-1.5 bg-yellow-400 text-yellow-900 rounded-full text-xs font-black uppercase tracking-widest shadow-md animate-bounce">
              Limited Time Offer, Yours Free Today
            </span>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onStart}
                className="px-10 py-5 bg-gradient-to-r from-lavender-400 to-lavender-600 text-white rounded-2xl font-bold text-lg hover:from-lavender-500 hover:to-lavender-600 transition-all shadow-2xl shadow-lavender-400/30 active:scale-95 flex items-center justify-center gap-3"
              >
                Generate My Pet Portrait
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m12.75 15 3-3m0 0-3-3m3 3h-7.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </button>
              <button
                onClick={scrollToExamples}
                className="px-10 py-5 bg-white text-lavender-400 border-2 border-lavender-400 rounded-2xl font-bold text-lg hover:bg-lavender-400 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-3"
              >
                View Gallery
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0 0 22.5 18.75V5.25A2.25 2.25 0 0 0 20.25 3H3.75A2.25 2.25 0 0 0 1.5 5.25v13.5A2.25 2.25 0 0 0 3.75 21Z" />
                </svg>
              </button>
            </div>
          </div>

          {/* 3 Bullets */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 justify-center pt-2">
            {[
              { icon: "🎨", text: "Custom pet portrait artwork" },
              { icon: "🐾", text: "100% likeness preserved" },
              { icon: "🖼️", text: "300 DPI print-ready files" },
            ].map((b, i) => (
              <div key={i} className="flex items-center gap-2 justify-center text-gray-500 font-bold text-sm">
                <span className="text-lg">{b.icon}</span>
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── 3 ART STYLE CARDS with floating benefits ── */}
        <div className="relative z-10 max-w-5xl mx-auto mt-16 md:mt-24">

          {/* Floating benefit pills – hidden on small screens */}
          <div className="hidden md:block absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
            {[
              { text: "No Watermark", emoji: "✨", position: "top-[12%] left-0" },
              { text: "Print Ready 300DPI", emoji: "🖨️", position: "top-[30%] right-0" },
              { text: "Instant Download", emoji: "⚡", position: "top-[48%] left-0" },
              { text: "Pet Name Included", emoji: "🐾", position: "top-[66%] right-0" },
              { text: "HD Quality", emoji: "💎", position: "bottom-[18%] left-0" },
              { text: "Signature Added", emoji: "✍️", position: "bottom-[4%] right-0" },
            ].map((b, i) => (
              <div
                key={i}
                className={`absolute ${b.position}`}
                style={{ animation: `float-benefit 3.5s ease-in-out ${i * 0.8}s infinite` }}
              >
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/90 backdrop-blur border border-gray-200 rounded-full shadow-lg text-xs font-bold text-gray-600 whitespace-nowrap">
                  <span>{b.emoji}</span>
                  <span>{b.text}</span>
                </div>
              </div>
            ))}
          </div>

          {/* 3-column style cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-4 md:px-12">
            {[
              {
                emoji: "🎨",
                title: "Watercolor",
                tag: "Free",
                tagColor: "bg-green-100 text-green-700",
                img: "/images/styles/watercolor-cat.jpeg",
                alt: "Custom watercolor pet portrait of a cat with soft brush strokes and natural colors",
              },
              {
                emoji: "👑",
                title: "Royal Watercolor",
                tag: "Premium",
                tagColor: "bg-lavender-100 text-lavender-400",
                img: "/images/styles/royal-watercolor-cat.jpeg",
                alt: "Royal watercolor pet portrait of a cat in regal aristocratic costume",
              },
              {
                emoji: "🖼️",
                title: "Oil Painting",
                tag: "Premium",
                tagColor: "bg-lavender-100 text-lavender-400",
                img: "/images/styles/oil-paint-cat.jpeg",
                alt: "Oil painting pet portrait of a cat with rich textured brush strokes and dramatic lighting",
              },
            ].map((style, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="group relative bg-white rounded-3xl border border-gray-200/60 p-5 shadow-lg hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 text-center space-y-3">
                  <div className="rounded-2xl overflow-hidden aspect-square">
                    <img src={style.img} alt={style.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <h3 className="text-lg font-extrabold text-black">{style.title}</h3>
                  <button
                    onClick={onStart}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-lavender-400 to-lavender-600 text-white font-bold text-sm hover:from-lavender-500 hover:to-lavender-600 transition-all active:scale-95 shadow-lg"
                  >
                    {style.tag === 'Free' ? 'Try Free Now' : 'Get This Style'}
                  </button>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>

        {/* Floating benefit keyframes */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes float-benefit {
            0%, 100% { transform: translateY(0px); opacity: 0.85; }
            50% { transform: translateY(-12px); opacity: 1; }
          }
          @keyframes float-frame {
            0%, 100% { transform: translateY(0px) rotate(var(--r, 0deg)); }
            50% { transform: translateY(-10px) rotate(var(--r, 0deg)); }
          }
        `}} />
      </section>

      {/* ─────────────────────────────────────────────────────
          PROBLEM vs SOLUTION
         ───────────────────────────────────────────────────── */}
      <ProblemVsSolution onStart={onStart} />

      {/* ─────────────────────────────────────────────────────
          SOCIAL PROOF BAR
         ───────────────────────────────────────────────────── */}
      <section className="py-6 bg-white border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap items-center justify-center gap-8 sm:gap-12 text-center">
          <div>
            <div className="text-3xl font-extrabold text-gray-900"><AnimatedCounter target={10847} suffix="+" /></div>
            <div className="text-sm text-gray-500 font-medium mt-1">Portraits Created</div>
          </div>
          <div className="w-px h-10 bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-3xl font-extrabold text-gray-900">4.8<span className="text-yellow-400">/5</span></div>
            <div className="text-sm text-gray-500 font-medium mt-1">Average Rating</div>
          </div>
          <div className="w-px h-10 bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-3xl font-extrabold text-gray-900">&lt;30s</div>
            <div className="text-sm text-gray-500 font-medium mt-1">Delivery Time</div>
          </div>
          <div className="w-px h-10 bg-gray-200 hidden sm:block" />
          <div>
            <div className="text-3xl font-extrabold text-gray-900">300 DPI</div>
            <div className="text-sm text-gray-500 font-medium mt-1">Print Quality</div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          HOW IT WORKS (3 STEPS)
         ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 bg-lavender-100 text-lavender-400 rounded-full text-sm font-bold">Simple as 1-2-3</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              How It Works
            </h2>
            <p className="text-lg text-gray-600">From photo to masterpiece in under 30 seconds.</p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', icon: '📸', title: 'Upload your pet photo', desc: 'Snap a pic or choose from your gallery. Clear, well-lit photos work best.' },
              { step: '02', icon: '🎨', title: 'AI creates your portrait', desc: 'Our AI applies thousands of brushstrokes to transform your photo into art.' },
              { step: '03', icon: '⬇️', title: 'Download & share', desc: 'Get your HD portrait instantly. Print it, frame it, or gift it.' },
            ].map((item, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className="relative group p-8 rounded-3xl bg-gray-50 hover:bg-white border border-gray-100 hover:border-gray-200 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 text-center">
                  <div className="absolute -top-4 -right-2 text-6xl font-black text-gray-100 group-hover:text-lavender-100 transition-colors pointer-events-none select-none">{item.step}</div>
                  <div className="text-5xl mb-6">{item.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute -right-6 top-1/2 -translate-y-1/2 z-10">
                      <svg className="w-6 h-6 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </div>
                  )}
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          POPULAR STYLES
         ───────────────────────────────────────────────────── */}
      <section id="styles-section" className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 bg-lavender-100 text-lavender-400 rounded-full text-sm font-bold">Choose Your Style</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Popular Portrait Styles
            </h2>
            <p className="text-lg text-gray-600">Every style is designed to make your pet look absolutely stunning.</p>
          </FadeInSection>

          <div className="space-y-16 md:space-y-24">
            {styles.map((style, i) => (
              <FadeInSection key={i} delay={i * 150}>
                <div className={`grid md:grid-cols-2 gap-8 md:gap-16 items-center ${i % 2 === 1 ? 'md:[direction:rtl]' : ''}`}>
                  {/* Image */}
                  <div className={`${i % 2 === 1 ? 'md:[direction:ltr]' : ''}`}>
                    <div className="relative group rounded-3xl overflow-hidden shadow-xl shadow-gray-200/50 border border-gray-100 max-w-sm mx-auto md:max-w-none">
                      <img
                        src={style.img}
                        alt={`${style.title} pet portrait style`}
                        className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-700"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-bold text-gray-900 shadow-sm">{style.badge}</span>
                      </div>
                    </div>
                  </div>
                  {/* Text */}
                  <div className={`space-y-5 ${i % 2 === 1 ? 'md:[direction:ltr]' : ''}`}>
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-lavender-100 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-lavender-400" />
                      <span className="text-xs font-bold text-lavender-400 uppercase tracking-wider">Style {String(i + 1).padStart(2, '0')}</span>
                    </div>
                    <h3 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">{style.title}</h3>
                    <p className="text-gray-600 text-lg leading-relaxed">{style.desc}</p>
                    <button
                      onClick={onStart}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-lavender-400 hover:bg-lavender-500 text-white rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
                    >
                      Try {style.title} Style
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
                    </button>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>

          <FadeInSection className="text-center mt-12">
            <button
              onClick={onStart}
              className="px-8 py-4 bg-lavender-400 hover:bg-lavender-500 text-white rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all active:scale-[0.98] inline-flex items-center gap-3"
            >
              Try It With Your Pet
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </button>
          </FadeInSection>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          BENEFITS (EMOTIONAL TRIGGERS)
         ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 bg-pink-50 text-pink-600 rounded-full text-sm font-bold">Why Pet Owners Love It</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              More Than Just a Picture
            </h2>
          </FadeInSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <FadeInSection key={i} delay={i * 100}>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-50 to-white border border-gray-100 hover:shadow-lg hover:shadow-gray-100 transition-all duration-500 text-center space-y-4">
                  <div className="text-4xl">{b.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900">{b.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{b.desc}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          SOCIAL PROOF / TESTIMONIALS
         ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 bg-yellow-50 text-yellow-700 rounded-full text-sm font-bold">Real Stories, Real Pets</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Pet Owners Can&apos;t Stop Raving
            </h2>
            <p className="text-lg text-gray-600">Join 10,000+ happy pet parents who turned their photos into art.</p>
          </FadeInSection>

          {/* Auto-scrolling testimonial slider */}
          <div className="relative">
            <div className="flex gap-6 animate-scroll-testimonials">
              {[...testimonials, ...testimonials].map((t, i) => (
                <div key={i} className="flex-shrink-0 w-[320px] sm:w-[360px] bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-500 overflow-hidden group">
                  {/* Full pet image */}
                  <div className="relative aspect-square overflow-hidden">
                    <img src={t.img} alt={`${t.pet} custom watercolor pet portrait`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <div className="absolute bottom-3 left-3 flex gap-0.5">
                      {[...Array(t.stars)].map((_, j) => (
                        <svg key={j} className="w-4 h-4 text-yellow-400 fill-current drop-shadow" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                      ))}
                    </div>
                  </div>
                  {/* Content */}
                  <div className="p-5 space-y-3">
                    <p className="text-gray-700 leading-relaxed italic text-sm">&ldquo;{t.text}&rdquo;</p>
                    <div className="pt-2 border-t border-gray-100">
                      <p className="font-bold text-gray-900 text-sm">{t.name}</p>
                      <p className="text-xs text-gray-500">{t.pet}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes scroll-testimonials {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll-testimonials {
            animation: scroll-testimonials 35s linear infinite;
          }
          .animate-scroll-testimonials:hover {
            animation-play-state: paused;
          }
        `}} />
      </section>

      {/* ─────────────────────────────────────────────────────
          PRICING
         ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="inline-block px-4 py-1.5 bg-green-50 text-green-700 rounded-full text-sm font-bold">Simple Pricing</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Pick Your Perfect Plan
            </h2>
            <p className="text-lg text-gray-600">Try it free. Upgrade when you love it.</p>
          </FadeInSection>

          <div className="grid md:grid-cols-3 gap-6 items-start">
            {/* Free */}
            <FadeInSection delay={0}>
              <div className="rounded-3xl bg-gray-50 border border-gray-200 p-8 space-y-6">
                <div>
                  <span className="text-2xl mr-2">🟢</span>
                  <h3 className="text-lg font-bold text-gray-900 inline">Free</h3>
                  <p className="text-sm text-gray-500 mt-1">Hook your heart, not your wallet</p>
                </div>
                <div className="text-4xl font-extrabold text-gray-900">$0</div>
                <ul className="space-y-3">
                  {['1 low-res pet portrait', 'Watermark included', '1 compressed download max', 'Watercolor style only'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                      {f}
                    </li>
                  ))}
                  {['Slower processing (queue delay)', 'No pet name or signature', 'No HD download'].map((f, i) => (
                    <li key={`l-${i}`} className="flex items-start gap-2 text-sm text-gray-400">
                      <svg className="w-5 h-5 text-gray-300 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <button onClick={onStart} className="w-full py-3.5 rounded-xl border-2 border-gray-300 text-gray-700 font-bold hover:bg-gray-100 transition-colors">
                  Try Free
                </button>
              </div>
            </FadeInSection>

            {/* Pro */}
            <FadeInSection delay={150}>
              <div className="rounded-3xl bg-gray-50 border border-gray-200 p-8 space-y-6">
                <div>
                  <span className="text-2xl mr-2">🔵</span>
                  <h3 className="text-lg font-bold text-gray-900 inline">Pro</h3>
                  <p className="text-sm text-gray-500 mt-1">Create beautiful pet portraits anytime</p>
                </div>
                <div>
                  <span className="text-4xl font-extrabold text-gray-900">$19</span>
                  <span className="text-gray-500 text-sm ml-1">/mo</span>
                </div>
                <ul className="space-y-3">
                  {['10 HD downloads / month', 'No watermark', 'Add pet name text', 'Watercolor 🎨 + Royal Watercolor 👑 + Oil 🖼️', 'Faster processing', 'Print-ready exports'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="/pricing" className="block w-full py-3.5 rounded-xl border-2 border-lavender-400 text-lavender-400 font-bold hover:bg-lavender-50 transition-colors text-center">
                  Upgrade to Pro
                </a>
              </div>
            </FadeInSection>

            {/* Bundle - Most Popular */}
            <FadeInSection delay={300}>
              <div className="relative rounded-3xl bg-gradient-to-br from-lavender-400 to-lavender-600 p-8 space-y-6 text-white shadow-2xl shadow-lavender-400/20 md:-mt-4 md:mb-4">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 bg-yellow-400 text-yellow-900 rounded-full text-xs font-black uppercase tracking-wider shadow-lg">Most Popular</span>
                </div>
                <div>
                  <span className="text-2xl mr-2">🟣</span>
                  <h3 className="text-lg font-bold inline">Bundle</h3>
                  <p className="text-sm text-lavender-100 mt-1">Unlock every style. Unlimited creativity.</p>
                </div>
                <div>
                  <span className="text-4xl font-extrabold">$29</span>
                  <span className="text-lavender-100 text-sm ml-1">/mo</span>
                </div>
                <ul className="space-y-3">
                  {['Everything in Pro', '30 downloads / month', 'All export sizes (social + print-ready)', 'Priority rendering', 'Add pet name & signature'].map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/90">
                      <svg className="w-5 h-5 text-teal-300 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a href="/pricing" className="block w-full py-3.5 rounded-xl bg-white text-lavender-400 font-bold hover:bg-lavender-100 transition-colors shadow-lg text-center">
                  Go Bundle
                </a>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          URGENCY & SCARCITY
         ───────────────────────────────────────────────────── */}
      <section className="py-12 bg-gradient-to-r from-lavender-400 to-lavender-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-sm sm:text-base font-bold">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <LiveCounter /> people created portraits today
            </span>
            <span className="hidden sm:block w-px h-6 bg-white/30" />
            <span className="flex items-center gap-2">
              🔥 Limited-time intro pricing
            </span>
            <span className="hidden sm:block w-px h-6 bg-white/30" />
            <span className="flex items-center gap-2">
              ⏳ Offer ends soon
            </span>
          </div>
          <button
            onClick={onStart}
            className="mt-4 px-8 py-3.5 bg-white text-lavender-400 rounded-2xl font-bold shadow-lg hover:shadow-xl hover:bg-lavender-100 transition-all active:scale-[0.98] inline-flex items-center gap-2"
          >
            Grab Your Portrait Now
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
          </button>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          FAQ
         ───────────────────────────────────────────────────── */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FadeInSection className="text-center max-w-2xl mx-auto mb-12 space-y-4">
            <span className="inline-block px-4 py-1.5 bg-gray-100 text-gray-700 rounded-full text-sm font-bold">Got Questions?</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Frequently Asked Questions
            </h2>
          </FadeInSection>

          <FadeInSection>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFAQ === i}
                  onToggle={() => setOpenFAQ(openFAQ === i ? null : i)}
                />
              ))}
            </div>
          </FadeInSection>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────
          FINAL CTA
         ───────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32 bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white relative overflow-hidden">
        {/* Floating paw background */}
        <PawBackground color="text-white/60" />

        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-lavender-400/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-8">
          <FadeInSection>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
              Your Pet Deserves This
            </h2>
          </FadeInSection>
          <FadeInSection delay={100}>
            <p className="text-lg sm:text-xl text-gray-400 max-w-xl mx-auto leading-relaxed">
              One photo. One click. A portrait your family will treasure forever. Don&apos;t wait, create something beautiful today.
            </p>
          </FadeInSection>
          <FadeInSection delay={200}>
            <button
              onClick={onStart}
              className="group px-10 py-5 bg-gradient-to-r from-lavender-400 to-lavender-500 hover:from-lavender-500 hover:to-lavender-600 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-lavender-400/25 hover:shadow-lavender-400/40 transition-all active:scale-[0.98] inline-flex items-center gap-3"
            >
              Create Your Pet Portrait Now
              <svg className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
            </button>
          </FadeInSection>
          <FadeInSection delay={300}>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500 font-medium">
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Free to preview
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Instant delivery
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                Satisfaction guaranteed
              </span>
            </div>
          </FadeInSection>
        </div>
      </section>
    </div>
  );
};
