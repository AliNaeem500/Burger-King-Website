import React from "react";

interface Review {
  id: number;
  name: string;
  comment: string;
  rating: number;
}

const reviews: Review[] = [
  {
    id: 1,
    name: "Ali Khan",
    comment: "Best zinger burger ever! Crispy & tasty 😋",
    rating: 5,
  },
  {
    id: 2,
    name: "Sara Ahmed",
    comment: "Fresh, juicy, and delivered on time! ❤️",
    rating: 4,
  },
  {
    id: 3,
    name: "Hamza Sheikh",
    comment: "Bohot maza aya! Highly recommended 🔥",
    rating: 5,
  },
];

export default function Reviews() {
  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-yellow-600">
        Customer Reviews
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-gray-50 p-6 rounded-2xl shadow-md border border-gray-200 hover:shadow-lg transition-all duration-300"
          >
            <h3 className="text-lg font-semibold text-gray-800">{review.name}</h3>
            <p className="text-gray-600 mt-2">{review.comment}</p>
            <div className="mt-3 flex items-center">
              {Array.from({ length: review.rating }).map((_, i) => (
                <span key={i} className="text-yellow-500 text-xl">★</span>
              ))}
              {Array.from({ length: 5 - review.rating }).map((_, i) => (
                <span key={i} className="text-gray-300 text-xl">★</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}