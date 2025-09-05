const express = require("express");
const mongoose = require("mongoose");
const Item = require("./item.model");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Basic route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Connect to MongoDB (optional, can be removed if not needed)
const MONGO_URI = "mongodb://localhost:27017/pagination-demo";
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// Different pagination strategies

/**
 * Offset-based pagination
 */
app.get("/items/offset-pagination", async (req, res) => {
  const offset = parseInt(req.query.offset) || 0;
  const limit = parseInt(req.query.limit) || 10;

  try {
    await Item.find()
      .skip(offset)
      .limit(limit)
      .then((items) => {
        res.json({
          page: Math.floor(offset / limit) + 1,
          limit,
          items,
        });
      });
  } catch (error) {
    console.log("Offset Pagination Error:", error);
  }
});

/** Page-based pagination
 */
app.get("/items/page-pagination", async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  try {
    await Item.find()
      .skip(skip)
      .limit(limit)
      .then((items) => {
        res.json({
          page,
          limit,
          items,
        });
      });
  } catch (error) {
    console.log("Page Pagination Error:", error);
  }
});

/** * Cursor-based pagination
 */
app.get("/items/cursor-pagination", async (req, res) => {
  const limit = parseInt(req.query.limit) || 10;
  const cursor = req.query.cursor; // This should be the last item's ID from the previous page

  let query = {};
  if (cursor) {
    query = { _id: { $gt: cursor } };
  }

  try {
    const items = await Item.find(query).sort({ _id: 1 }).limit(limit).exec();

    const hasNextPage = items.length === limit;

    res.json({
      items,
      hasNextPage,
      nextCursor: hasNextPage ? items[items.length - 1]._id : null,
    });
  } catch (error) {
    console.log("Cursor Pagination Error:", error);
  }
});
