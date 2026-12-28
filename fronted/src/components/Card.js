import { Link } from "react-router-dom";
import { CARD_LOGO_URL } from "../util/constant";

const Card = ({ data }) => {
  const { id, name, cuisines = [], avgRating, cloudinaryImageId, costForTwo, sla } = data.info;

  return (
    <Link
      to={`/menu/${id}`}
      state={{ restaurantName: name }}
      className="group block overflow-hidden rounded-[1.4rem] border border-[#e8e5dc] bg-white shadow-[0_8px_28px_rgba(35,45,38,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(35,45,38,0.12)]">
      <div className="relative h-48 overflow-hidden bg-[#f0eee7]">
        {cloudinaryImageId && (
          <img
            src={`${CARD_LOGO_URL}${cloudinaryImageId}`}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        )}
        {avgRating && (
          <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#215b3e] shadow-sm">
            ★ {avgRating}
          </span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm">
          {sla?.slaString || "30–40 min"}
        </span>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-1 text-lg font-bold text-[#173d2d]">{name}</h3>
          <span className="shrink-0 text-xs font-medium text-slate-500">{costForTwo || "Popular"}</span>
        </div>
        <p className="mt-1 min-h-10 line-clamp-2 text-sm leading-5 text-slate-500">
          {cuisines.join(" · ") || "Freshly prepared favourites"}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#14704b]">
          To buy <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
};

export default Card;
