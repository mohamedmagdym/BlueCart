import { Link } from "react-router-dom";
import Logo from "../assets/logo.png";

export default function Nav() {
  return (
    <div className="bg-gradient-to-r from-blue-700/90 to-cyan-950/90 backdrop-blur-md shadow-2xl sticky top-0 z-50">
      <div className="max-w-[80%] mx-auto flex items-center justify-between py-1 sm:py-3">
        {/* Logo */}
        <div className="cursor-pointer group">
          <img
            src={Logo}
            alt="Logo"
            className="h-16 sm:h-20 w-auto transition-all duration-300 group-hover:scale-110 group-hover:rotate-1"
          />
        </div>

        {/* Links */}
        <div className="links">
          <ul className="flex gap-6 sm:gap-10 text-white font-semibold text-lg">
            {[
              { to: "/", label: "Home" },
              { to: "products", label: "Products" },
              { to: "about", label: "About us" },
              { to: "contact", label: "Contact" },
            ].map((item, i) => (
              <li key={i} className="relative group">
                <Link
                  to={item.to}
                  className="transition-all duration-300 group-hover:text-cyan-300"
                >
                  {item.label}
                </Link>

                <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-cyan-400 rounded-full transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
