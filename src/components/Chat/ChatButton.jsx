import { useState } from "react";
import ChatWindow from "./ChatWindow";
import "./Chat.css";

function ChatButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && (
        <ChatWindow onClose={() => setIsOpen(false)} />
      )}

      <button
        className={`chat-trigger ${isOpen ? "chat-trigger-active" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close chat" : "Let's Chat"}
      >
        <img
          src="/images/profile_bandw.webp"
          alt=""
          className="chat-trigger-avatar"
        />

        <span>{isOpen ? "Close Chat" : "Let's Chat"}</span>

        <span className="chat-trigger-arrow">
          {isOpen ? "×" : "↗"}
        </span>
      </button>
    </>
  );
}

export default ChatButton;