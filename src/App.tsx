import { useEffect, useState } from "react";

import "./App.css";
import { Posts } from "./components/Posts/Posts";
import { Post } from "./types/types";

const API_URL = "https://my-json-server.typicode.com/przwojwwp/crud/posts";

export const App = () => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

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
        <Posts posts={posts} />
      </header>
    </div>
  );
};
