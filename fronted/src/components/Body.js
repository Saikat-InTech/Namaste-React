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
      <section className="border-b px-5 py-4">
        <div className="mx-auto max-w-5xl">
          <label className="flex w-full max-w-xl items-center gap-2">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search restaurants or cuisines"
              className="min-w-0 flex-1 border p-2"
              aria-label="Search restaurants or cuisines"
            />
            <a
              href="#restaurants"
              className="border px-4 py-2">
              Find food
            </a>
          </label>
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

    </main>
  );
};

export default Body;
