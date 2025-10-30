import { useParams, useNavigate } from "react-router-dom";

export default function PostDetail({ posts, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find(p => p.id === Number(id));

  if (!post) return <p>Không tìm thấy bài viết</p>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.author} • {post.date}</p>
      <img src={post.thumbnail} alt={post.title} />
      <p>{post.content}</p>
      <button onClick={() => navigate("/")}>Quay lại</button>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
      <button onClick={() => { if (window.confirm("Xóa?")) onDelete(post.id); }}>Xóa</button>
    </div>
  );
}
