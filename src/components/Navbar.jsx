import { useState, useEffect } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Initialize dark mode from localStorage or system preference (same logic as your JS snippet)
  const [isDark, setIsDark] = useState(() => {
    if (localStorage.theme === "dark") return true;
    if (
      !("theme" in localStorage) &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    )
      return true;
    return false;
  });

  // Apply/remove the "dark" class on <html> whenever isDark changes
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    }
  }, [isDark]);

  const dark = isDark;

  return (
    <>
      {/* Main Header — bg and text flip based on isDark */}
      <header
        className={`py-7 fixed shadow-md w-full z-50 transition-colors duration-300 ${dark ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Wrapper */}
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <img
                className="size-8 w-8 h-8"
                src="../images/apple-touch-icon.webp"
                alt="Logo"
              />
              <span className="text-xl font-bold">My App</span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:block">
              <ul className="flex space-x-6 items-center">
                <li>
                  <a
                    href="#home"
                    className={`hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className={`hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#services"
                    className={`hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                  >
                    Service
                  </a>
                </li>
                <li>
                  <a
                    href="#contacts"
                    className={`hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setIsDark(!isDark)}
                    className="text-xl"
                    aria-label="Toggle theme"
                  >
                    {dark ? "☀️" : "🌙"}
                  </button>
                </li>
              </ul>
            </nav>

            {/* Mobile Hamburger Button */}
            <div
              className="md:hidden flex flex-col justify-between w-6 h-5 cursor-pointer"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              <span
                className={`block h-0.5 w-full transform transition duration-300 ${dark ? "bg-white" : "bg-black"} ${isOpen ? "rotate-45 translate-y-2" : ""}`}
              />
              <span
                className={`block h-0.5 w-full transition duration-300 ${dark ? "bg-white" : "bg-black"} ${isOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-full transform transition duration-300 ${dark ? "bg-white" : "bg-black"} ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </div>
        </div>

        {isOpen && (
          <ul
            className={`md:hidden shadow-md px-4 py-3 space-y-2 transition-colors duration-300 ${dark ? "bg-gray-900" : "bg-white"}`}
          >
            <li>
              <a
                href="#home"
                className={`block hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                onClick={() => setIsOpen(false)}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={`block hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                onClick={() => setIsOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#services"
                className={`block hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                onClick={() => setIsOpen(false)}
              >
                Service
              </a>
            </li>
            <li>
              <a
                href="#contacts"
                className={`block hover:text-blue-400 ${dark ? "text-gray-200" : "text-gray-700"}`}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
            </li>
            <li>
              <button
                onClick={() => {
                  setIsDark(!isDark);
                  setIsOpen(false);
                }}
                className="text-xl"
                aria-label="Toggle theme"
              >
                {dark ? "☀️" : "🌙"}
              </button>
            </li>
          </ul>
        )}
      </header>
    </>
  );
};

export default Navbar;
