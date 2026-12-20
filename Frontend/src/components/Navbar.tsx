import { NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function handleNewChat() {
    navigate("/");
    window.dispatchEvent(new Event("new-chat"));
  }

  return (
    <nav className="navbar">
      <span className="brand">
        <span className="brand-logo">
          <img src="/images/chatclone.jpg" alt="Chat Clone logo" />
        </span>
        Chat Clone
      </span>
      <div className="links">
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/about">About</NavLink>
        <button type="button" className="nav-new-chat" onClick={handleNewChat}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          New chat
        </button>
      </div>
    </nav>
  );
}
