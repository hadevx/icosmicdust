import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="max-w-3xl mx-auto px-6 pt-16 pb-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="uppercase tracking-[4px] text-xs text-[#14b8a6]">A PLACE FOR</div>
        <h1 className="display text-white text-[56px] tracking-[-1.5px] mt-1 mb-8">Something of everything.</h1>

        <div className="space-y-6 text-[15.5px] leading-relaxed text-[#c1c1c5] max-w-[62ch]">
          <p>
            iCosmicDust is a small, personal journal. Not a blog about any one thing — 
            more like a drawer where I keep the thoughts that felt worth writing down.
          </p>
          <p>
            Sometimes it's about noticing the ordinary. Sometimes it's about how we spend our days, 
            what we read, what we keep coming back to. The only rule is honesty.
          </p>
          <p>
            The design exists because I wanted a calm, slightly unusual place to put words. 
            Nothing more complicated than that.
          </p>
        </div>

        <div className="my-14 h-px bg-gradient-to-r from-transparent via-[#252529] to-transparent" />

        <div className="mb-5">
          <div className="text-[#14b8a6] tracking-widest text-xs mb-4">BUILT WITH</div>
          <div className="flex flex-wrap gap-x-7 gap-y-1.5 text-sm text-[#a1a1aa]">
            <div>React + Vite</div>
            <div>Tailwind</div>
            <div>Redux Toolkit</div>
            <div>Framer Motion</div>
            <div>Express + MongoDB</div>
          </div>
        </div>

        <div className="mt-8 text-sm text-[#71717a]">
          You can add your own pieces using the <span className="text-[#14b8a6]">Write</span> button. Everything published here is public.
        </div>

        <div className="mt-8">
          <Link to="/blog" className="btn-primary inline-flex px-8 py-2.5 rounded-xl text-sm">Start Reading</Link>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
