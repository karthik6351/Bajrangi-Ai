import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatArea from "./components/ChatArea";

export default function App() {
  const [chats, setChats] = useState([
    { id: 1, title: "New Chat", messages: [] }
  ]);
  const [activeChatId, setActiveChatId] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
      else setSidebarOpen(true);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const activeChat = chats.find(c => c.id === activeChatId);

  const createNewChat = () => {
    const newId = Date.now();
    setChats(prev => [...prev, { id: newId, title: "New Chat", messages: [] }]);
    setActiveChatId(newId);
    if (isMobile) setSidebarOpen(false);
  };

  const updateChat = (id, messages) => {
    setChats(prev => prev.map(c => {
      if (c.id !== id) return c;
      const firstUserMsg = messages.find(m => m.role === "user");
      const title = firstUserMsg
        ? firstUserMsg.content.slice(0, 32) + (firstUserMsg.content.length > 32 ? "…" : "")
        : "New Chat";
      return { ...c, messages, title };
    }));
  };

  const deleteChat = (id) => {
    setChats(prev => {
      const next = prev.filter(c => c.id !== id);
      if (next.length === 0) {
        const newChat = { id: Date.now(), title: "New Chat", messages: [] };
        setActiveChatId(newChat.id);
        return [newChat];
      }
      if (id === activeChatId) setActiveChatId(next[next.length - 1].id);
      return next;
    });
  };

  return (
    <div className="app-root">
      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      <Sidebar
        chats={chats}
        activeChatId={activeChatId}
        onSelectChat={(id) => { setActiveChatId(id); if (isMobile) setSidebarOpen(false); }}
        onNewChat={createNewChat}
        onDeleteChat={deleteChat}
        open={sidebarOpen}
        isMobile={isMobile}
      />

      <main className={`main-content ${sidebarOpen && !isMobile ? "sidebar-open" : ""}`}>
        <ChatArea
          chat={activeChat}
          onUpdateChat={(msgs) => updateChat(activeChatId, msgs)}
          onToggleSidebar={() => setSidebarOpen(v => !v)}
          sidebarOpen={sidebarOpen}
          onNewChat={createNewChat}
        />
      </main>
    </div>
  );
}
