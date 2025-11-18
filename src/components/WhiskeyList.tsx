import { Link } from "react-router-dom";
import { getWhiskeysWithDistillery } from "../mockData";

export default function WhiskeyList() {
  const whiskeys = getWhiskeysWithDistillery();

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Browse Whiskeys</h2>
        <p className="text-gray-400">
          Discover and review your favorite whiskeys from around the world
        </p>
      </div>

      {/* Whiskey Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {whiskeys.map((whiskey) => (
          <Link
            key={whiskey.id}
            to={`/whiskey/${whiskey.id}`}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-200 border border-gray-700 hover:border-amber-600"
          >
            {/* Card Content */}
            <div className="p-6">
              {/* Whiskey Type Badge */}
              <div className="mb-3">
                <span className="inline-block px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-950 rounded-full uppercase">
                  {whiskey.type}
                </span>
              </div>

              {/* Whiskey Name */}
              <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
                {whiskey.name}
              </h3>

              {/* Distillery Info */}
              <div className="text-gray-400 text-sm mb-4">
                {whiskey.distillery.name}, {whiskey.distillery.country}
              </div>

              {/* Additional Info */}
              <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                {whiskey.age && (
                  <span className="flex items-center">
                    <span className="font-semibold text-gray-300">
                      {whiskey.age} years
                    </span>
                  </span>
                )}
                <span className="flex items-center">
                  <span className="font-semibold text-gray-300">
                    {whiskey.abv}% ABV
                  </span>
                </span>
              </div>

              {/* Rating and Review Count */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-700">
                <div className="flex items-center text-sm">
                  <span className="text-gray-400">Average Rating:</span>
                  <span className="text-lg font-bold text-white ml-2">
                    {whiskey.averageRating.toFixed(1)}
                  </span>
                </div>
                <div className="text-gray-400 text-sm">
                  {whiskey.reviewCount}{" "}
                  {whiskey.reviewCount === 1 ? "review" : "reviews"}
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
