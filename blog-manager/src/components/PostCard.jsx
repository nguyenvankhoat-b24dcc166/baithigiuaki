import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  const short = post.content.slice(0, 100) + "...";
  return (
    <div className="card">
      <img src={post.thumbnail} alt={post.title} />
      <div className="info">
        <h3>{post.title}</h3>
        <p>{post.author} • {post.date}</p>
        <p>{short}</p>
        <div>
          <Link to={`/posts/${post.id}`} className="btn">Đọc thêm</Link>
          <button onClick={() => onDelete(post.id)} className="btn danger">Xóa</button>
        </div>
      </div>
    </div>
  );
}
