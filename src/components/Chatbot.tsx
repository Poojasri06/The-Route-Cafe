import { useEffect, useRef, useState } from "react";
import { cafe } from "../data/cafe";
import { quickReplies, reply, type BotReply } from "../lib/bot";

type Msg = { from: "bot" | "user"; text: string; link?: BotReply["link"] };

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: `Hi! I'm the ${cafe.name} assistant. Ask me about the menu, hours, directions or bookings.` },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, open]);

  const send = (text: string) => {
    const t = text.trim();
    if (!t) return;
    const r = reply(t);
    setMsgs((m) => [...m, { from: "user", text: t }, { from: "bot", text: r.text, link: r.link }]);
    setInput("");
  };

  return (
    <>
      {open && (
        <section className="chat" role="dialog" aria-label="Cafe assistant">
          <div className="chat-head">
            <strong>☕ Cafe Assistant</strong>
            <button className="icon-btn light" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
          </div>

          <div className="chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                <span className="pre">{m.text}</span>
                {m.link && (
                  <a
                    href={m.link.href}
                    className="bubble-link"
                    {...(m.link.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : { onClick: () => setOpen(false) })}
                  >
                    {m.link.label} →
                  </a>
                )}
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="chips">
            {quickReplies.map((q) => (
              <button key={q} className="chip" onClick={() => send(q)}>{q}</button>
            ))}
          </div>

          <form
            className="chat-input"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              aria-label="Type your question"
            />
            <button className="btn btn-small" type="submit">Send</button>
          </form>
        </section>
      )}

      <button className="chat-fab" onClick={() => setOpen((o) => !o)} aria-label={open ? "Close chat" : "Open chat"}>
        {open ? "✕" : "💬"}
      </button>
    </>
  );
}
