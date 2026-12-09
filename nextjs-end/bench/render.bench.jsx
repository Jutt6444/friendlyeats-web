// Server-side rendering of the two pages of the app: the restaurant listings
// (home page) and a restaurant with its reviews. Next.js renders these client
// components to HTML on the server for every request.

import { describe, test, vi } from "vitest";
import { renderToString } from "react-dom/server";
import { AppRouterContext } from "next/dist/shared/lib/app-router-context.shared-runtime";

import RestaurantListings from "@/src/components/RestaurantListings.jsx";
import Restaurant from "@/src/components/Restaurant.jsx";
import ReviewsListClient from "@/src/components/Reviews/ReviewsListClient.jsx";
import renderStars from "@/src/components/Stars.jsx";
import { makeRestaurants, makeReviews } from "./fixtures.js";

// The real module initializes Firebase from the App Hosting environment.
// Server rendering never calls it: the Firestore listeners only start in
// useEffect, which does not run on the server.
vi.mock("@/src/lib/firebase/clientApp.js", () => ({
  firebaseApp: {},
  auth: {},
  db: {},
  storage: {},
}));
vi.mock("@/src/lib/firebase/clientApp", () => ({
  firebaseApp: {},
  auth: {},
  db: {},
  storage: {},
}));

const noop = () => {};
const router = {
  back: noop,
  forward: noop,
  refresh: noop,
  push: noop,
  replace: noop,
  prefetch: noop,
};

function withRouter(element) {
  return (
    <AppRouterContext.Provider value={router}>
      {element}
    </AppRouterContext.Provider>
  );
}

const restaurants20 = makeRestaurants(20);
const restaurants50 = makeRestaurants(50);
const reviews10 = makeReviews(10);
const reviews30 = makeReviews(30);
const restaurant = { ...makeRestaurants(1)[0], numRatings: 100 };
const filters = {
  city: "London",
  category: "Indian",
  price: "$$",
  sort: "Review",
};

describe("restaurant listings page", () => {
  test("render", async ({ bench }) => {
    await bench.compare(
      bench("20 restaurants, no filters", () => {
        renderToString(
          withRouter(
            <RestaurantListings
              initialRestaurants={restaurants20}
              searchParams={{}}
            />
          )
        );
      }),
      bench("50 restaurants, with filters", () => {
        renderToString(
          withRouter(
            <RestaurantListings
              initialRestaurants={restaurants50}
              searchParams={filters}
            />
          )
        );
      })
    );
  });
});

describe("restaurant page", () => {
  test("render", async ({ bench }) => {
    await bench.compare(
      bench("details with 10 reviews", () => {
        renderToString(
          withRouter(
            <>
              <Restaurant
                id={restaurant.id}
                initialRestaurant={restaurant}
                initialUserId=""
              />
              <ReviewsListClient
                initialReviews={reviews10}
                restaurantId={restaurant.id}
                userId=""
              />
            </>
          )
        );
      }),
      bench("reviews list with 30 reviews", () => {
        renderToString(
          <ReviewsListClient
            initialReviews={reviews30}
            restaurantId={restaurant.id}
            userId=""
          />
        );
      })
    );
  });
});

describe("stars", () => {
  test("renderStars", async ({ bench }) => {
    await bench("100 ratings", () => {
      let count = 0;
      for (let i = 0; i < 100; i++) {
        count += renderStars((i % 11) / 2).length;
      }
      return count;
    }).run();
  });
});
