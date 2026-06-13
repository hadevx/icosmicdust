import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../store/postsSlice';
import { setSearchTerm, setActiveCategory, setSortBy, resetFilters } from '../store/uiSlice';
import PostCard from '../components/PostCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { Search, X } from 'lucide-react';

const CATEGORIES = ['All', 'Reflections', 'Observations', 'Ideas', 'Culture', 'Technology'];

const Blog = () => {
  const dispatch = useDispatch();
  const { items: posts, loading } = useSelector((state) => state.posts);
  const { searchTerm, activeCategory, sortBy } = useSelector((state) => state.ui);

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  // Client-side filter + sort (also supports backend query but we enhance here)
  const filteredPosts = useMemo(() => {
    let result = [...posts];

    // Search
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.title?.toLowerCase().includes(q) ||
          p.excerpt?.toLowerCase().includes(q) ||
          p.content?.toLowerCase().includes(q)
      );
    }

    // Category
    if (activeCategory !== 'All') {
      result = result.filter((p) => p.category === activeCategory);
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.publishedAt || 0);
      const dateB = new Date(b.publishedAt || 0);
      if (sortBy === 'newest') return dateB - dateA;
      if (sortBy === 'oldest') return dateA - dateB;
      // title
      return (a.title || '').localeCompare(b.title || '');
    });

    return result;
  }, [posts, searchTerm, activeCategory, sortBy]);

  const handleCategoryClick = (cat) => {
    dispatch(setActiveCategory(cat));
  };

  const clearFilters = () => {
    dispatch(resetFilters());
  };

  return (
    <div className="max-w-6xl mx-auto px-6 pt-12 pb-24">
      <div className="mb-10">
        <div className="uppercase tracking-[3.5px] text-xs text-[#14b8a6] mb-2">ARCHIVE</div>
        <h1 className="display text-white text-6xl tracking-[-1.6px]">The Journal</h1>
        <p className="mt-3 text-[#a1a1aa] max-w-md">Everything that felt worth keeping. Browse freely.</p>
      </div>

      {/* Filters */}
      <div className="glass sticky top-[79px] z-40 rounded-2xl p-5 mb-9 flex flex-col lg:flex-row gap-4 items-start lg:items-center border border-[#2a2a3d]">
        {/* Search */}
        <div className="relative flex-1 w-full">
          <Search className="absolute left-5 top-3.5 text-[#6b6880]" size={19} />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => dispatch(setSearchTerm(e.target.value))}
            placeholder="Search titles, ideas, and fragments..."
            className="w-full pl-12 py-3 rounded-2xl text-sm"
          />
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`category-pill border border-[#2a2a3d] ${activeCategory === cat ? 'active' : 'hover:border-[#c5a46e] hover:text-[#c5a46e]'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <select
            value={sortBy}
            onChange={(e) => dispatch(setSortBy(e.target.value))}
            className="text-sm px-4 py-2.5 rounded-2xl cursor-pointer"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="title">A–Z</option>
          </select>

          {(searchTerm || activeCategory !== 'All') && (
            <button onClick={clearFilters} className="text-xs flex items-center gap-1.5 text-[#c5a46e] hover:underline">
              <X size={14} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <LoadingSpinner label="Loading entries..." />
      ) : filteredPosts.length > 0 ? (
        <>
          <div className="text-sm tracking-widest text-[#5f5c77] mb-5 pl-1">
            {filteredPosts.length} REFLECTION{filteredPosts.length === 1 ? '' : 'S'}
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
            {filteredPosts.map((post, index) => (
              <PostCard key={post._id || post.slug} post={post} index={index} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="mx-auto w-16 h-16 rounded-full border border-[#2a2a3d] flex items-center justify-center mb-4 text-2xl">✧</div>
          <div className="text-lg text-white">Nothing found in this corner of the universe.</div>
          <button onClick={clearFilters} className="mt-5 text-[#c5a46e] text-sm hover:underline">
            Reset search &amp; filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Blog;
