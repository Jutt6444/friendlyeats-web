// Deterministic data shaped like what src/lib/firebase/firestore.js returns
// to the pages after converting Firestore documents to plain objects.

import { randomData } from "@/src/lib/randomData.js";

const DAY_MS = 24 * 60 * 60 * 1000;
const BASE_TIME = Date.UTC(2024, 0, 1);

export function makeRestaurants(count) {
  const restaurants = [];
  for (let i = 0; i < count; i++) {
    const numRatings = i % 12;
    const sumRating = numRatings * ((i % 5) + 1);
    restaurants.push({
      id: `restaurant-${i}`,
      name: randomData.restaurantNames[i % randomData.restaurantNames.length],
      category:
        randomData.restaurantCategories[
          i % randomData.restaurantCategories.length
        ],
      city: randomData.restaurantCities[i % randomData.restaurantCities.length],
      price: (i % 4) + 1,
      numRatings,
      sumRating,
      avgRating: numRatings ? sumRating / numRatings : 0,
      photo: `https://storage.googleapis.com/firestorequickstarts.appspot.com/food_${(i % 22) + 1}.png`,
      timestamp: new Date(BASE_TIME - (i % 60) * DAY_MS),
    });
  }
  return restaurants;
}

export function makeReviews(count) {
  const reviews = [];
  for (let i = 0; i < count; i++) {
    const review =
      randomData.restaurantReviews[i % randomData.restaurantReviews.length];
    reviews.push({
      id: `review-${i}`,
      rating: review.rating,
      text: review.text,
      userId: `user-${i % 7}`,
      timestamp: new Date(BASE_TIME + (i % 19) * DAY_MS),
    });
  }
  return reviews;
}

// Mulberry32: a small seeded PRNG, so code that calls Math.random does the
// same work on every run.
export function seededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
