// Mock data for development and testing
import type {
  IWhiskey,
  IDistillery,
  IUser,
  IReview,
  IWhiskeyWithDistillery,
  IReviewWithUser,
} from "./types";

// Mock Distilleries
export const mockDistilleries: IDistillery[] = [
  {
    id: 1,
    name: "Buffalo Trace",
    city: "Frankfort",
    country: "USA",
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2023-01-15"),
  },
  {
    id: 2,
    name: "Laphroaig",
    city: "Port Ellen",
    country: "Scotland",
    createdAt: new Date("2023-01-20"),
    updatedAt: new Date("2023-01-20"),
  },
  {
    id: 3,
    name: "Maker's Mark",
    city: "Loretto",
    country: "USA",
    createdAt: new Date("2023-02-01"),
    updatedAt: new Date("2023-02-01"),
  },
  {
    id: 4,
    name: "Yamazaki",
    city: "Osaka",
    country: "Japan",
    createdAt: new Date("2023-02-10"),
    updatedAt: new Date("2023-02-10"),
  },
  {
    id: 5,
    name: "Jameson",
    city: "Cork",
    country: "Ireland",
    createdAt: new Date("2023-02-15"),
    updatedAt: new Date("2023-02-15"),
  },
  {
    id: 6,
    name: "Bulleit",
    city: "Louisville",
    country: "USA",
    createdAt: new Date("2023-03-01"),
    updatedAt: new Date("2023-03-01"),
  },
];

// Mock Whiskeys
export const mockWhiskeys: IWhiskey[] = [
  {
    id: 1,
    name: "Buffalo Trace Kentucky Straight Bourbon",
    distilleryId: 1,
    type: "bourbon",
    age: null,
    abv: 45.0,
    description:
      "A deep amber color with a complex aroma of vanilla, mint, and molasses. Pleasantly sweet to the taste with notes of brown sugar and spice that give way to oak and leather.",
    averageRating: 8.2,
    reviewCount: 3,
    createdAt: new Date("2023-03-10"),
    updatedAt: new Date("2024-10-15"),
  },
  {
    id: 2,
    name: "Laphroaig 10 Year Old",
    distilleryId: 2,
    type: "scotch",
    age: 10,
    abv: 43.0,
    description:
      "The most richly flavoured of all Scotch whiskies. Full-bodied with a pungent smoky aroma, seaweed-like, medicinal notes with a hint of sweetness.",
    averageRating: 9.1,
    reviewCount: 4,
    createdAt: new Date("2023-03-15"),
    updatedAt: new Date("2024-10-18"),
  },
  {
    id: 3,
    name: "Maker's Mark Bourbon",
    distilleryId: 3,
    type: "bourbon",
    age: null,
    abv: 45.0,
    description:
      "A handmade, small-batch bourbon with a smooth, full flavor and a clean finish. Notes of oak, caramel, and vanilla with a signature red wax seal.",
    averageRating: 7.8,
    reviewCount: 2,
    createdAt: new Date("2023-04-01"),
    updatedAt: new Date("2024-09-20"),
  },
  {
    id: 4,
    name: "Yamazaki 12 Year Old",
    distilleryId: 4,
    type: "japanese",
    age: 12,
    abv: 43.0,
    description:
      "Japan's first single malt whisky. Soft and delicate with peach, pineapple, and grapefruit notes, accented with mizunara (Japanese oak) aromas.",
    averageRating: 9.3,
    reviewCount: 3,
    createdAt: new Date("2023-04-10"),
    updatedAt: new Date("2024-10-10"),
  },
  {
    id: 5,
    name: "Jameson Irish Whiskey",
    distilleryId: 5,
    type: "irish",
    age: null,
    abv: 40.0,
    description:
      "Triple-distilled for smoothness, with notes of vanilla and sherry sweetness. Perfect for sipping or mixing with a light floral fragrance.",
    averageRating: 7.5,
    reviewCount: 2,
    createdAt: new Date("2023-05-01"),
    updatedAt: new Date("2024-08-15"),
  },
  {
    id: 6,
    name: "Bulleit Rye",
    distilleryId: 6,
    type: "rye",
    age: null,
    abv: 45.0,
    description:
      "High rye content with a bold, spicy character. Smooth finish with notes of maple, oak, and nutmeg. Great for cocktails or neat.",
    averageRating: 8.5,
    reviewCount: 2,
    createdAt: new Date("2023-05-15"),
    updatedAt: new Date("2024-10-01"),
  },
];

// Mock Users
export const mockUsers: IUser[] = [
  {
    id: 1,
    displayName: "WhiskeyLover42",
    email: "whiskeylover@example.com",
    passwordHash: "hashed_password_1",
    joinedAt: new Date("2023-01-01"),
    lastLoginAt: new Date("2024-10-20"),
  },
  {
    id: 2,
    displayName: "ScotchConnoisseur",
    email: "scotch@example.com",
    passwordHash: "hashed_password_2",
    joinedAt: new Date("2023-02-15"),
    lastLoginAt: new Date("2024-10-22"),
  },
  {
    id: 3,
    displayName: "BourbonFan",
    email: "bourbon@example.com",
    passwordHash: "hashed_password_3",
    joinedAt: new Date("2023-03-20"),
    lastLoginAt: new Date("2024-10-21"),
  },
  {
    id: 4,
    displayName: "CasualSipper",
    email: "casual@example.com",
    passwordHash: "hashed_password_4",
    joinedAt: new Date("2023-06-10"),
    lastLoginAt: new Date("2024-10-19"),
  },
];

// Mock Reviews
export const mockReviews: IReview[] = [
  // Buffalo Trace reviews
  {
    id: 1,
    whiskeyId: 1,
    userId: 1,
    rating: 8.5,
    title: "Excellent value bourbon",
    comment:
      "This is one of my go-to bourbons. Great balance of sweetness and oak. Perfect for the price point.",
    flavorProfile:
      "Nose: Vanilla, caramel, light oak. Palate: Sweet corn, honey, spice. Finish: Medium length, warm, slightly peppery.",
    helpfulCount: 12,
    createdAt: new Date("2024-08-15"),
    updatedAt: new Date("2024-08-15"),
  },
  {
    id: 2,
    whiskeyId: 1,
    userId: 3,
    rating: 7.5,
    title: "Solid everyday bourbon",
    comment:
      "Good for mixing or sipping. Nothing spectacular but reliable and smooth.",
    flavorProfile: "Sweet with vanilla and caramel, nice oak finish",
    helpfulCount: 5,
    createdAt: new Date("2024-09-10"),
    updatedAt: new Date("2024-09-10"),
  },
  {
    id: 3,
    whiskeyId: 1,
    userId: 4,
    rating: 8.5,
    title: "My first bourbon love",
    comment:
      "This was the bourbon that got me into whiskey. Still love it years later.",
    flavorProfile: null,
    helpfulCount: 8,
    createdAt: new Date("2024-10-15"),
    updatedAt: new Date("2024-10-15"),
  },

  // Laphroaig reviews
  {
    id: 4,
    whiskeyId: 2,
    userId: 2,
    rating: 9.5,
    title: "The king of Islay",
    comment:
      "Incredible peat smoke and medicinal character. This is what scotch should be. Not for beginners but absolutely divine for peat lovers.",
    flavorProfile:
      "Nose: Intense peat smoke, seaweed, iodine. Palate: Medicinal, smoky, hint of sweetness. Finish: Long, smoky, warming.",
    helpfulCount: 23,
    createdAt: new Date("2024-07-20"),
    updatedAt: new Date("2024-07-20"),
  },
  {
    id: 5,
    whiskeyId: 2,
    userId: 1,
    rating: 8.5,
    title: "A peat monster",
    comment:
      "Love the intense smokiness. Takes some getting used to but worth it.",
    flavorProfile: "Heavy peat, smoke, brine, slight sweetness underneath",
    helpfulCount: 15,
    createdAt: new Date("2024-09-05"),
    updatedAt: new Date("2024-09-05"),
  },
  {
    id: 6,
    whiskeyId: 2,
    userId: 3,
    rating: 9.0,
    title: "Campfire in a bottle",
    comment:
      "Like drinking liquid campfire smoke. Absolutely love it with a drop of water.",
    flavorProfile: null,
    helpfulCount: 11,
    createdAt: new Date("2024-10-01"),
    updatedAt: new Date("2024-10-01"),
  },
  {
    id: 7,
    whiskeyId: 2,
    userId: 4,
    rating: 9.5,
    title: "My desert island whisky",
    comment:
      "If I could only have one whisky for the rest of my life, this would be it. Complex, bold, unforgettable.",
    flavorProfile:
      "Peat smoke dominates but with layers of sea salt, vanilla, and oak",
    helpfulCount: 19,
    createdAt: new Date("2024-10-18"),
    updatedAt: new Date("2024-10-18"),
  },

  // Maker's Mark reviews
  {
    id: 8,
    whiskeyId: 3,
    userId: 1,
    rating: 7.5,
    title: "Smooth and approachable",
    comment: "Great for beginners. Very smooth with no harsh edges.",
    flavorProfile: "Sweet caramel, vanilla, light oak",
    helpfulCount: 7,
    createdAt: new Date("2024-08-25"),
    updatedAt: new Date("2024-08-25"),
  },
  {
    id: 9,
    whiskeyId: 3,
    userId: 4,
    rating: 8.0,
    title: "Perfect mixer",
    comment: "Makes excellent Old Fashioneds. Smooth enough to sip neat too.",
    flavorProfile: null,
    helpfulCount: 4,
    createdAt: new Date("2024-09-20"),
    updatedAt: new Date("2024-09-20"),
  },

  // Yamazaki reviews
  {
    id: 10,
    whiskeyId: 4,
    userId: 2,
    rating: 9.5,
    title: "Japanese perfection",
    comment:
      "Incredibly refined and delicate. The mizunara oak adds unique character you won't find anywhere else.",
    flavorProfile:
      "Nose: Peach, pineapple, coconut. Palate: Stone fruit, vanilla, Japanese oak spice. Finish: Long, elegant, slightly spicy.",
    helpfulCount: 28,
    createdAt: new Date("2024-08-05"),
    updatedAt: new Date("2024-08-05"),
  },
  {
    id: 11,
    whiskeyId: 4,
    userId: 3,
    rating: 9.0,
    title: "Worth the price",
    comment: "Expensive but every penny is justified. Smooth and complex.",
    flavorProfile:
      "Fruity with tropical notes, subtle spice, incredibly smooth",
    helpfulCount: 16,
    createdAt: new Date("2024-09-15"),
    updatedAt: new Date("2024-09-15"),
  },
  {
    id: 12,
    whiskeyId: 4,
    userId: 1,
    rating: 9.5,
    title: "Best Japanese whisky I've tried",
    comment:
      "The balance and complexity are unmatched. This is world-class whisky.",
    flavorProfile: null,
    helpfulCount: 21,
    createdAt: new Date("2024-10-10"),
    updatedAt: new Date("2024-10-10"),
  },

  // Jameson reviews
  {
    id: 13,
    whiskeyId: 5,
    userId: 4,
    rating: 7.5,
    title: "Reliable Irish whiskey",
    comment: "Smooth and easy drinking. Perfect for casual evenings.",
    flavorProfile: "Light vanilla, honey, subtle fruit",
    helpfulCount: 3,
    createdAt: new Date("2024-07-30"),
    updatedAt: new Date("2024-07-30"),
  },
  {
    id: 14,
    whiskeyId: 5,
    userId: 3,
    rating: 7.5,
    title: "Great for beginners",
    comment:
      "Very approachable with no harsh notes. Good introduction to whiskey.",
    flavorProfile: null,
    helpfulCount: 5,
    createdAt: new Date("2024-08-15"),
    updatedAt: new Date("2024-08-15"),
  },

  // Bulleit Rye reviews
  {
    id: 15,
    whiskeyId: 6,
    userId: 1,
    rating: 8.5,
    title: "Bold and spicy",
    comment:
      "Love the high rye content. Makes amazing Manhattans and great neat too.",
    flavorProfile: "Spicy rye, maple sweetness, oak, black pepper",
    helpfulCount: 9,
    createdAt: new Date("2024-09-25"),
    updatedAt: new Date("2024-09-25"),
  },
  {
    id: 16,
    whiskeyId: 6,
    userId: 2,
    rating: 8.5,
    title: "Rye character done right",
    comment:
      "Fantastic spice profile. One of the best ryes at this price point.",
    flavorProfile: null,
    helpfulCount: 7,
    createdAt: new Date("2024-10-01"),
    updatedAt: new Date("2024-10-01"),
  },
];

// Helper function to get distillery by ID
export const getDistilleryById = (id: number): IDistillery | undefined => {
  return mockDistilleries.find((d) => d.id === id);
};

// Helper function to get user by ID
export const getUserById = (id: number): IUser | undefined => {
  return mockUsers.find((u) => u.id === id);
};

// Helper function to get reviews for a whiskey
export const getReviewsByWhiskeyId = (whiskeyId: number): IReview[] => {
  return mockReviews.filter((r) => r.whiskeyId === whiskeyId);
};

// Helper function to get whiskeys with distillery data
export const getWhiskeysWithDistillery = (): IWhiskeyWithDistillery[] => {
  return mockWhiskeys.map((whiskey) => ({
    ...whiskey,
    distillery: getDistilleryById(whiskey.distilleryId)!,
  }));
};

// Helper function to get reviews with user data
export const getReviewsWithUser = (whiskeyId?: number): IReviewWithUser[] => {
  const reviews = whiskeyId ? getReviewsByWhiskeyId(whiskeyId) : mockReviews;

  return reviews.map((review) => {
    const user = getUserById(review.userId);
    return {
      ...review,
      user: {
        id: user!.id,
        displayName: user!.displayName,
      },
    };
  });
};
