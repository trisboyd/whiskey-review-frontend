# Data Model for Whiskey Review App

## Whiskey

- **id**: integer (unique identifier)
- **name**: string (required)
- **distilleryId**: integer (foreign key, required)
- **type**: enum (bourbon, scotch, rye, irish, japanese, canadian, etc.)
- **age**: number | null (years aged, optional as some are non-age-statement)
- **abv**: number (alcohol by volume percentage)
- **description**: string (tasting notes, background info)
- **averageRating**: number (calculated from reviews, 1-10 scale)
- **reviewCount**: number (denormalized for performance)
- **createdAt**: timestamp
- **updatedAt**: timestamp

## Distillery

- **id**: integer (unique identifier)
- **name**: string (required)
- **city**: string (required)
- **country**: string (required)
- **createdAt**: timestamp
- **updatedAt**: timestamp

## User

- **id**: integer (unique identifier)
- **displayName**: string (required)
- **email**: string (required, unique)
- **passwordHash**: string (if using email/password auth)
- **joinedAt**: timestamp
- **lastLoginAt**: timestamp | null

## Review

- **id**: integer (unique identifier)
- **whiskeyId**: integer (foreign key, required)
- **userId**: integer (foreign key, required)
- **rating**: number (required, 1-10 scale with 1 decimal point precision, e.g., 7.5)
- **title**: string | null (optional review headline)
- **comment**: string (review text, can be empty but field exists)
- **flavorProfile**: string | null (flavor notes and tasting observations)
- **helpfulCount**: number (upvotes/likes from other users, default 0)
- **createdAt**: timestamp
- **updatedAt**: timestamp

---

## Potential Future Enhancements (Not MVP)

### UserFavorites (Many-to-Many relationship)

- **userId**: integer
- **whiskeyId**: integer
- **addedAt**: timestamp

### UserCollection (Track bottles owned)

- **id**: integer
- **userId**: integer
- **whiskeyId**: integer
- **purchaseDate**: timestamp | null
- **purchasePrice**: number | null
- **notes**: string

### ReviewHelpfulness (Track who found reviews helpful)

- **id**: integer
- **reviewId**: integer
- **userId**: integer (who marked it helpful)
- **createdAt**: timestamp
