import { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostBySlug, clearCurrentPost } from '../store/postsSlice';
import { motion } from 'framer-motion';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import { format } from 'date-fns';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import CommentSection from '../components/CommentSection';
import LoadingSpinner from '../components/LoadingSpinner';

const PostDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentPost, loading, error } = useSelector((state) => state.posts);

  useEffect(() => {
    if (slug) {
      dispatch(fetchPostBySlug(slug));
    }
    return () => {
      dispatch(clearCurrentPost());
    };
  }, [dispatch, slug]);

  if (loading) {
    return <div className="max-w-3xl mx-auto px-6 pt-16"><LoadingSpinner label="Loading..." /></div>;
  }

  if (error || !currentPost) {
    return (
      <div className="max-w-xl mx-auto px-6 pt-20 text-center">
        <div className="text-5xl mb-4 opacity-40">—</div>
        <h2 className="text-3xl text-white mb-3 tracking-tight">This piece is no longer here</h2>
        <p className="text-[#a1a1aa] mb-8">It may have been removed, or perhaps it was never finished.</p>
        <Link to="/blog" className="btn-secondary">Back to the Journal</Link>
      </div>
    );
  }

  const date = currentPost.publishedAt
    ? format(new Date(currentPost.publishedAt), 'MMMM dd, yyyy')
    : 'Unpublished';

  const readTime = currentPost.readTime || 5;

  return (
    <div className="max-w-3xl mx-auto px-6 pt-12 pb-20">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm mb-8 text-[#8f8ba6] hover:text-[#c5a46e] group"
      >
        <ArrowLeft className="group-hover:-translate-x-0.5 transition" size={17} /> Back
      </button>

      <div className="mb-4 flex items-center gap-3 text-xs">
        <span className="px-3.5 py-1 rounded-full border border-[#c5a46e]/40 text-[#c5a46e] tracking-wider">
          {currentPost.category || 'Reflections'}
        </span>
        <div className="text-[#6b6880] flex items-center gap-4">
          <span className="flex items-center gap-1.5"><Calendar size={14} />{date}</span>
          <span className="flex items-center gap-1.5"><Clock size={14} />{readTime} min read</span>
        </div>
      </div>

      <h1 className="font-serif text-white text-[52px] md:text-[62px] leading-[.96] tracking-[-2.6px] mb-6 pr-2">
        {currentPost.title}
      </h1>

      {currentPost.excerpt && (
        <p className="text-2xl text-[#c3bfd9] tracking-tight max-w-2xl mb-12">{currentPost.excerpt}</p>
      )}

      {/* Cosmic visual divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#2a2a3d] to-transparent my-9" />

      {/* Article */}
      <motion.article 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="article-content prose prose-invert max-w-none prose-p:text-[#c8c5d8] prose-strong:text-white prose-em:text-[#d1cee1]"
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {currentPost.content}
        </ReactMarkdown>
      </motion.article>

      {/* Tags */}
      {currentPost.tags?.length > 0 && (
        <div className="flex items-center gap-2 flex-wrap mt-12 text-xs">
          <Tag size={15} className="text-[#c5a46e]" />
          {currentPost.tags.map((tag, i) => (
            <span key={i} className="px-3 py-1 rounded-full border border-[#2a2a3d]">{tag}</span>
          ))}
        </div>
      )}

      <div className="h-px bg-[#2a2a3d] my-14" />

      <CommentSection 
        postId={currentPost._id} 
        comments={currentPost.comments || []} 
      />

      <div className="mt-16 pt-10 border-t border-[#252529] text-center">
        <Link to="/blog" className="text-sm text-[#14b8a6] hover:underline">← Back to the journal</Link>
      </div>
    </div>
  );
};

export default PostDetail;
