import React, { useEffect, useState } from "react";

import "./App.css";

type Post = {
  id: number;
  userId: number;
  title: string;
  content: string;
};

const API_URL = "https://my-json-server.typicode.com/przwojwwp/crud/posts";

function App() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setPosts(data);
      } catch (error) {
        console.log("something went wrong:", error);
      } finally {
        console.log("fetch attempt finished");
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to My React CRUD App</h1>
        {posts.map((post) => (
          <div key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.content}</p>
          </div>
        ))}
      </header>
    </div>
  );
}

export default App;
