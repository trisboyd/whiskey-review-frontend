import { useState } from "react";
import type { IReviewInput } from "../types";

interface ReviewFormProps {
  whiskeyId: number;
  onSubmit?: (review: IReviewInput) => void;
  onCancel?: () => void;
}

export default function ReviewForm({
  whiskeyId,
  onSubmit,
  onCancel,
}: ReviewFormProps) {
  const [rating, setRating] = useState<string>("");
  const [title, setTitle] = useState<string>("");
  const [comment, setComment] = useState<string>("");
  const [flavorProfile, setFlavorProfile] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Basic validation
    if (!rating || !comment) {
      alert("Please provide a rating and comment");
      return;
    }

    const ratingNum = parseFloat(rating);
    if (isNaN(ratingNum) || ratingNum < 1 || ratingNum > 10) {
      alert("Rating must be between 1 and 10");
      return;
    }

    // Create review object
    const review: IReviewInput = {
      whiskeyId,
      userId: 1, // Mock user ID for now
      rating: ratingNum,
      title: title.trim() || undefined,
      comment: comment.trim(),
      flavorProfile: flavorProfile.trim() || undefined,
    };

    // Log to console (no API call yet)
    console.log("Review submitted:", review);

    // Call onSubmit if provided
    if (onSubmit) {
      onSubmit(review);
    }

    // Reset form
    setRating("");
    setTitle("");
    setComment("");
    setFlavorProfile("");
  };

  return (
    <div className="bg-gray-800 rounded-lg p-8 border border-gray-700">
      <h2 className="text-2xl font-bold text-white mb-6">Write a Review</h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rating Input */}
        <div>
          <label
            htmlFor="rating"
            className="block text-white font-semibold mb-2"
          >
            Rating <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-4">
            <input
              type="number"
              id="rating"
              min="1"
              max="10"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
              placeholder="7.5"
              className="w-32 px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
              required
            />
            <span className="text-gray-400 text-sm">
              (1-10 scale, e.g., 7.5)
            </span>
          </div>
        </div>

        {/* Title Input */}
        <div>
          <label
            htmlFor="title"
            className="block text-white font-semibold mb-2"
          >
            Review Title{" "}
            <span className="text-gray-500 text-sm font-normal">
              (optional)
            </span>
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Smooth and complex"
            maxLength={100}
            className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600"
          />
        </div>

        {/* Comment Textarea */}
        <div>
          <label
            htmlFor="comment"
            className="block text-white font-semibold mb-2"
          >
            Your Review <span className="text-red-500">*</span>
          </label>
          <textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your thoughts about this whiskey..."
            rows={6}
            className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 resize-vertical"
            required
          />
          <p className="text-gray-500 text-sm mt-1">
            {comment.length} characters
          </p>
        </div>

        {/* Flavor Profile Textarea */}
        <div>
          <label
            htmlFor="flavorProfile"
            className="block text-white font-semibold mb-2"
          >
            Flavor Profile{" "}
            <span className="text-gray-500 text-sm font-normal">
              (optional)
            </span>
          </label>
          <textarea
            id="flavorProfile"
            value={flavorProfile}
            onChange={(e) => setFlavorProfile(e.target.value)}
            placeholder="e.g., Nose: vanilla, oak. Palate: caramel, spice. Finish: long, warming."
            rows={4}
            className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-amber-600 focus:ring-1 focus:ring-amber-600 resize-vertical"
          />
        </div>

        {/* Form Actions */}
        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 bg-amber-600 hover:bg-amber-500 px-6 py-3 rounded-lg transition-colors font-semibold text-white"
          >
            Submit Review
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors font-semibold text-white"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
