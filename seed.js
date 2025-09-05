const mongoose = require("mongoose");
const Item = require("./item.model");

const MONGO_URI = "mongodb://localhost:27017/pagination-demo";

const items = Array.from({ length: 30 }, (_, i) => ({
  name: `Item ${i + 1}`,
  description: `Description for item ${i + 1}`,
  price: Math.floor(Math.random() * 100) + 1,
}));

mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(async () => {
    await Item.deleteMany({}); // Clear existing items
    await Item.insertMany(items);
    console.log("Seeded items collection with dummy data");
    mongoose.disconnect();
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });
