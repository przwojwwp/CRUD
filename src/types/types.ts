export type Post = {
  id: number;
  userId: number;
  title: string;
  content: string;
};

export type PostProps = {
  post: Post;
};

export type PostsProps = {
  posts: Post[];
};
