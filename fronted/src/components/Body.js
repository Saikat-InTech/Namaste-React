import { useMemo, useState } from "react";
import useResturant from "../util/useResturant";
import useStatus from "../util/useStatus";
import Card from "./Card";
import Shimmer from "./Shimmer";

const Body = () => {
  const [search, setSearch] = useState("");
  const restaurants = useResturant();
  const online = useStatus();
  const filteredRestaurants = useMemo(
    () =>
      restaurants.filter((restaurant) =>
        restaurant.info.name
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
      ),
    [restaurants, search],
  );

  return (
    <main>
      <section className="mx-auto max-w-5xl px-5 pb-12 pt-9 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="py-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#d7e4d8] bg-[#eef5ec] px-3.5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#286b49]">
            Fresh flavours, close by
          </span>
          <h1 className="mt-6 max-w-2xl text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#173d2d] sm:text-5xl lg:text-6xl">
            Good food, right around the corner.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
            Find neighbourhood favourites, discover something new, and bring a
            little joy to your table.
          </p>

          <label className="mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-[#e1dfd5] bg-white p-2 pl-4 shadow-sm focus-within:border-[#4c9368] focus-within:ring-4 focus-within:ring-[#4c9368]/10">
            <span className="text-lg text-[#347750]" aria-hidden="true">
              ⌕
            </span>
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search restaurants or cuisines"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
              aria-label="Search restaurants or cuisines"
            />
            <a
              href="#restaurants"
              className="rounded-xl bg-[#e98632] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#d87524]">
              Find food
            </a>
          </label>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
            <span>
              <strong className="text-[#173d2d]">4.8/5</strong> average rating
            </span>
            <span className="h-1 w-1 rounded-full bg-[#e98632]" />
            <span>
              <strong className="text-[#173d2d]">30–40 min</strong> average
              delivery
            </span>
          </div>
        </div>
      </section>

      <section
        id="restaurants"
        className="border-t border-[#ebe8df] bg-white/60">
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#49825e]">
                Made for your cravings
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#173d2d]">
                Popular near you
              </h2>
            </div>
            <span className="text-sm text-slate-500">
              Browse local favourites
            </span>
          </div>

          {!online && (
            <p className="mt-6 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
              You’re offline. Reconnect to load restaurants.
            </p>
          )}

          {restaurants.length === 0 ?
            <div className="mt-7">
              <Shimmer />
            </div>
          : filteredRestaurants.length === 0 ?
            <p className="mt-8 rounded-2xl border border-dashed border-[#d8ddd5] p-10 text-center text-slate-500">
              No restaurants match “{search}”. Try another search.
            </p>
          : <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredRestaurants.map((restaurant) => (
                <Card key={restaurant.info.id} data={restaurant} />
              ))}
            </div>
          }
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="flex flex-col gap-3 rounded-[1.6rem] bg-[#f8e7c8] px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#93612c]">
              A warm welcome
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-[#28412f]">
              Good food tastes even better together.
            </h2>
          </div>
          <a
            href="#restaurants"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-[#173d2d] px-5 py-3 text-sm font-bold text-white hover:bg-[#24583e]">
            Explore restaurants <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
};

export default Body;
