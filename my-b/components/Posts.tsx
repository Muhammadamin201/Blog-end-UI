import { connectDB } from "@/lib/db";
import { PostSchema } from "@/models/Post";
import PostsClient from "./PostClient";
import { connection } from "next/server";

export default async function Posts() {
  await connection();
  await connectDB();

  const posts = await PostSchema.find()
    .populate("author", "username")
    .lean();

  const formattedPosts = posts.map((post: any) => ({
    _id: post._id.toString(),
    title: post.title,
    text: post.text,
    author: post.author
      ? {
          username: post.author.username,
        }
      : null,
  }));

  return (
    <div className="mt-12">
      <PostsClient posts={formattedPosts} />
    </div>
  );
}
