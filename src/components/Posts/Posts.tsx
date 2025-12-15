import { PostsProps } from "../../types/types";
import { Post } from "../Post";

export const Posts = ({ posts }: PostsProps) => {
  return (
    <div>
      {posts.map((post) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
};
