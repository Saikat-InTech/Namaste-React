import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Heading = () => {
  const { itemCount } = useCart();

  return (
    <header>
      <div className="flex flex-wrap items-center gap-5 border-b p-3">
        <Link to="/">Namaste Eats</Link>

        <nav
          className="flex flex-1 flex-wrap items-center gap-4"
          aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/menu/596698">Menu</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <Link
            to="/cart"
            className="ml-auto"
            aria-label={`Cart, ${itemCount} items`}>
            Cart ({itemCount})
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Heading;
