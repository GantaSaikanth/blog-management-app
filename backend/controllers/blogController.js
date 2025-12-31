const db = require("../db/database");

const createBlog = (req, res) => {
  const { title, content } = req.body;

  db.run(
    "INSERT INTO blogs (title, content, author) VALUES (?, ?, ?)",
    [title, content, req.userId],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Failed to create blog" });
      }
      res.status(201).json({ message: "Blog created" });
    }
  );
};

const getAllBlogs = (req, res) => {
  db.all("SELECT * FROM blogs", [], (err, rows) => {
    res.json(rows);
  });
};

const updateBlog = (req, res) => {
  const { title, content } = req.body;

  db.run(
    "UPDATE blogs SET title = ?, content = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?",
    [title, content, req.params.id],
    () => res.json({ message: "Blog updated" })
  );
};

const deleteBlog = (req, res) => {
  db.run(
    "DELETE FROM blogs WHERE id = ?",
    [req.params.id],
    () => res.json({ message: "Blog deleted" })
  );
};

module.exports = {
  createBlog,
  getAllBlogs,
  updateBlog,
  deleteBlog,
};
