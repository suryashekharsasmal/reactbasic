



import { createContext, useReducer } from "react";

// ✅ Named export for context
export const PostListContext = createContext({
  postList: [],
  addPost: () => {},
  deletePost: () => {},
});

const DEFAULT_POST_LIST = [
  {
    id: "1",
    title: "Going to Haldia",
    body: "Haldia is an industrial city.",
    tags: ["industrial"],
    userID: 105676,
    reactions: "good",
  },
  {
    id: "2",
    title: "Going to Digha",
    body: "Digha is a beautiful sea beach.",
    tags: ["sea"],
    userID: 100788,
    reactions: "nice",
  },
];

const postListReducer = (currPostList, action) => {
  switch (action.type) {
    case "DELETE_POST":
      return currPostList.filter(post => post.id !== action.payload.postId);
    case "ADD_POST":
      return [
        {
          ...action.payload,
          tags: Array.isArray(action.payload.tags) ? action.payload.tags : [],
        },
        ...currPostList,
      ];
    default:
      return currPostList;
  }
};

// ✅ Named export for provider
export const PostListProvider = ({ children }) => {
  const [postList, dispatchPostList] = useReducer(postListReducer, DEFAULT_POST_LIST);

  const addPost = (userID, postTitle, postBody, reactions, tags) => {
    dispatchPostList({
      type: "ADD_POST",
      payload: {
        id: Date.now().toString(),
        title: postTitle,
        body: postBody,
        tags: Array.isArray(tags) ? tags : [],
        userID,
        reactions,
      },
    });
  };

  const deletePost = (postId) => {
    dispatchPostList({
      type: "DELETE_POST",
      payload: { postId },
    });
  };

  return (
    <PostListContext.Provider value={{ postList, addPost, deletePost }}>
      {children}
    </PostListContext.Provider>
  );
};
