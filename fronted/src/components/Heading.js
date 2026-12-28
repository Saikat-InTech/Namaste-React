import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const linkClass = ({ isActive }) =>
  `text-sm ${isActive ? "font-bold text-[#173d2d]" : "text-slate-600 hover:text-[#173d2d]"}`;

const Heading = () => {
  const { itemCount } = useCart();

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3 lg:px-8">
        <Link to="/" className="font-bold text-[#173d2d]">Namaste Eats</Link>

        <nav className="flex flex-wrap items-center gap-4" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/menu/596698" className={linkClass}>Menu</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
          <Link to="/cart" className="text-sm text-slate-600 hover:text-[#173d2d]" aria-label={`Cart, ${itemCount} items`}>
            Cart ({itemCount})
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Heading;
