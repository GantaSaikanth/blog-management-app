import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { apiRequest } from "../utils/api";

function EditBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState({ title: "", content: "" });

  useEffect(() => {
    apiRequest("/blogs/all", "GET")
      .then((blogs) => {
        const found = blogs.find((b) => b.id === Number(id));
        setBlog(found || { title: "", content: "" });
      })
      .catch(console.error);
  }, [id]);

  const handleChange = (e) => setBlog({ ...blog, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await apiRequest(`/blogs/update/${id}`, "PUT", blog);
    navigate("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Edit Blog</h2>
      <input name="title" value={blog.title} onChange={handleChange} />
      <textarea name="content" value={blog.content} onChange={handleChange} />
      <button>Update</button>
    </form>
  );
}

export default EditBlog;
