"use client";
// ============================================================
// components/hotel/HotelReviews.tsx
// ============================================================

import { HotelReview } from "@/data/hotelTypes";
import { getRatingColor } from "@/data/hotelCatalog";

interface HotelReviewsProps {
    reviews: HotelReview[];
    overallRating: number;
    ratingLabel: string;
    reviewCount: number;
}

const SCORE_CATEGORIES = [
    { label: "Cleanliness", score: 9.2 },
    { label: "Comfort", score: 8.8 },
    { label: "Location", score: 9.5 },
    { label: "Facilities", score: 8.4 },
    { label: "Staff", score: 9.6 },
    { label: "Value for money", score: 8.7 },
    { label: "WiFi connection", score: 8.1 },
];

export default function HotelReviews({
    reviews,
    overallRating,
    ratingLabel,
    reviewCount,
}: HotelReviewsProps) {
    return (
        <section id="reviews">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Reviews</h2>

            {/* Overall score + category breakdown */}
            <div className="flex gap-8 mb-6">
                {/* Big score */}
                <div className="flex-shrink-0 text-center">
                    <div className="text-4xl font-black text-gray-900">
                        {overallRating.toFixed(1)}
                    </div>
                    <div className="text-sm font-semibold text-gray-600">{ratingLabel}</div>
                    <div className="text-xs text-gray-400">{reviewCount.toLocaleString()} reviews</div>
                </div>

                {/* Category scores */}
                <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-2">
                    {SCORE_CATEGORIES.map(({ label, score }) => (
                        <div key={label}>
                            <div className="flex justify-between mb-0.5">
                                <span className="text-xs text-gray-600">{label}</span>
                                <span className="text-xs font-semibold text-gray-700">{score.toFixed(1)}</span>
                            </div>
                            <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-blue-500 rounded-full"
                                    style={{ width: `${(score / 10) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Individual reviews */}
            {reviews.length === 0 ? (
                <p className="text-gray-400 text-sm">No reviews yet.</p>
            ) : (
                <div className="space-y-4">
                    {reviews.map((review) => (
                        <div key={review.id} className="border border-gray-100 rounded-xl p-4">
                            <div className="flex items-start justify-between">
                                <div>
                                    <p className="font-semibold text-gray-800 text-sm">{review.title}</p>
                                    <p className="text-xs text-gray-500 mt-0.5">
                                        {review.author} · {review.date}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-gray-500">{review.category}</span>
                                    <span className={`${getRatingColor(review.rating)} text-white text-sm font-bold px-2 py-1 rounded-lg`}>
                                        {review.rating.toFixed(1)}
                                    </span>
                                </div>
                            </div>
                            <p className="text-sm text-gray-600 mt-2 leading-relaxed">{review.content}</p>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}