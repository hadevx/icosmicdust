import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { fetchPosts } from '../store/postsSlice';
import { openWriteModal } from '../store/uiSlice';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch();
  const { items: posts, loading } = useSelector((state) => state.posts);

  useEffect(() => {
    dispatch(fetchPosts({ limit: 6 }));
  }, [dispatch]);

  const featuredPosts = posts.slice(0, 3);
  const recentPosts = posts.slice(3, 6);

  return (
    <div>
      {/* HERO — Something of everything */}
      <section className="relative pt-16 pb-20 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-block text-[10px] tracking-[3px] text-[#14b8a6] mb-6">EST 2026</div>

          <h1 className="display text-white mb-4 tracking-[-3.2px] text-balance">
            Something of everything.
          </h1>

          <p className="max-w-lg mx-auto text-2xl text-[#a1a1aa] tracking-tight mb-12">
            A personal journal of fragments, questions, and observations.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/blog"
              className="btn-primary px-9 py-3.5 rounded-xl text-sm flex items-center gap-2 group"
            >
              READ THE JOURNAL
              <ArrowRight className="group-hover:translate-x-0.5 transition" size={17} />
            </Link>
            <button
              onClick={() => dispatch(openWriteModal())}
              className="btn-secondary px-8 py-3.5 rounded-xl text-sm flex items-center gap-2"
            >
              WRITE SOMETHING
            </button>
          </div>
        </div>

        {/* Subtle modern abstract particles */}
        <div className="hero-particles">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.div
              key={i}
              className="particle"
              style={{
                left: `${15 + Math.random() * 70}%`,
                top: `${20 + Math.random() * 55}%`,
                width: `${1.5 + Math.random() * 3.5}px`,
                height: `${1.5 + Math.random() * 3.5}px`,
                opacity: 0.3 + Math.random() * 0.5,
              }}
              animate={{
                y: [0, -26 - Math.random() * 18, 0],
                opacity: [0.35, 0.75, 0.35],
              }}
              transition={{
                duration: 7 + Math.random() * 7,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.08,
              }}
            />
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex items-end justify-between mb-9">
          <div>
            <div className="uppercase text-[#14b8a6] text-xs tracking-[3px] mb-1">SELECTED</div>
            <h2 className="text-white text-5xl tracking-[-1.5px]">Featured</h2>
          </div>
          <Link to="/blog" className="hidden sm:flex items-center gap-2 text-sm text-[#14b8a6] hover:text-white group">
            View all <ArrowRight size={16} className="group-hover:translate-x-0.5 transition" />
          </Link>
        </div>

        {loading && featuredPosts.length === 0 ? (
          <LoadingSpinner />
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {featuredPosts.length > 0 ? (
              featuredPosts.map((post, idx) => (
                <PostCard key={post._id || post.slug} post={post} index={idx} />
              ))
            ) : (
              <div className="col-span-3 text-center py-14 text-[#6b6880]">
                No posts yet. Be the first to write one.
              </div>
            )}
          </div>
        )}
      </section>

      {/* QUOTE / TEASER — more modern and personal */}
      <section className="border-y border-[#252529] py-12 bg-[#0c0c0e]">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-[21px] leading-tight tracking-[-0.2px] text-[#c4c4c8]">
            “The things that matter most are often the ones we almost didn’t notice.”
          </p>
          <div className="mt-4 text-xs tracking-widest text-[#5f5f65]">— FROM THE NOTEBOOK</div>
        </div>
      </section>

      {/* RECENT WRITINGS */}
      {recentPosts.length > 0 && (
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <div className="text-[#14b8a6] text-xs tracking-[2px] mb-1">LATEST</div>
              <h3 className="font-semibold text-white text-4xl tracking-[-1px]">Recent entries</h3>
            </div>
            <Link to="/blog" className="text-sm text-[#14b8a6] flex items-center gap-1 hover:underline">
              VIEW ALL <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {recentPosts.map((post, idx) => (
              <PostCard key={post._id || post.slug} post={post} index={idx + 3} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;
