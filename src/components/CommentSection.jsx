import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addComment } from '../store/postsSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageCircle } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

const CommentSection = ({ postId, comments = [] }) => {
  const dispatch = useDispatch();
  const [author, setAuthor] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!author.trim() || !content.trim()) {
      toast.error('Please fill out both name and comment');
      return;
    }

    setIsSubmitting(true);
    try {
      await dispatch(addComment({
        postId,
        comment: { author: author.trim(), content: content.trim() }
      })).unwrap();

      toast.success('Your thought has been added');
      setContent('');
      // Keep author for quick follow-up comments
    } catch (error) {
      toast.error(error || 'Could not post comment');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-14">
      <div className="flex items-center gap-3 mb-8">
        <MessageCircle className="text-[#c5a46e]" />
        <h3 className="font-semibold text-2xl tracking-tight text-white">
          Responses ({comments.length})
        </h3>
      </div>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 mb-10">
        <div className="grid md:grid-cols-3 gap-4">
          <input
            type="text"
            placeholder="Your name or pseudonym"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="md:col-span-1 px-5 py-3 rounded-xl text-sm"
            maxLength={60}
          />
          <div className="md:col-span-2 flex gap-4">
            <textarea
              placeholder="Leave a thought, question, or reply..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={2}
              className="flex-1 px-5 py-3 rounded-xl text-sm resize-y min-h-[54px]"
              maxLength={800}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary self-end h-[54px] px-6 shrink-0"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
        <div className="text-[11px] text-[#5f5f65] mt-3 pl-1">Your words stay here.</div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        <AnimatePresence>
          {comments.length === 0 && (
            <div className="text-center py-9 text-[#616165] italic">
              No responses yet. Say something.
            </div>
          )}

          {comments.slice().reverse().map((comment, index) => (
            <motion.div
              key={comment._id || index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: index * 0.015 }}
              className="comment glass rounded-xl p-6 pl-7"
            >
              <div className="flex items-baseline justify-between mb-2">
                <div className="font-semibold text-white tracking-tight">{comment.author}</div>
                <div className="text-xs text-[#6b6880]">
                  {comment.createdAt ? format(new Date(comment.createdAt), 'MMM d, yyyy') : 'just now'}
                </div>
              </div>
              <p className="text-[#c1bed3] leading-relaxed">{comment.content}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CommentSection;
