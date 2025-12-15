import { PostProps } from "../types/types";

export const Post = ({ post }: PostProps) => {
  return (
    <>
      <h2>{post.title}</h2>
      <p>{post.content}</p>
    </>
  );
};
