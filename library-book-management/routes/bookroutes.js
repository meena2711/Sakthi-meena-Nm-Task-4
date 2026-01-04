const express = require("express");
const Book = require("../models/book");

const router = express.Router();


// 1️⃣ INSERT minimum 7 books
router.post("/add", async (req, res) => {
  try {
    const book = await Book.create(req.body);
    res.status(201).json(book);
  } catch (err) {
    res.status(400).json({ message: "Invalid data" });
  }
});


// 2️⃣ READ – All books
router.get("/", async (req, res) => {
  const books = await Book.find();
  res.json(books);
});


// 2️⃣ READ – Books by category
router.get("/category/:category", async (req, res) => {
  const books = await Book.find({ category: req.params.category });
  res.json(books);
});


// 2️⃣ READ – Books after year 2015
router.get("/after/2015", async (req, res) => {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  res.json(books);
});


// 3️⃣ UPDATE – Increase / Decrease copies
router.put("/copies/:id", async (req, res) => {
  const { change } = req.body;

  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.availableCopies + change < 0) {
    return res.status(400).json({ message: "Invalid update" });
  }

  book.availableCopies += change;
  await book.save();

  res.json(book);
});


// 3️⃣ UPDATE – Change category
router.put("/category/:id", async (req, res) => {
  const book = await Book.findByIdAndUpdate(
    req.params.id,
    { category: req.body.category },
    { new: true }
  );

  if (!book) return res.status(404).json({ message: "Book not found" });

  res.json(book);
});


// 4️⃣ DELETE – Remove book if copies = 0
router.delete("/:id", async (req, res) => {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  if (book.availableCopies !== 0) {
    return res.status(400).json({ message: "Cannot delete. Copies available" });
  }

  await book.deleteOne();
  res.json({ message: "Book deleted" });
});

// GET book by ID (for error handling)
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    res.json(book);
  } catch (error) {
    res.status(404).json({
      message: "Book not found"
    });
  }
});
// UPDATE – Increase / Decrease copies
router.put("/copies/:id", async (req, res) => {
  const { change } = req.body;

  try {
    const book = await Book.findById(req.params.id);

    // ❌ Book not found
    if (!book) {
      return res.status(404).json({
        message: "Book not found"
      });
    }

    // ❌ Invalid update (negative stock prevention)
    if (book.availableCopies + change < 0) {
      return res.status(400).json({
        message: "Invalid update"
      });
    }

    // ✅ Valid update
    book.availableCopies += change;
    await book.save();

    res.json(book);

  } catch (error) {
    res.status(400).json({
      message: "Invalid update"
    });
  }
});


module.exports = router;
