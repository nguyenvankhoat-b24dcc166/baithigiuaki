import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PostForm({ onSubmit, initial = {}, mode = "create" }) {
  const [title, setTitle] = useState(initial.title || "");
  const [author, setAuthor] = useState(initial.author || "");
  const [content, setContent] = useState(initial.content || "");
  const [category, setCategory] = useState(initial.category || "Khác");
  const [thumbnail, setThumbnail] = useState(initial.thumbnail || "");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.length < 10) return alert("Tiêu đề phải ít nhất 10 ký tự");
    if (author.length < 3) return alert("Tác giả phải ít nhất 3 ký tự");
    if (content.length < 50) return alert("Nội dung phải ít nhất 50 ký tự");
    onSubmit({ title, author, content, category, thumbnail });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{mode === "create" ? "Tạo bài viết mới" : "Chỉnh sửa bài viết"}</h2>
      <input placeholder="Tiêu đề" value={title} onChange={e => setTitle(e.target.value)} />
      <input placeholder="Tác giả" value={author} onChange={e => setAuthor(e.target.value)} />
      <input placeholder="URL ảnh" value={thumbnail} onChange={e => setThumbnail(e.target.value)} />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option>Công nghệ</option>
        <option>Du lịch</option>
        <option>Ẩm thực</option>
        <option>Đời sống</option>
        <option>Khác</option>
      </select>
      <textarea placeholder="Nội dung..." rows="10" value={content} onChange={e => setContent(e.target.value)} />
      <button type="submit">{mode === "create" ? "Đăng bài" : "Cập nhật"}</button>
      <button type="button" onClick={() => navigate("/")}>Hủy</button>
    </form>
  );
}
