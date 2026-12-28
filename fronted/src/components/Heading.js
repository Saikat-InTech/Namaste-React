import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const linkClass = ({ isActive }) =>
  `text-sm font-medium transition ${isActive ? "text-[#14704b]" : "text-slate-600 hover:text-[#14704b]"}`;

const Heading = () => {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-30 border-b border-[#e7e5de] bg-[#fbf9f4]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-5 py-4 lg:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="Namaste Eats home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-[#126b49] text-xl text-white">N</span>
          <span className="text-lg font-extrabold tracking-tight text-[#173d2d]">Namaste Eats</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          <NavLink to="/" end className={linkClass}>Home</NavLink>
          <NavLink to="/menu/596698" className={linkClass}>Menu</NavLink>
          <NavLink to="/about" className={linkClass}>About</NavLink>
          <NavLink to="/contact" className={linkClass}>Contact</NavLink>
        </nav>

        <Link
          to="/cart"
          className="relative inline-flex items-center gap-2 rounded-full border border-[#d9ded7] bg-white px-4 py-2.5 text-sm font-semibold text-[#173d2d] shadow-sm transition hover:border-[#14704b]"
          aria-label={`Cart, ${itemCount} items`}>
          <span aria-hidden="true">Bag</span>
          <span>Cart</span>
          <span className="grid min-w-6 place-items-center rounded-full bg-[#f2a23a] px-1.5 py-0.5 text-xs font-bold text-[#253528]">
            {itemCount}
          </span>
        </Link>
      </div>
    </header>
  );
};

export default Heading;
