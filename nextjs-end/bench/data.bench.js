// Generation of the sample data that the "Add sample restaurants" menu writes
// to Firestore.

import { describe, test } from "vitest";

import { generateFakeRestaurantsAndReviews } from "@/src/lib/fakeRestaurants.js";
import { seededRandom } from "./fixtures.js";

describe("sample data", () => {
  test("generate", async ({ bench }) => {
    const originalRandom = Math.random;
    try {
      await bench("generateFakeRestaurantsAndReviews", async () => {
        // A fixed seed keeps the number of generated reviews, and so the
        // work, the same on every iteration.
        Math.random = seededRandom(42);
        await generateFakeRestaurantsAndReviews();
      }).run();
    } finally {
      Math.random = originalRandom;
    }
  });
});
