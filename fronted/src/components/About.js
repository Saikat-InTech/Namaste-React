import { Link } from "react-router-dom";

const About = () => (
  <main className="mx-auto max-w-5xl px-5 py-12 lg:px-8 lg:py-16">
    <section className="rounded-[1.8rem] bg-[#173d2d] px-6 py-10 text-white sm:px-10 sm:py-14">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f0b763]">
        About Namaste Eats
      </p>
      <h1 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
        Good food brings people together.
      </h1>
      <p className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
        We make it simple to discover neighbourhood restaurants, explore their
        menus, and order the dishes you love. From a quick lunch to dinner with
        friends, Namaste Eats helps bring local favourites to your table.
      </p>
    </section>

    <section
      className="mt-10 grid gap-5 sm:grid-cols-3"
      aria-label="What we care about">
      <article className="rounded-2xl border border-[#e7e5dc] bg-white p-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[#49825e]">
          Discover
        </span>
        <h2 className="mt-2 text-lg font-bold text-[#173d2d]">
          Local favourites
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Find nearby places and browse dishes in one easy menu.
        </p>
      </article>
      <article className="rounded-2xl border border-[#e7e5dc] bg-white p-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[#49825e]">
          Choose
        </span>
        <h2 className="mt-2 text-lg font-bold text-[#173d2d]">
          Order your way
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Add what you want, update your cart, and see your total before
          checkout.
        </p>
      </article>
      <article className="rounded-2xl border border-[#e7e5dc] bg-white p-6">
        <span className="text-xs font-bold uppercase tracking-widest text-[#49825e]">
          Enjoy
        </span>
        <h2 className="mt-2 text-lg font-bold text-[#173d2d]">
          A little more joy
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Good meals make everyday moments feel special. We help you find yours.
        </p>
      </article>
    </section>

    <div className="mt-9 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#f8e7c8] px-6 py-5">
      <p className="font-bold text-[#28412f]">
        Ready to find something delicious?
      </p>
      <Link
        to="/"
        className="rounded-xl bg-[#173d2d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#24583e]">
        Explore restaurants
      </Link>
    </div>
  </main>
);

export default About;
