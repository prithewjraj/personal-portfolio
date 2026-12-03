import { useEffect, useState } from "react";

import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from "firebase/firestore";

import { db } from "../../firebase/config";
import { signInVisitor } from "../../firebase/auth";

function ChatWindow({ onClose }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [visitorUid, setVisitorUid] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // Initialize visitor authentication and conversation
  useEffect(() => {
    let active = true;
    let unsubscribe = null;

    const initializeChat = async () => {
      try {
        setLoading(true);
        setError("");

        // Authenticate visitor
        const user = await signInVisitor();

        if (!active) return;

        setVisitorUid(user.uid);

        // Retrieve saved conversation information
        const savedId = localStorage.getItem("portfolio_chat_id");
        const savedUid = localStorage.getItem("portfolio_chat_uid");

        let currentConversationId = null;

        // Only access a saved conversation belonging to this visitor
        if (savedId && savedUid === user.uid) {
          const conversationRef = doc(
            db,
            "conversations",
            savedId
          );

          const conversationSnap = await getDoc(conversationRef);

          if (
            conversationSnap.exists() &&
            conversationSnap.data().visitorUid === user.uid
          ) {
            currentConversationId = savedId;
          }
        }

        if (!active) return;

        // Create a new conversation if no valid saved conversation exists
        if (!currentConversationId) {
          localStorage.removeItem("portfolio_chat_id");
          localStorage.removeItem("portfolio_chat_uid");

          const newConversation = doc(
            collection(db, "conversations")
          );

          await setDoc(newConversation, {
            visitorUid: user.uid,
            visitorName: "Visitor",
            createdAt: serverTimestamp(),
            lastMessage: "",
            lastMessageAt: serverTimestamp(),
          });

          currentConversationId = newConversation.id;

          localStorage.setItem(
            "portfolio_chat_id",
            currentConversationId
          );

          localStorage.setItem(
            "portfolio_chat_uid",
            user.uid
          );
        }

        if (!active) return;

        setConversationId(currentConversationId);

        // Listen for messages in real time
        const messagesRef = collection(
          db,
          "conversations",
          currentConversationId,
          "messages"
        );

        const messagesQuery = query(
          messagesRef,
          orderBy("createdAt", "asc")
        );

        unsubscribe = onSnapshot(
          messagesQuery,
          (snapshot) => {
            if (!active) return;

            setMessages(
              snapshot.docs.map((messageDoc) => ({
                id: messageDoc.id,
                ...messageDoc.data(),
              }))
            );

            setLoading(false);
          },
          (err) => {
            console.error("Message loading error:", err);

            if (!active) return;

            setError(
              "Couldn't load messages. Please refresh."
            );

            setLoading(false);
          }
        );

      } catch (err) {
        console.error("Chat initialization error:", err);
        console.error("Firebase error code:", err.code);

        if (!active) return;

        setError(
          err.code === "permission-denied"
            ? "Chat access denied. Please refresh the page."
            : "Unable to connect to chat. Please try again."
        );

        setLoading(false);
      }
    };

    initializeChat();

    return () => {
      active = false;

      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  // Send visitor message
  const handleSend = async (e) => {
    e.preventDefault();

    const text = message.trim();

    if (
      !text ||
      !conversationId ||
      !visitorUid ||
      sending
    ) {
      return;
    }

    setSending(true);
    setError("");

    try {
      const conversationRef = doc(
        db,
        "conversations",
        conversationId
      );

      // Save message
      await addDoc(
        collection(conversationRef, "messages"),
        {
          text,
          senderUid: visitorUid,
          senderRole: "visitor",
          createdAt: serverTimestamp(),
        }
      );

      // Update latest conversation information
      await updateDoc(conversationRef, {
        lastMessage: text,
        lastMessageAt: serverTimestamp(),
      });

      setMessage("");

    } catch (err) {
      console.error("Message sending error:", err);
      console.error("Firebase error code:", err.code);

      setError(
        "Message couldn't be sent. Please try again."
      );

    } finally {
      setSending(false);
    }
  };

  return (
    <div className="chat-window">

      {/* Header */}
      <div className="chat-header">
        <div className="chat-profile">
          <img
            src="/images/profile_colour.webp"
            alt="Prithew Raj"
          />

          <div>
            <h3>Prithew Raj</h3>

            <span>
              <i className="chat-status-dot"></i>
              Leave me a message
            </span>
          </div>
        </div>

        <button
          className="chat-close"
          onClick={onClose}
          aria-label="Close chat"
        >
          ×
        </button>
      </div>

      {/* Messages */}
      <div className="chat-body">

        <div className="chat-date">
          START A CONVERSATION
        </div>

        <div className="chat-welcome">
          <div className="chat-welcome-avatar">
            <img
              src="/images/profile_colour.webp"
              alt=""
            />
          </div>

          <div className="chat-message received">
            Hey! Thanks for stopping by.
            <br />
            Have a project in mind, want to collaborate,
            or just want to say hello? Feel free to message me.
          </div>

          <span className="chat-message-time">
            Welcome
          </span>
        </div>

        {loading && (
          <p className="chat-loading">
            Connecting to chat...
          </p>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message-row ${
              msg.senderRole === "visitor"
                ? "sent-row"
                : "received-row"
            }`}
          >
            <div
              className={`chat-message ${
                msg.senderRole === "visitor"
                  ? "sent"
                  : "received"
              }`}
            >
              {msg.text}
            </div>

            <span className="chat-message-time">
              {msg.createdAt?.toDate
                ? msg.createdAt.toDate().toLocaleTimeString(
                    [],
                    {
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )
                : ""}
            </span>
          </div>
        ))}

        {error && (
          <p className="chat-error">
            {error}
          </p>
        )}

      </div>

      {/* Input */}
      <form
        className="chat-input-area"
        onSubmit={handleSend}
      >
        <input
          type="text"
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          disabled={loading || sending || !conversationId}
        />

        <button
          type="submit"
          disabled={
            !message.trim() ||
            loading ||
            sending ||
            !conversationId
          }
          aria-label="Send message"
        >
          {sending ? "..." : "↗"}
        </button>
      </form>

      <div className="chat-footer">
        Powered by a little curiosity.
      </div>

    </div>
  );
}

export default ChatWindow;