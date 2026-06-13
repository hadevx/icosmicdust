import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { createPost, fetchPosts } from '../store/postsSlice';
import { closeWriteModal } from '../store/uiSlice';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = ['Reflections', 'Observations', 'Ideas', 'Culture', 'Technology'];

const WritePostModal = () => {
  const dispatch = useDispatch();
  const { isWriteModalOpen } = useSelector((state) => state.ui);
  
  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Reflections',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    dispatch(closeWriteModal());
    // Reset form on close
    setTimeout(() => {
      setForm({ title: '', excerpt: '', content: '', category: 'Reflections' });
    }, 180);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      toast.error('Title and body are required');
      return;
    }

    setIsSubmitting(true);

    const postData = {
      ...form,
      slug: form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') + '-' + Date.now().toString(36).slice(-4),
      publishedAt: new Date().toISOString(),
      readTime: Math.max(4, Math.ceil(form.content.length / 170)),
    };

    try {
      await dispatch(createPost(postData)).unwrap();
      toast.success('Post published to the cosmos');
      dispatch(closeWriteModal());
      
      // Refresh posts list (optimistic in store, but fetch to be accurate)
      dispatch(fetchPosts());
      
      // Reset
      setForm({ title: '', excerpt: '', content: '', category: 'Reflections' });
    } catch (err) {
      toast.error(err || 'Failed to publish. The stars are silent today.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 10 }}
            transition={{ duration: 0.18 }}
            className="modal w-full max-w-2xl glass rounded-3xl overflow-hidden border border-[#2a2a3d]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-5 border-b border-[#2a2a3d]">
              <div>
                <div className="font-semibold tracking-tight text-2xl text-white">Write something</div>
                <div className="text-xs text-[#5f5f65]">A fragment, an observation, or a stray thought</div>
              </div>
              <button onClick={handleClose} className="p-2 rounded-full hover:bg-white/5 transition">
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-5">
              <div>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Title"
                  className="w-full text-2xl font-semibold bg-transparent border-0 px-0 focus:ring-0 placeholder:text-[#5b5874] text-white"
                  maxLength={120}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className="md:col-span-3">
                  <input
                    name="excerpt"
                    value={form.excerpt}
                    onChange={handleChange}
                    placeholder="Short excerpt (optional)"
                    className="w-full px-5 py-3 rounded-2xl text-sm"
                    maxLength={220}
                  />
                </div>
                <div className="md:col-span-2">
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className="w-full px-5 py-3 rounded-2xl text-sm"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <textarea
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  placeholder="Start writing. It doesn't need to be perfect."
                  rows={13}
                  className="w-full px-6 py-5 rounded-2xl text-[15px] leading-relaxed resize-y"
                  required
                />
                <div className="flex justify-between text-xs px-1 pt-1 text-[#5f5c77]">
                  <span>Markdown-ish text is supported in reading view.</span>
                  <span>{form.content.length} chars</span>
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-secondary flex-1"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary flex-1" disabled={isSubmitting}>
                  {isSubmitting ? 'Publishing...' : 'Publish'}
                  <Send size={17} />
                </button>
              </div>
            </form>

            <div className="px-8 pb-7 text-[11px] text-[#57546e] text-center">
              Everything here is public. Write what feels true.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default WritePostModal;
