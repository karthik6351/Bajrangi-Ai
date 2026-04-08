import { useState, useRef, useEffect } from "react";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import { askBajrangiAI } from "../gemini";
import { RiRobot2Line } from "react-icons/ri";
import { HiOutlineBars3, HiOutlinePencilSquare } from "react-icons/hi2";

const SUGGESTIONS = [
    { icon: "✦", text: "Explain quantum computing simply" },
    { icon: "⚡", text: "Write a motivational speech" },
    { icon: "🎯", text: "Help me debug my React code" },
    { icon: "🌍", text: "Translate this to Spanish" },
];

export default function ChatArea({ chat, onUpdateChat, onToggleSidebar, sidebarOpen, onNewChat }) {
    const [loading, setLoading] = useState(false);
    const [streamText, setStreamText] = useState("");
    const bottomRef = useRef(null);
    const messages = chat?.messages || [];

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, streamText, loading]);

    const sendMessage = async (text) => {
        if (!text.trim() || loading) return;

        const userMsg = { role: "user", content: text };
        const updated = [...messages, userMsg];
        onUpdateChat(updated);
        setLoading(true);
        setStreamText("");

        try {
            const reply = await askBajrangiAI(text);
            // Simulate streaming effect
            let i = 0;
            const interval = setInterval(() => {
                i += Math.floor(Math.random() * 6) + 3;
                if (i >= reply.length) {
                    clearInterval(interval);
                    setStreamText("");
                    onUpdateChat([...updated, { role: "assistant", content: reply }]);
                    setLoading(false);
                } else {
                    setStreamText(reply.slice(0, i));
                }
            }, 18);
        } catch (err) {
            setStreamText("");
            onUpdateChat([...updated, { role: "assistant", content: "⚠️ Something went wrong. Please try again." }]);
            setLoading(false);
        }
    };

    const isEmpty = messages.length === 0 && !loading;

    return (
        <div className="chat-area">
            {/* Top Bar */}
            <header className="chat-header">
                <button className="icon-btn" onClick={onToggleSidebar} title="Toggle Sidebar">
                    <HiOutlineBars3 size={22} />
                </button>
                <span className="chat-header-title">Bajrangi AI</span>
                <button className="icon-btn" onClick={onNewChat} title="New Chat">
                    <HiOutlinePencilSquare size={20} />
                </button>
            </header>

            {/* Messages */}
            <div className="messages-container">
                {isEmpty ? (
                    <div className="welcome-screen">
                        <div className="welcome-logo">
                            <div className="welcome-icon-ring">
                                <RiRobot2Line size={36} />
                            </div>
                        </div>
                        <h1 className="welcome-title">
                            How can I help you<br />
                            <span className="welcome-accent">today?</span>
                        </h1>
                        <p className="welcome-sub">Bajrangi AI — Your intelligent companion</p>
                        <div className="suggestion-grid">
                            {SUGGESTIONS.map((s, i) => (
                                <button key={i} className="suggestion-card" onClick={() => sendMessage(s.text)}>
                                    <span className="suggestion-icon">{s.icon}</span>
                                    <span className="suggestion-text">{s.text}</span>
                                </button>
                            ))}
                        </div>
                    </div>
                ) : (
                    <div className="messages-list">
                        {messages.map((msg, i) => (
                            <MessageBubble key={i} message={msg} />
                        ))}
                        {(loading || streamText) && (
                            <MessageBubble
                                message={{ role: "assistant", content: streamText || "" }}
                                isStreaming={loading && !streamText}
                            />
                        )}
                    </div>
                )}
                <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="input-wrapper">
                <ChatInput onSend={sendMessage} disabled={loading} />
                <p className="disclaimer">Bajrangi AI can make mistakes. Verify important information.</p>
            </div>
        </div>
    );
}
