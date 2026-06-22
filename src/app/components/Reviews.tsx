import { Star, User } from "lucide-react";
import { useState } from "react";

const reviewsData = [
  {
    id: 1,
    name: "Maria Santos",
    rating: 5,
    date: "March 5, 2026",
    comment: "Amazing lechon! The skin was perfectly crispy and the meat was so tender. Delivery was on time and the packaging was excellent. Highly recommend!",
    serviceType: "Delivery",
    platform: "GrabFood"
  },
  {
    id: 2,
    name: "Juan Dela Cruz",
    rating: 5,
    date: "March 3, 2026",
    comment: "Best lechon in town! We ordered the whole lechon for our family reunion and everyone loved it. The flavor was authentic and the quality was top-notch.",
    serviceType: "Pickup",
    platform: "Direct Order"
  },
  {
    id: 3,
    name: "Ana Reyes",
    rating: 4,
    date: "February 28, 2026",
    comment: "Very delicious! The lechon belly was crispy and flavorful. Delivery was fast through Foodpanda. Only wish the portion was a bit bigger.",
    serviceType: "Delivery",
    platform: "Foodpanda"
  },
  {
    id: 4,
    name: "Roberto Garcia",
    rating: 5,
    date: "February 25, 2026",
    comment: "Exceeded expectations! The lechon was fresh, hot, and absolutely delicious. The delivery rider was very professional. Will definitely order again!",
    serviceType: "Delivery",
    platform: "LalaFood"
  },
  {
    id: 5,
    name: "Lisa Mendoza",
    rating: 5,
    date: "February 20, 2026",
    comment: "Perfect for our celebration! Ordered half lechon and it was more than enough. The taste was incredible and customer service was very responsive.",
    serviceType: "Delivery",
    platform: "GrabFood"
  },
  {
    id: 6,
    name: "Carlos Ramos",
    rating: 4,
    date: "February 15, 2026",
    comment: "Great quality lechon! The sisig was especially good. Fast delivery and good value for money. Just wish they had more sauce options.",
    serviceType: "Delivery",
    platform: "Direct Order"
  }
];

export function Reviews() {
  const [filterRating, setFilterRating] = useState<number | null>(null);

  const filteredReviews = filterRating
    ? reviewsData.filter((review) => review.rating === filterRating)
    : reviewsData;

  const averageRating = (
    reviewsData.reduce((acc, review) => acc + review.rating, 0) / reviewsData.length
  ).toFixed(1);

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviewsData.filter((r) => r.rating === rating).length,
    percentage: (reviewsData.filter((r) => r.rating === rating).length / reviewsData.length) * 100
  }));

  return (
    <section id="reviews" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-4">
            Customer <span className="text-yellow-500">Reviews</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            See what our customers say about our food and delivery service
          </p>
        </div>

        {/* Rating Summary */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 border-2 border-yellow-400">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Overall Rating */}
            <div className="text-center">
              <div className="text-6xl font-bold text-yellow-500 mb-2">{averageRating}</div>
              <div className="flex justify-center mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-6 h-6 ${
                      star <= Math.round(parseFloat(averageRating))
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="text-gray-600">Based on {reviewsData.length} reviews</p>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-2">
              {ratingDistribution.map((dist) => (
                <div key={dist.rating} className="flex items-center gap-3">
                  <button
                    onClick={() => setFilterRating(filterRating === dist.rating ? null : dist.rating)}
                    className="flex items-center gap-1 hover:text-yellow-500 transition-colors"
                  >
                    <span className="text-sm font-semibold w-8">{dist.rating}</span>
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  </button>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-yellow-400 h-full transition-all duration-300"
                      style={{ width: `${dist.percentage}%` }}
                    ></div>
                  </div>
                  <span className="text-sm text-gray-600 w-12">{dist.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Info */}
        {filterRating && (
          <div className="mb-6 text-center">
            <span className="inline-block bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-semibold">
              Showing {filterRating}-star reviews
              <button
                onClick={() => setFilterRating(null)}
                className="ml-2 hover:text-red-600"
              >
                ✕
              </button>
            </span>
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 hover:border-yellow-400"
            >
              {/* Reviewer Info */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-black" />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-black">{review.name}</h4>
                  <p className="text-sm text-gray-500">{review.date}</p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-gray-700 mb-4 leading-relaxed">{review.comment}</p>

              {/* Service Info */}
              <div className="flex gap-2 flex-wrap">
                <span className="bg-black text-yellow-400 px-3 py-1 rounded-full text-xs font-semibold">
                  {review.serviceType}
                </span>
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold">
                  {review.platform}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
