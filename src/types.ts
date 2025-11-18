// Core data model interfaces for the Whiskey Review App

/**
 * Union type for whiskey types
 */
export type WhiskeyType =
  | "bourbon"
  | "scotch"
  | "rye"
  | "irish"
  | "japanese"
  | "canadian"
  | "tennessee"
  | "single_malt"
  | "blended"
  | "other";

/**
 * Whiskey interface
 * Represents a whiskey product from a specific distillery
 */
export interface IWhiskey {
  id: number;
  name: string;
  distilleryId: number;
  type: WhiskeyType;
  age: number | null; // Years aged, null for non-age-statement whiskeys
  abv: number; // Alcohol by volume percentage
  description: string | null;
  averageRating: number; // Calculated from reviews, 1-10 scale
  reviewCount: number; // Denormalized for performance
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Distillery interface
 * Represents a whiskey distillery
 */
export interface IDistillery {
  id: number;
  name: string;
  city: string;
  country: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * User interface
 * Represents a user of the application
 */
export interface IUser {
  id: number;
  displayName: string;
  email: string;
  passwordHash: string;
  joinedAt: Date;
  lastLoginAt: Date | null;
}

/**
 * Review interface
 * Represents a user's review of a whiskey
 */
export interface IReview {
  id: number;
  whiskeyId: number;
  userId: number;
  rating: number; // 1-10 scale with 1 decimal point precision (e.g., 7.5)
  title: string | null;
  comment: string;
  flavorProfile: string | null;
  helpfulCount: number;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Input type for creating a new review
 * Used for form submissions
 */
export interface IReviewInput {
  whiskeyId: number;
  userId: number;
  rating: number;
  title?: string;
  comment: string;
  flavorProfile?: string;
}

/**
 * Extended Whiskey interface with populated distillery data
 * Used for detailed views where we join whiskey with its distillery
 */
export interface IWhiskeyWithDistillery extends IWhiskey {
  distillery: IDistillery;
}

/**
 * Extended Review interface with populated user data
 * Used for displaying reviews with user information
 */
export interface IReviewWithUser extends IReview {
  user: Pick<IUser, "id" | "displayName">;
}
