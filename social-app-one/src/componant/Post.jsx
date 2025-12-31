


import { AiFillDelete } from "react-icons/ai";

const Post = ({ post, deletePost }) => {
  return (
    <div className="card post-card m-2" style={{ width: "18rem", position: "relative" }}>
      <img
        src="https://via.placeholder.com/150"
        className="card-img-top"
        alt="Post"
      />
      <div className="card-body">
        <h5 className="card-title">
          {post.title}
          <span
            className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style={{ cursor: "pointer" }}
            onClick={() => deletePost(post.id)}
          >
            <AiFillDelete />
          </span>
        </h5>

        <p className="card-text">{post.body}</p>

        {/* ✅ Safe mapping */}
        {Array.isArray(post.tags) &&
          post.tags.map((tag) => (
            <span key={tag} className="badge text-bg-primary me-1">
              {tag}
            </span>
          ))}
      </div>
    </div>
  );
};

export default Post;

