import { useState, useRef, useEffect } from "react";
import { HiOutlinePaperClip } from "react-icons/hi2";
import { RiMicLine, RiStopCircleLine } from "react-icons/ri";
import gadaIcon from "../assets/gada.png";

export default function ChatInput({ onSend, disabled }) {
    const [text, setText] = useState("");
    const textareaRef = useRef(null);
    const [isRecording, setIsRecording] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => {
        const ta = textareaRef.current;
        if (!ta) return;
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
    }, [text]);

    const handleSend = () => {
        if (!text.trim() || disabled) return;
        onSend(text.trim());
        setText("");
        if (textareaRef.current) textareaRef.current.style.height = "auto";
    };

    const handleKey = (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleVoice = () => {
        if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
            alert("Speech recognition is not supported in your browser.");
            return;
        }
        if (isRecording) {
            recognitionRef.current?.stop();
            setIsRecording(false);
            return;
        }
        const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SR();
        recognition.lang = "en-US";
        recognition.interimResults = false;
        recognition.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            setText(prev => prev + (prev ? " " : "") + transcript);
        };
        recognition.onend = () => setIsRecording(false);
        recognition.onerror = () => setIsRecording(false);
        recognitionRef.current = recognition;
        recognition.start();
        setIsRecording(true);
    };

    const canSend = text.trim().length > 0 && !disabled;

    return (
        <div className={`chat-input-box ${disabled ? "chat-input-box--disabled" : ""}`}>
            <textarea
                ref={textareaRef}
                className="chat-textarea"
                placeholder="Message Bajrangi AI..."
                value={text}
                onChange={e => setText(e.target.value)}
                onKeyDown={handleKey}
                disabled={disabled}
                rows={1}
            />
            <div className="input-actions">
                <div className="input-actions-left">
                    <button className="input-icon-btn" title="Attach file" disabled={disabled}>
                        <HiOutlinePaperClip size={18} />
                    </button>
                    <button
                        className={`input-icon-btn ${isRecording ? "input-icon-btn--recording" : ""}`}
                        title={isRecording ? "Stop recording" : "Voice input"}
                        onClick={handleVoice}
                        disabled={disabled}
                    >
                        {isRecording ? <RiStopCircleLine size={18} /> : <RiMicLine size={18} />}
                    </button>
                </div>
                <button
                    className={`send-btn gada-send-btn ${canSend ? "send-btn--active" : ""}`}
                    onClick={handleSend}
                    disabled={!canSend}
                    title="Send message"
                >
                    <img src={gadaIcon} alt="Send" className="gada-icon" />
                </button>
            </div>
        </div>
    );
}
