import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./Terminal.css";

const COMMANDS = [
  "help",
  "whoami",
  "cat about",
  "cat skills",
  "cat projects",
  "cd projects",
  "cd services",
  "cd contact",
  "github",
  "linkedin",
  "email",
  "pwd",
  "date",
  "clear",
];

const RESPONSES = {
  whoami: [
    "Hey! I'm Prithew J Raj.",
    "Computer Science Engineering student at Amrita Vishwa Vidyapeetham.",
    "I enjoy building web applications, mobile apps, and exploring new technologies.",
    "",
    "Always learning. Always building.",
  ],

  "cat about": [
    "NAME: Prithew J Raj",
    "ROLE: Computer Science Engineering Student",
    "UNIVERSITY: Amrita Vishwa Vidyapeetham",
    "LOCATION: India",
    "",
    "I'm a developer who enjoys turning ideas into functional digital experiences.",
    "Currently exploring web development, mobile development, and AI.",
  ],

  "cat skills": [
    "PROGRAMMING",
    "  Java | Python | C | JavaScript",
    "",
    "WEB DEVELOPMENT",
    "  HTML | CSS | React | Vite",
    "",
    "MOBILE DEVELOPMENT",
    "  Flutter | Firebase",
    "",
    "TOOLS",
    "  Git | GitHub | VS Code | Linux",
  ],

  "cat projects": [
    "Here are some things I've been working on:",
    "",
    "01. OCR DOCUMENT LAYOUT ANALYSIS",
    "    Document processing and text extraction.",
    "",
    "02. STATUS UPDATE TRACKER",
    "    Flutter + Firebase club productivity tool.",
    "",
    "03. PERSONAL PORTFOLIO",
    "    My interactive developer portfolio.",
    "",
    "Use 'cd projects' to explore my selected work.",
  ],

  help: [
    "Available commands:",
    "",
    "  help          - Show available commands",
    "  whoami        - About me",
    "  cat about     - Read about me",
    "  cat skills    - View my skills",
    "  cat projects  - View my projects",
    "  cd projects   - Go to selected work",
    "  cd services   - Go to services",
    "  cd contact    - Go to contact",
    "  github        - Open GitHub",
    "  linkedin      - Open LinkedIn",
    "  email         - Send me an email",
    "  pwd           - Current directory",
    "  date          - Current date",
    "  clear         - Clear terminal",
    "",
    "TIP: Press TAB to autocomplete commands.",
    "TIP: Use UP and DOWN arrows to browse command history.",
  ],
};

function Terminal() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState([]);
  const [commandHistory, setCommandHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [cursorLeft, setCursorLeft] = useState(0);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const measureRef = useRef(null);
  const timerRef = useRef(null);
  const entryIdRef = useRef(0);

  // Measure typed text to position the blinking cursor.
  useLayoutEffect(() => {
    if (measureRef.current) {
      setCursorLeft(measureRef.current.getBoundingClientRect().width);
    }
  }, [input]);

  // Scroll to the latest terminal output.
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  // Animate terminal output.
  useEffect(() => {
    const latestEntry = entries[entries.length - 1];

    if (!latestEntry || !latestEntry.isTyping) return;

    const entryId = latestEntry.id;
    let position = 0;

    clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      position += 2;

      setEntries((previousEntries) =>
        previousEntries.map((entry) => {
          if (entry.id !== entryId) return entry;

          return {
            ...entry,
            visibleText: entry.fullText.slice(0, position),
            isTyping: position < entry.fullText.length,
          };
        })
      );

      if (position >= latestEntry.fullText.length) {
        clearInterval(timerRef.current);
      }
    }, 12);

    return () => clearInterval(timerRef.current);
  }, [entries.length]);

  // Add output to terminal.
  const addOutput = (command, output) => {
    const text = Array.isArray(output)
      ? output.join("\n")
      : output;

    const id = ++entryIdRef.current;

    setEntries((previousEntries) => [
      ...previousEntries,
      {
        id,
        command,
        fullText: text,
        visibleText: "",
        isTyping: true,
      },
    ]);
  };

  // Navigate to a page section.
  const navigateToSection = (sectionId, command) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

      addOutput(command, `Navigating to ${sectionId}...`);
    } else {
      addOutput(
        command,
        `Error: Section "${sectionId}" was not found.`
      );
    }
  };

  // Execute terminal commands.
  const executeCommand = (rawCommand) => {
    const command = rawCommand.trim().toLowerCase();

    if (!command) return;

    setCommandHistory((previous) => [...previous, rawCommand]);
    setHistoryIndex(-1);
    setInput("");

    if (command === "clear") {
      clearInterval(timerRef.current);
      setEntries([]);
      return;
    }

    if (RESPONSES[command]) {
      addOutput(rawCommand, RESPONSES[command]);
      return;
    }

    switch (command) {
      case "cd projects":
        navigateToSection("selected-work", rawCommand);
        break;

      case "cd services":
        navigateToSection("services", rawCommand);
        break;

      case "cd contact":
        navigateToSection("contact", rawCommand);
        break;

      case "github":
        addOutput(rawCommand, "Opening GitHub profile...");
        window.open(
          "https://github.com/prithewjraj",
          "_blank",
          "noopener,noreferrer"
        );
        break;

      case "linkedin":
        addOutput(rawCommand, "Opening LinkedIn profile...");
        window.open(
          "https://www.linkedin.com/in/prithew-j-raj-aa7621396/",
          "_blank",
          "noopener,noreferrer"
        );
        break;

      case "email":
        addOutput(rawCommand, "Opening email...");
        window.location.href =
          "mailto:contact.prithewjraj@gmail.com";
        break;

      case "pwd":
        addOutput(rawCommand, "/home/prithew/portfolio");
        break;

      case "date":
        addOutput(rawCommand, new Date().toString());
        break;

      default:
        addOutput(
          rawCommand,
          `Command not found: ${command}\nType 'help' to see available commands.`
        );
    }
  };

  // Keyboard controls.
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      executeCommand(input);
    }

    // Autocomplete.
    if (event.key === "Tab") {
      event.preventDefault();

      const value = input.trim().toLowerCase();

      if (!value) return;

      if (value === "ca") {
        setInput("cat ");
        return;
      }

      const matches = COMMANDS.filter((command) =>
        command.startsWith(value)
      );

      if (matches.length === 1) {
        setInput(matches[0]);
      } else if (matches.length > 1) {
        addOutput(value, [
          "Possible matches:",
          ...matches.map((match) => `  ${match}`),
        ]);
      }
    }

    // Previous command.
    if (event.key === "ArrowUp") {
      event.preventDefault();

      if (commandHistory.length === 0) return;

      const newIndex =
        historyIndex === -1
          ? commandHistory.length - 1
          : Math.max(0, historyIndex - 1);

      setHistoryIndex(newIndex);
      setInput(commandHistory[newIndex]);
    }

    // Next command.
    if (event.key === "ArrowDown") {
      event.preventDefault();

      if (historyIndex === -1) return;

      const newIndex = historyIndex + 1;

      if (newIndex >= commandHistory.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    }
  };

  // Clickable command suggestions.
  const handleSuggestionClick = (command) => {
    executeCommand(command);
    inputRef.current?.focus();
  };

  return (
    <section className="terminal-section" id="terminal" >
      <div className="terminal-heading">
        <span className="terminal-eyebrow">
          INTERACTIVE EXPERIENCE
        </span>

        <h2 data-reveal>
          Explore<span>.</span>
        </h2>

        <p>
          A little command line interface. Explore my world through commands.
        </p>
      </div>

      <div className="terminal-outer">

        {/* Outer top label */}
        <div className="terminal-top-label">
          <span>PRITHEW'S TERMINAL</span>
          <span>INTERACTIVE SHELL / 001</span>
        </div>

        {/* Terminal window */}
        <div
          className="terminal-window"
          onClick={() => inputRef.current?.focus()}
        >

          {/* RESTORED HEADER */}
          <div className="terminal-window-header">
            <div className="terminal-window-controls">
              <span className="terminal-control red"></span>
              <span className="terminal-control yellow"></span>
              <span className="terminal-control green"></span>
            </div>

            <span className="terminal-window-title">
              prithewjraj — portfolio
            </span>

            <span className="terminal-header-right">
              bash
            </span>
          </div>

          {/* Terminal body */}
          <div className="terminal-body" ref={bodyRef}>
            <div className="terminal-welcome">
              <p>Welcome to my interactive terminal.</p>
              <p>
                Type <strong>help</strong> to explore available commands.
              </p>
              <br />
            </div>

            {/* Previous commands and output */}
            {entries.map((entry) => (
              <div className="terminal-entry" key={entry.id}>
                <div className="terminal-command-line">
                  <span className="terminal-prompt">
                    prithewjraj@portfolio:~$
                  </span>

                  <span className="terminal-command">
                    {entry.command}
                  </span>
                </div>

                <div className="terminal-output">
                  {entry.visibleText}

                  {entry.isTyping && (
                    <span className="terminal-output-cursor"></span>
                  )}
                </div>
              </div>
            ))}

            {/* Active input line */}
            <div className="terminal-input-line">
              <span className="terminal-prompt">
                prithewjraj@portfolio:~$
              </span>

              <div
                className="terminal-input-wrapper"
                style={{
                  "--cursor-left": `${cursorLeft}px`,
                }}
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck="false"
                  autoFocus
                />

                {/* Invisible text used to measure cursor position */}
                <span
                  ref={measureRef}
                  className="terminal-input-measure"
                >
                  {input}
                </span>

                {/* Moving black cursor */}
                <span className="terminal-input-cursor"></span>
              </div>
            </div>
          </div>

          {/* RESTORED FOOTER */}
          <div className="terminal-window-footer">
            <span>CONNECTED</span>
            <span>UTF-8</span>
          </div>
        </div>

        {/* Clickable suggestions */}
        <div className="terminal-suggestions">
          <span className="terminal-suggestions-label">
            TRY:
          </span>

          {["help", "cat about", "cat skills", "cat projects"].map(
            (command) => (
              <button
                key={command}
                type="button"
                onClick={() => handleSuggestionClick(command)}
              >
                {command}
              </button>
            )
          )}
        </div>

        {/* Outer bottom label */}
        <div className="terminal-bottom-label">
          <span>BUILT WITH REACT</span>
          <span>TYPE A COMMAND TO GET STARTED ↗</span>
        </div>

      </div>
    </section>
  );
}

export default Terminal;