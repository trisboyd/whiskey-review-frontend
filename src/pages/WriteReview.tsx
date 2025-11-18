import { useParams, Link, useNavigate } from "react-router-dom";
import { mockWhiskeys, getDistilleryById } from "../mockData";
import ReviewForm from "../components/ReviewForm";
import type { IReviewInput } from "../types";

export default function WriteReview() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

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

  const handleSubmit = (review: IReviewInput) => {
    // After submission, navigate back to the whiskey detail page
    navigate(`/whiskey/${whiskey.id}`);
  };

  const handleCancel = () => {
    navigate(`/whiskey/${whiskey.id}`);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back Button */}
      <Link
        to={`/whiskey/${whiskey.id}`}
        className="inline-flex items-center text-amber-400 hover:text-amber-300 mb-6 font-medium"
      >
        ← Back to {whiskey.name}
      </Link>

      {/* Whiskey Info Header */}
      <div className="bg-gray-800 rounded-lg p-6 mb-8 border border-gray-700">
        <div className="mb-2">
          <span className="inline-block px-3 py-1 text-xs font-semibold text-amber-400 bg-amber-950 rounded-full uppercase">
            {whiskey.type}
          </span>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">{whiskey.name}</h1>
        {distillery && (
          <p className="text-gray-400">
            {distillery.name} • {distillery.city}, {distillery.country}
          </p>
        )}
      </div>

      {/* Review Form */}
      <ReviewForm
        whiskeyId={whiskey.id}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
      />
    </div>
  );
}
