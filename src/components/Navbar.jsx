import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { openWriteModal } from "../store/uiSlice";
import { openLoginModal, logout } from "../store/authSlice";
import { PenTool, Menu, X, LogIn, LogOut } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const location = useLocation();
  const dispatch = useDispatch();
  const { isAdmin } = useSelector((s) => s.auth);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/blog", label: "Blog" },
    { to: "/about", label: "About" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass border-b border-[#2a2a3d]">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          {/*  */}
          <div>
            <div className="font-semibold tracking-[-0.5px] text-2xl text-white group-hover:text-[#14b8a6] transition-colors">
              icosmicdust
            </div>
            {/* <div className="text-[10px] text-[#5f5f65] -mt-1.5 tracking-[1.5px]">JOURNAL</div> */}
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`nav-link ${isActive(link.to) ? "text-[#c5a46e]" : "hover:text-white"}`}>
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          {isAdmin ? (
            <>
              <button
                onClick={() => dispatch(openWriteModal())}
                className="btn-primary text-sm px-5 py-2 rounded-xl">
                <PenTool size={16} />
                Write
              </button>
              <button
                onClick={() => dispatch(logout())}
                title="Sign out"
                className="p-2 rounded-xl border border-[#2a2a3d] text-[#6b6880] hover:text-white hover:border-[#3a3a4d] transition-colors">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <button
              onClick={() => dispatch(openLoginModal())}
              className="flex items-center gap-2 text-sm px-5 py-2 rounded-xl border border-[#2a2a3d] text-[#8b88a0] hover:text-white hover:border-[#3a3a4d] transition-colors">
              <LogIn size={16} />
              Login
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2">
          {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-[#2a2a3d] glass px-6 py-6 flex flex-col gap-4 text-sm">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className={isActive(link.to) ? "text-[#c5a46e]" : ""}>
              {link.label}
            </Link>
          ))}
          {isAdmin ? (
            <>
              <button
                onClick={() => {
                  dispatch(openWriteModal());
                  setIsMobileMenuOpen(false);
                }}
                className="btn-primary text-sm mt-2 rounded-xl">
                <PenTool size={16} /> Write something
              </button>
              <button
                onClick={() => {
                  dispatch(logout());
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 text-sm text-[#6b6880]">
                <LogOut size={16} /> Sign out
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                dispatch(openLoginModal());
                setIsMobileMenuOpen(false);
              }}
              className="flex items-center gap-2 text-sm mt-2">
              <LogIn size={16} /> Admin Login
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
