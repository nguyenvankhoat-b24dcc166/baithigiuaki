import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import PostList from "./components/PostList";
import PostDetail from "./components/PostDetail";
import PostForm from "./components/PostForm";
import { initialPosts } from "./data";
import { useState } from "react";

export default function App() {
  const [posts, setPosts] = useState(initialPosts);

  const handleCreate = (data) => {
    const newPost = { ...data, id: Date.now(), date: new Date().toISOString().slice(0,10) };
    setPosts([newPost, ...posts]);
    alert("Đăng bài thành công!");
  };

  const handleDelete = (id) => setPosts(posts.filter(p => p.id !== id));

  const handleUpdate = (id, data) => {
    setPosts(posts.map(p => p.id === id ? { ...p, ...data } : p));
    alert("Cập nhật thành công!");
  };

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<PostList posts={posts} onDelete={handleDelete} />} />
        <Route path="/create" element={<PostForm onSubmit={handleCreate} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} onDelete={handleDelete} />} />
        <Route path="/posts/edit/:id" element={<EditWrapper posts={posts} onUpdate={handleUpdate} />} />
      </Routes>
    </>
  );
}

function EditWrapper({ posts, onUpdate }) {
  const { id } = useParams();
  const post = posts.find(p => p.id === Number(id));
  if (!post) return <p>Không tìm thấy bài viết</p>;
  return <PostForm onSubmit={(data) => onUpdate(post.id, data)} initial={post} mode="edit" />;
}
