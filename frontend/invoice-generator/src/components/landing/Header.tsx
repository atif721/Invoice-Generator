import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";

const Header = () => {
  const [isSrolled, setIsScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAuthenticated = false;
  const user = { name: "Atif", email: "helloiamatif@gmail.com" };
  const logout = () => {};

  const [profileDropDown, setProfileDropDown] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  });

  return (
    <>
      <header
        className={`fixed top-0 w-full bg-gray-100 transition-all duration-300 ${isSrolled ? "bg-white/95 shadow-lg backdrop-blur-sm" : "bg-white"}`}
      >
        <div className="">
          <div className="">
            <div className="">
              <div className="">
                <FileText className="" />
              </div>
              <span className="">AI Invoice App</span>
            </div>
            <div className="">
              <a href="#features" className="">
                Features
              </a>
              <a href="#testimonials" className="">
                Testimonials
              </a>
              <a href="#faq" className="">
                FAQ
              </a>
            </div>
            <div className="">
              <Link to="/login" className="">
                Login
              </Link>
              <Link to="/signup" className="">
                Signup
              </Link>
            </div>
            <div className="">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="">
                {isMenuOpen ? <X className="" /> : <Menu className="" />}
              </button>
            </div>
          </div>
        </div>
      </header>
      ;
    </>
  );
};

export default Header;
