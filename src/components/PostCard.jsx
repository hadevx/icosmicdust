import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';

const PostCard = ({ post, index = 0 }) => {
  const formattedDate = post.publishedAt 
    ? format(new Date(post.publishedAt), 'MMM dd, yyyy')
    : 'Recently';

  const readTime = post.readTime || Math.max(3, Math.ceil((post.content?.length || 800) / 180));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.035, 0.25) }}
      className="group"
    >
      <Link to={`/post/${post.slug}`} className="block h-full">
        <div className="post-card rounded-2xl overflow-hidden h-full flex flex-col">
          <div className="p-7 flex flex-col flex-1">
            <div className="flex-1">
              <div className="inline text-[10px] tracking-[1.5px] text-[#14b8a6] mb-3 block">
                {post.category || 'REFLECTIONS'}
              </div>

              <h3 className="font-semibold text-[21px] leading-[1.15] tracking-[-0.25px] text-white mb-3 group-hover:text-[#14b8a6] transition-colors line-clamp-3">
                {post.title}
              </h3>

              <p className="text-[#a1a1aa] text-[15px] line-clamp-3 leading-relaxed">
                {post.excerpt || post.content?.slice(0, 155) + '...'}
              </p>
            </div>

            <div className="flex items-center justify-between pt-7 mt-auto text-xs text-[#64646b]">
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-1.5">
                  <Calendar size={13} /> {formattedDate}
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock size={13} /> {readTime} min
                </div>
              </div>

              <div className="flex items-center gap-1 text-[#14b8a6] group-hover:gap-1.5 transition-all">
                Read <ArrowRight size={15} />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default PostCard;
