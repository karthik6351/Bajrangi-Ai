import { useState } from "react";
import { HiOutlinePencilSquare, HiOutlineTrash, HiOutlineChatBubbleLeftRight } from "react-icons/hi2";
import bajrangiLogo from "../assets/bajrangi-logo.png";

export default function Sidebar({ chats, activeChatId, onSelectChat, onNewChat, onDeleteChat, open, isMobile }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <aside className={`sidebar ${open ? "sidebar--open" : "sidebar--closed"} ${isMobile ? "sidebar--mobile" : ""}`}>
      {/* Logo */}
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <img src={bajrangiLogo} alt="Bajrangi Labs" className="sidebar-logo-img" />
          </div>
          <span className="logo-text">Bajrangi AI</span>
        </div>
        <button className="new-chat-btn" onClick={onNewChat} title="New Chat">
          <HiOutlinePencilSquare size={20} />
        </button>
      </div>

      {/* Chat List */}
      <div className="sidebar-content">
        <p className="sidebar-section-label">Recent Chats</p>
        <nav className="chat-list">
          {[...chats].reverse().map(chat => (
            <div
              key={chat.id}
              className={`chat-item ${chat.id === activeChatId ? "chat-item--active" : ""}`}
              onClick={() => onSelectChat(chat.id)}
              onMouseEnter={() => setHoveredId(chat.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <HiOutlineChatBubbleLeftRight size={15} className="chat-item-icon" />
              <span className="chat-item-title">{chat.title}</span>
              {(hoveredId === chat.id || chat.id === activeChatId) && (
                <button
                  className="chat-delete-btn"
                  onClick={(e) => { e.stopPropagation(); onDeleteChat(chat.id); }}
                  title="Delete chat"
                >
                  <HiOutlineTrash size={14} />
                </button>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-user">
          <div className="user-avatar">B</div>
          <div className="user-info">
            <span className="user-name">Bajrangi User</span>
            <span className="user-plan">Free Plan</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
