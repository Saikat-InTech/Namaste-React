import { Link, useLocation, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { CARD_LOGO_URL } from "../util/constant";
import { mock_data } from "../util/mock_data";

const MenuCard = () => {
  const { resid } = useParams();
  const location = useLocation();
  const restaurantName =
    location.state?.restaurantName || "Neighbourhood Kitchen";
  const { items, addItem } = useCart();
  const menuItems = mock_data.card.card.itemCards.map(({ card }) => card.info);

  return (
    <main className="mx-auto max-w-7xl px-5 py-8 lg:px-8 lg:py-12">
      <div className="mb-8 rounded-[1.75rem] bg-[#173d2d] px-6 py-8 text-white sm:px-9 sm:py-10">
        <Link
          to="/"
          className="text-sm font-semibold text-white/70 hover:text-white">
          ← Back to restaurants
        </Link>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f0b763]">
              Restaurant menu
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {restaurantName}
            </h1>
            <p className="mt-2 text-sm text-white/70">
              Freshly prepared favourites, made for sharing.
            </p>
          </div>
          <Link
            to="/cart"
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#173d2d] transition hover:bg-[#f8e7c8]">
            View cart
          </Link>
        </div>
      </div>

      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#49825e]">
            The good stuff
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#173d2d]">
            Recommended
          </h2>
        </div>
        <span className="text-sm text-slate-500">
          {menuItems.length} dishes
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {menuItems.map((item) => {
          const quantity =
            items.find((cartItem) => cartItem.id === item.id)?.quantity || 0;
          const price = item.finalPrice || item.price || item.defaultPrice || 0;
          return (
            <article
              key={item.id}
              className="flex min-h-52 gap-4 rounded-[1.4rem] border border-[#e7e5dc] bg-white p-4 shadow-[0_8px_28px_rgba(35,45,38,0.04)] transition hover:border-[#b6c9b7] hover:shadow-md sm:p-5">
              <div className="min-w-0 flex-1 py-1">
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className={`grid h-4 w-4 place-items-center rounded border ${item.isVeg ? "border-[#3d9a61]" : "border-[#dc6a57]"}`}>
                    <span
                      className={`h-2 w-2 rounded-full ${item.isVeg ? "bg-[#3d9a61]" : "bg-[#dc6a57]"}`}
                    />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {item.category || (item.isVeg ? "Veg" : "Dish")}
                  </span>
                </div>
                <h3 className="line-clamp-2 text-base font-bold leading-6 text-[#173d2d]">
                  {item.name}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-5 text-slate-500">
                  {item.description ||
                    "Freshly prepared with quality ingredients."}
                </p>
                <p className="mt-3 font-bold text-[#263c2f]">
                  ₹{(price / 100).toFixed(0)}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        id: item.id,
                        name: item.name,
                        price,
                        imageId: item.imageId,
                        description: item.description,
                      })
                    }
                    className="rounded-lg border border-[#3f8559] px-4 py-2 text-xs font-extrabold uppercase tracking-wide text-[#277047] transition hover:bg-[#edf5ee]">
                    {quantity ? "Add another" : "Add"}
                  </button>
                  {quantity > 0 && (
                    <span className="text-xs font-semibold text-[#277047]">
                      {quantity} in cart
                    </span>
                  )}
                </div>
              </div>
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl bg-[#f1efe9] sm:h-36 sm:w-36">
                {item.imageId && (
                  <img
                    src={`${CARD_LOGO_URL}${item.imageId}`}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                )}
                {quantity > 0 && (
                  <span className="absolute right-2 top-2 rounded-full bg-[#173d2d] px-2.5 py-1 text-xs font-bold text-white">
                    Added
                  </span>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-8 text-center text-xs text-slate-400">
        Menu for restaurant {resid}
      </p>
    </main>
  );
};

export default MenuCard;
