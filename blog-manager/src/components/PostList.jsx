import PostCard from "./PostCard";
import { useNavigate } from "react-router-dom";

export default function PostList({ posts, onDelete }) {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Danh sách bài viết ({posts.length})</h1>
      <button onClick={() => navigate("/create")}>+ Viết bài mới</button>
      <div className="grid">
        {posts.map(p => (
          <PostCard key={p.id} post={p} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
}
