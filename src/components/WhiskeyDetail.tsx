import { useParams, Link } from "react-router-dom";
import {
  mockWhiskeys,
  getDistilleryById,
  getReviewsWithUser,
} from "../mockData";

export default function WhiskeyDetail() {
  const { id } = useParams<{ id: string }>();

  // Find the whiskey by ID
  const whiskey = mockWhiskeys.find((w) => w.id === Number(id));

  if (!whiskey) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-white mb-4">
          Whiskey Not Found
        </h2>
        <Link to="/" className="text-amber-400 hover:text-amber-300">
          ← Back to List
        </Link>
      </div>
    );
  }

  const distillery = getDistilleryById(whiskey.distilleryId);
  const reviews = getReviewsWithUser(whiskey.id);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link
        to="/"
        className="inline-flex items-center text-amber-400 hover:text-amber-300 mb-6 font-medium"
      >
        ← Back to List
      </Link>

      {/* Whiskey Header Card */}
      <div className="bg-gray-800 rounded-lg p-8 mb-8 border border-gray-700">
        {/* Type Badge */}
        <div className="mb-4">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-950 rounded-full uppercase">
            {whiskey.type}
          </span>
        </div>

        {/* Whiskey Name */}
        <h1 className="text-4xl font-bold text-white mb-4">{whiskey.name}</h1>

        {/* Distillery Info */}
        {distillery && (
          <p className="text-gray-400 text-lg mb-6">
            {distillery.name} • {distillery.city}, {distillery.country}
          </p>
        )}

        {/* Specs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-6">
          {whiskey.age && (
            <div>
              <p className="text-gray-500 text-sm mb-1">Age</p>
              <p className="text-white font-semibold">{whiskey.age} years</p>
            </div>
          )}
          <div>
            <p className="text-gray-500 text-sm mb-1">ABV</p>
            <p className="text-white font-semibold">{whiskey.abv}%</p>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">Average Rating</p>
            <p className="text-white font-semibold text-lg">
              {whiskey.averageRating.toFixed(1)}
            </p>
          </div>
          <div>
            <p className="text-gray-500 text-sm mb-1">Reviews</p>
            <p className="text-white font-semibold">{whiskey.reviewCount}</p>
          </div>
        </div>

        {/* Description */}
        {whiskey.description && (
          <div className="border-t border-gray-700 pt-6">
            <h2 className="text-lg font-semibold text-white mb-3">
              Description
            </h2>
            <p className="text-gray-300 leading-relaxed">
              {whiskey.description}
            </p>
          </div>
        )}
      </div>

      {/* Reviews Section */}
      <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">
            Reviews ({reviews.length})
          </h2>
          <Link
            to={`/whiskey/${whiskey.id}/review`}
            className="bg-gray-700 hover:bg-gray-600 active:bg-gray-500 px-4 py-2 rounded-lg transition-colors font-medium text-white text-sm border border-gray-600"
          >
            Write a Review
          </Link>
        </div>

        {reviews.length === 0 ? (
          <p className="text-gray-400 text-center py-8">
            No reviews yet. Be the first to review this whiskey!
          </p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="border-b border-gray-700 pb-6 last:border-b-0 last:pb-0"
              >
                {/* Review Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-white font-semibold">
                      {review.user.displayName}
                    </p>
                    <p className="text-gray-500 text-sm">
                      {new Date(review.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span className="text-lg font-bold text-white">
                      {review.rating.toFixed(1)}
                    </span>
                    <span className="text-gray-500 text-sm ml-1">/10</span>
                  </div>
                </div>

                {/* Review Title */}
                {review.title && (
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {review.title}
                  </h3>
                )}

                {/* Review Comment */}
                <p className="text-gray-300 mb-3 leading-relaxed">
                  {review.comment}
                </p>

                {/* Flavor Profile */}
                {review.flavorProfile && (
                  <div className="bg-gray-900 rounded p-4 mb-3">
                    <p className="text-gray-400 text-sm font-semibold mb-1">
                      Flavor Profile
                    </p>
                    <p className="text-gray-300 text-sm italic">
                      {review.flavorProfile}
                    </p>
                  </div>
                )}

                {/* Helpful Count */}
                {review.helpfulCount > 0 && (
                  <div className="flex items-center text-gray-500 text-sm">
                    <span>
                      {review.helpfulCount}{" "}
                      {review.helpfulCount === 1 ? "person" : "people"} found
                      this helpful
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
