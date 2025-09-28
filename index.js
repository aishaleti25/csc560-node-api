const express = require("express");
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Sample in-memory "database"
let items = [
  { id: 1, name: "Item 1", description: "First item" },
  { id: 2, name: "Item 2", description: "Second item" }
];

// GET all items
app.get("/api/items", (req, res) => {
  res.json(items);
});

// POST add new item
app.post("/api/items", (req, res) => {
  const { name, description } = req.body;
  const newItem = {
    id: items.length + 1,
    name,
    description
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

// PATCH update item
app.patch("/api/items/:id", (req, res) => {
  const { id } = req.params;
  const { name, description } = req.body;

  const item = items.find((i) => i.id === parseInt(id));
  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  if (name) item.name = name;
  if (description) item.description = description;

  res.json(item);
});

// DELETE item
app.delete("/api/items/:id", (req, res) => {
  const { id } = req.params;
  items = items.filter((i) => i.id !== parseInt(id));
  res.json({ message: "Item deleted" });
});

// Start server
app.listen(PORT, () => {
  console.log(`Listening on http://localhost:${PORT}`);
});

