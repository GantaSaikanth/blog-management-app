const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createBlog,
  getAllBlogs,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

router.post("/create", auth, createBlog);
router.get("/all", getAllBlogs);
router.put("/update/:id", auth, updateBlog);
router.delete("/delete/:id", auth, deleteBlog);

module.exports = router;
