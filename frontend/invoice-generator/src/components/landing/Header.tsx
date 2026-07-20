import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Menu, X } from "lucide-react";
import ProfileDropDown from "../layouts/ProfileDropDown";

const Header = () => {
  const [isSrolled, setIsScrolled] = useState(false);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isAuthenticated = true;
  const user = { name: "Atif", email: "helloiamatif@gmail.com", avatar: "" };
  const logout = () => {};

  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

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
        <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between lg:h-20">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-blue-900">
                <FileText className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                AI Invoice App
              </span>
            </div>
            <div className="hidden lg:flex lg:items-center lg:space-x-8">
              <a
                href="#features"
                className="relative font-medium text-gray-900 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-black after:transition-all hover:after:w-full"
              >
                Features
              </a>
              <a
                href="#testimonials"
                className="relative font-medium text-gray-900 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-black after:transition-all hover:after:w-full"
              >
                Testimonials
              </a>
              <a
                href="#faq"
                className="relative font-medium text-gray-900 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-black after:transition-all hover:after:w-full"
              >
                FAQ
              </a>
            </div>
            <div className="hidden items-center space-x-4 lg:flex">
              {isAuthenticated ? (
                <ProfileDropDown
                  isOpen={profileDropdownOpen}
                  onToggle={(e) => {
                    e.stopPropagation();
                    setProfileDropdownOpen(!profileDropdownOpen);
                  }}
                  avatar={user?.avatar || ""}
                  companyName={user?.name || ""}
                  email={user?.email || ""}
                  onLogut={logout}
                />
              ) : (
                <>
                  <Link
                    to="/login"
                    className="font-medium text-black transition-colors duration-200 hover:text-gray-900"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    className="rounded-lg bg-linear-to-r from-blue-950 to-blue-900 px-6 py-2.5 font-medium text-white transition-all duration-200 hover:scale-105 hover:bg-gray-800 hover:shadow-lg"
                  >
                    Signup
                  </Link>
                </>
              )}
            </div>
            <div className="lg:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="cursor-pointer rounded-lg p-2 text-gray-600 transition-colors duration-300 hover:bg-gray-100 hover:text-gray-900"
              >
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
