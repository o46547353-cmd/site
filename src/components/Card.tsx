import { Heart, Star } from "lucide-react";
import type { Place } from "../data";
import { useState } from "react";

interface CardProps {
  place: Place;
}

export function Card({ place }: CardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group cursor-pointer flex flex-col gap-4 w-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container 4:5 */}
      <div className="relative w-full aspect-[4/5] rounded-[16px] overflow-hidden bg-gray-100 shadow-sm">
        <img
          src={place.imageUrl}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          loading="lazy"
        />

        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent pointer-events-none transition-opacity duration-300" />

        {/* Top Overlay */}
        <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-start z-10">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium text-base shadow-sm">
            {place.district}
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsFavorite(!isFavorite);
            }}
            className={`p-2 rounded-full backdrop-blur-sm transition-all duration-300 ${
              isFavorite
                ? 'bg-accent text-white shadow-md'
                : 'bg-white/80 text-base hover:bg-white shadow-sm'
            }`}
            aria-label="В избранное"
          >
            <Heart
              size={18}
              className={isFavorite ? "fill-current" : ""}
              strokeWidth={isFavorite ? 2 : 1.5}
            />
          </button>
        </div>

        {/* Mock Slider Dots (visible on hover) */}
        <div className={`absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/50 shadow-sm"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-white/50 shadow-sm"></div>
        </div>
      </div>

      {/* Info Block */}
      <div className="flex flex-col gap-1 px-1">
        <div className="flex justify-between items-start gap-2">
          <h3 className="font-sans font-semibold text-[17px] leading-tight text-base group-hover:text-accent transition-colors duration-200">
            {place.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0 mt-0.5">
            <Star size={14} className="fill-base text-base" />
            <span className="text-sm font-medium text-base">{place.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-[15px] leading-snug text-gray-500 line-clamp-1">
          {place.usp}
        </p>

        <div className="text-[15px] font-medium text-base mt-1">
          {place.priceIndex}
        </div>
      </div>
    </div>
  );
}
