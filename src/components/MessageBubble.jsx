import { useState } from "react";
import { HiOutlineClipboard, HiOutlineCheck } from "react-icons/hi2";
import ramLogo from "../assets/ram.jpg";

function formatContent(text) {
  if (!text) return "";
  
  // Process the text to HTML with markdown-like formatting
  let html = text
    // Code blocks
    .replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) =>
      `<pre class="code-block"><code>${escapeHtml(code.trim())}</code></pre>`
    )
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    // Bold
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*([^*]+)\*/g, '<em>$1</em>')
    // Headers
    .replace(/^### (.+)$/gm, '<h3 class="md-h3">$1</h3>')
    .replace(/^## (.+)$/gm, '<h2 class="md-h2">$1</h2>')
    .replace(/^# (.+)$/gm, '<h1 class="md-h1">$1</h1>')
    // Bullet points
    .replace(/^[\-\*] (.+)$/gm, '<li class="md-li">$1</li>')
    // Numbered lists
    .replace(/^\d+\. (.+)$/gm, '<li class="md-li md-oli">$1</li>')
    // Wrap consecutive li items
    .replace(/(<li class="md-li">[\s\S]*?<\/li>)\n(<li class="md-li">)/g, '$1$2')
    // Line breaks (preserve double newlines as paragraphs)
    .replace(/\n\n/g, '</p><p class="md-p">')
    .replace(/\n/g, '<br/>');

  return `<p class="md-p">${html}</p>`;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export default function MessageBubble({ message, isStreaming }) {
  const isUser = message.role === "user";
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`message-row ${isUser ? "message-row--user" : "message-row--ai"}`}>
      {!isUser && (
        <div className="ai-avatar ram-avatar">
          <img src={ramLogo} alt="राम" className="ram-avatar-img" />
        </div>
      )}

      <div className={`message-bubble ${isUser ? "bubble--user" : "bubble--ai"}`}>
        {isStreaming ? (
          <div className="typing-wrapper">
            <div className="typing-label">
              <span className="typing-ram-text">राम</span>
              <span className="typing-status-text"> टाइप कर रहे हैं</span>
              <span className="typing-ellipsis">
                <span>.</span><span>.</span><span>.</span>
              </span>
            </div>
            <div className="typing-dots">
              <span /><span /><span />
            </div>
          </div>
        ) : isUser ? (
          <p className="message-text">{message.content}</p>
        ) : (
          <div
            className="message-markdown"
            dangerouslySetInnerHTML={{ __html: formatContent(message.content) }}
          />
        )}

        {!isUser && !isStreaming && message.content && (
          <div className="bubble-actions">
            <button className="copy-btn" onClick={handleCopy} title="Copy">
              {copied ? <HiOutlineCheck size={13} /> : <HiOutlineClipboard size={13} />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
