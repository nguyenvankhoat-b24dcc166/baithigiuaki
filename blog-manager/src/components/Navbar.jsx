import { NavLink, Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-inner">
        <div className="logo">
          <Link to="/">📘 <b>MyBlog</b></Link>
        </div>
        <div className="links">
          <NavLink to="/" end>Trang chủ</NavLink>
          <NavLink to="/create">Viết bài</NavLink>
        </div>
      </div>
    </nav>
  );
}
