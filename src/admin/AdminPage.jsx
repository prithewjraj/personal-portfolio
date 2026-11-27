import { useEffect, useState } from "react";

import {
  collection,
  query,
  orderBy,
  onSnapshot,
  doc,
  addDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/config";

import {
  signInAdmin,
  signOutUser,
  listenToAuthChanges,
} from "../firebase/auth";

import "./Admin.css";

const ADMIN_UID = "yRAYfBI0bubZvByGDLpuFgHGesO2";

function AdminPage() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  // Listen for authentication changes
  useEffect(() => {
    const unsubscribe = listenToAuthChanges((currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });

    return unsubscribe;
  }, []);

  const isAdmin = user?.uid === ADMIN_UID;

  // Load all conversations for the administrator
  useEffect(() => {
    if (!isAdmin) {
      setConversations([]);
      return;
    }

    const conversationsQuery = query(
      collection(db, "conversations"),
      orderBy("lastMessageAt", "desc")
    );

    const unsubscribe = onSnapshot(
      conversationsQuery,
      (snapshot) => {
        setConversations(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );
        setError("");
      },
      (err) => {
        console.error("Conversation loading error:", err);
        setError("Unable to load conversations.");
      }
    );

    return unsubscribe;
  }, [isAdmin]);

  // Load messages for the selected conversation
  useEffect(() => {
    if (!selectedConversation || !isAdmin) {
      setMessages([]);
      return;
    }

    setLoadingMessages(true);

    const messagesQuery = query(
      collection(
        db,
        "conversations",
        selectedConversation.id,
        "messages"
      ),
      orderBy("createdAt", "asc")
    );

    const unsubscribe = onSnapshot(
      messagesQuery,
      (snapshot) => {
        setMessages(
          snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          }))
        );

        setLoadingMessages(false);
      },
      (err) => {
        console.error("Message loading error:", err);
        setError("Unable to load messages.");
        setLoadingMessages(false);
      }
    );

    return unsubscribe;
  }, [selectedConversation, isAdmin]);

  // Google admin login
  const handleLogin = async () => {
    try {
      setError("");

      const loggedInUser = await signInAdmin();

      if (loggedInUser.uid !== ADMIN_UID) {
        await signOutUser();
        setError("Access denied. This Google account is not an administrator.");
      }
    } catch (err) {
      console.error("Admin login error:", err);
      setError("Google login failed. Please try again.");
    }
  };

  // Admin logout
  const handleLogout = async () => {
    try {
      await signOutUser();
      setSelectedConversation(null);
    } catch (err) {
      console.error("Logout error:", err);
      setError("Unable to log out.");
    }
  };

  // Send a reply
  const handleSend = async (e) => {
    e.preventDefault();

    const text = message.trim();

    if (!text || !selectedConversation || !isAdmin || sending) return;

    setSending(true);
    setError("");

    try {
      const conversationRef = doc(
        db,
        "conversations",
        selectedConversation.id
      );

      await addDoc(
        collection(conversationRef, "messages"),
        {
          text,
          senderUid: user.uid,
          senderRole: "admin",
          createdAt: serverTimestamp(),
        }
      );

      await updateDoc(conversationRef, {
        lastMessage: text,
        lastMessageAt: serverTimestamp(),
      });

      setMessage("");
    } catch (err) {
      console.error("Reply error:", err);
      setError("Your reply could not be sent.");
    } finally {
      setSending(false);
    }
  };

  if (authLoading) {
    return <div className="admin-loading">Loading admin dashboard...</div>;
  }

  // Login screen
  if (!isAdmin) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <span className="admin-label">PRIVATE AREA</span>

          <h1>Admin Inbox</h1>

          <p>
            Sign in with your authorized Google account to manage
            portfolio conversations.
          </p>

          <button className="admin-login-button" onClick={handleLogin}>
            Continue with Google ↗
          </button>

          {error && <p className="admin-error">{error}</p>}

          <a href="/" className="admin-back-link">
            ← Back to portfolio
          </a>
        </div>
      </div>
    );
  }

  // Admin dashboard
  return (
    <div className="admin-dashboard">
      <header className="admin-topbar">
        <div>
          <span className="admin-label">PORTFOLIO MANAGEMENT</span>
          <h1>Inbox<span>.</span></h1>
        </div>

        <div className="admin-account">
          <span>{user.email}</span>
          <button onClick={handleLogout}>Logout ↗</button>
        </div>
      </header>

      <main className="admin-content">
        <aside className="admin-sidebar">
          <div className="admin-sidebar-heading">
            <h2>Messages</h2>
            <span>{conversations.length}</span>
          </div>

          {conversations.length === 0 ? (
            <p className="admin-empty">
              No conversations yet.
            </p>
          ) : (
            conversations.map((conversation) => (
              <button
                key={conversation.id}
                className={`admin-conversation ${
                  selectedConversation?.id === conversation.id
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setSelectedConversation(conversation);
                  setError("");
                }}
              >
                <div className="admin-conversation-top">
                  <strong>
                    {conversation.visitorName || "Visitor"}
                  </strong>

                  <span>
                    {conversation.lastMessageAt?.toDate
                      ? conversation.lastMessageAt
                          .toDate()
                          .toLocaleDateString()
                      : ""}
                  </span>
                </div>

                <p>
                  {conversation.lastMessage || "New conversation"}
                </p>
              </button>
            ))
          )}
        </aside>

        <section className="admin-chat-panel">
          {!selectedConversation ? (
            <div className="admin-select-message">
              <span>✉</span>
              <h2>Your conversations</h2>
              <p>Select a conversation to read and reply.</p>
            </div>
          ) : (
            <>
              <div className="admin-chat-heading">
                <div>
                  <h2>
                    {selectedConversation.visitorName || "Visitor"}
                  </h2>
                  <p>Portfolio visitor</p>
                </div>

                <button
                  onClick={() => setSelectedConversation(null)}
                  className="admin-mobile-back"
                >
                  Close
                </button>
              </div>

              <div className="admin-messages">
                <div className="admin-welcome-message">
                  Conversation started
                </div>

                {loadingMessages ? (
                  <p className="admin-empty">Loading messages...</p>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`admin-message-row ${
                        msg.senderRole === "admin"
                          ? "admin-sent"
                          : "visitor-received"
                      }`}
                    >
                      <div className="admin-message-bubble">
                        {msg.text}
                      </div>

                      <span>
                        {msg.createdAt?.toDate
                          ? msg.createdAt
                              .toDate()
                              .toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                          : "Sending..."}
                      </span>
                    </div>
                  ))
                )}
              </div>

              <form
                className="admin-reply-form"
                onSubmit={handleSend}
              >
                <input
                  type="text"
                  placeholder="Write your reply..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={sending}
                />

                <button
                  type="submit"
                  disabled={!message.trim() || sending}
                >
                  {sending ? "..." : "Send ↗"}
                </button>
              </form>
            </>
          )}

          {error && <p className="admin-error admin-panel-error">{error}</p>}
        </section>
      </main>
    </div>
  );
}

export default AdminPage;