

import { useContext } from "react";
import Post from "./post";
import { PostListContext } from "../store/post-list-store";

const PostList = () => {
  const { postList, deletePost } = useContext(PostListContext);

  return (
    <div className="d-flex flex-wrap justify-content-center">
      {postList.map((post) => (
        <Post key={post.id} post={post} deletePost={deletePost} />
      ))}
    </div>
  );
};

export default PostList;



