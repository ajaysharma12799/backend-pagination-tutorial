# Backend Pagination Demo

This project demonstrates basic backend pagination techniques using Node.js, Express, and MongoDB (with Mongoose).

## Features

- Express server setup
- MongoDB connection
- Sample `Item` collection
- Seeder script to populate dummy data
- Ready for implementing various pagination techniques

## Different Pagination Techniques

### 1. Offset-based Pagination

**Pros:**

- Simple and easy to implement
- Suitable for small datasets
- Works with any ordered dataset

**Cons:**

- Performance issue when data grows large (OFFSET means skipping many records)
- Data inconsistency possible (if a record is inserted/deleted, next page data may shift)

### 2. Page-based Pagination

**Pros:**

- User-friendly (page 1, page 2, page 3 are easy to understand)
- Commonly used in UI/UX (like e-commerce websites)

**Cons:**

- Internally uses OFFSET, so slow for large datasets
- Not reliable for real-time apps (same shifting problem as offset)

### 3. Cursor-based Pagination

**Pros:**

- Super fast (does not skip, continues from a pointer)
- Consistent data (new insert/delete does not affect results)
- Best for infinite scroll / real-time feeds (Twitter, Instagram, FB timeline, etc.)

**Cons:**

- Slightly complex to implement
- "Jump to page 10" is not directly possible (need to follow cursor chain)
- Hard to support direct page jumps in UI
