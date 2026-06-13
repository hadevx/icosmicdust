import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Blog from './pages/Blog';
import PostDetail from './pages/PostDetail';
import About from './pages/About';
import WritePostModal from './components/WritePostModal';
import LoginModal from './components/LoginModal';

function App() {
  return (
    <div className="min-h-screen cosmic-bg text-[#c8c5d8]">
      <Navbar />
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/post/:slug" element={<PostDetail />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <WritePostModal />
      <LoginModal />
      
      <footer className="border-t border-[#2a2a3d] py-10 mt-20">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-[#6b6880]">
          © {new Date().getFullYear()} iCosmicDust — Made of stardust, written for the curious.
        </div>
      </footer>
    </div>
  );
}

export default App;
