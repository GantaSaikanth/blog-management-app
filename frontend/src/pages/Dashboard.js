import { useEffect, useState } from "react";
import { apiRequest } from "../utils/api";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    apiRequest("/blogs/all", "GET").then(setBlogs).catch(console.error);
  }, []);

  const deleteBlog = async (id) => {
    await apiRequest(`/blogs/delete/${id}`, "DELETE");
    setBlogs(blogs.filter((b) => b.id !== id));
  };

  return (
    <>
      <Navbar />
      <div style={styles.container}>
        <button style={styles.createButton} onClick={() => navigate("/create")}>Create New Blog</button>
        <div style={styles.grid}>
          {blogs.map((b) => (
            <div key={b.id} style={styles.card}>
              <h3>{b.title}</h3>
              <p>{b.content}</p>
              <div>
                <button style={styles.button} onClick={() => navigate(`/edit/${b.id}`)}>Edit</button>
                <button style={styles.button} onClick={() => deleteBlog(b.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const styles = {
  container: { padding: "20px" },
  createButton: { padding: "10px 20px", backgroundColor: "#28a745", color: "white", border: "none", marginBottom: "20px", cursor: "pointer" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "20px" },
  card: { border: "1px solid #ccc", padding: "20px", borderRadius: "8px", backgroundColor: "#f9f9f9" },
  button: { marginRight: "10px", padding: "5px 10px", cursor: "pointer" },
};

export default Dashboard;
