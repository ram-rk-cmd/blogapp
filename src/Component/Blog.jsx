import React, { useState, useEffect } from "react";
import "./css/Blog.css";

function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    setPosts([
      {
        id: 1,
        title: "React Basics",
        content: "Learn about components and props.",
      },
      {
        id: 2,
        title: "State & useEffect",
        content: "Understand hooks and lifecycle.",
      },
      {
        id: 3,
        title: "Routing in React",
        content: "Build multi-page apps with react-router.",
      },
    ]);
  }, []);

  return (
    <section id="blog" className="blog">
      <h2>Blog Posts</h2>
      <div className="posts">
        {posts.map((post) => (
          <div key={post.id} className="post">
            <h3>{post.title}</h3>
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Blog;
