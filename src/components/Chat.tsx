import { Send, X, MessageCircle, AlertCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { v4 as uuidv4 } from "uuid";

const ACCENT = "#D6293F";
const INK = "#171717";
const MUTE = "#6B7280";
const SOFT = "#FBF7F6";
const BASE = "oklch(0.97 0.008 40)";

const RAISED = `0 1px 2px rgba(23,23,23,0.07), 0 10px 18px -6px rgba(23,23,23,0.14), 0 28px 44px -22px rgba(23,23,23,0.16), inset 0 2px 2px rgba(255,255,255,0.95), inset 0 -6px 12px color-mix(in oklab, ${ACCENT} 6%, transparent)`;
const RAISED_SM = `0 1px 2px rgba(23,23,23,0.07), 0 6px 12px -4px rgba(23,23,23,0.14), inset 0 1.5px 1.5px rgba(255,255,255,0.95), inset 0 -4px 8px color-mix(in oklab, ${ACCENT} 6%, transparent)`;
const PRESSED = `inset 0 3px 7px rgba(23,23,23,0.14), inset 0 -2px 3px rgba(255,255,255,0.9)`;
const RED_BODY = {
  backgroundColor: ACCENT,
  backgroundImage:
    "linear-gradient(to bottom, rgba(255,255,255,0.18), transparent 55%)",
  boxShadow: `0 1px 2px color-mix(in oklab, ${ACCENT} 50%, transparent), 0 10px 18px -6px color-mix(in oklab, ${ACCENT} 55%, transparent), inset 0 2px 2px rgba(255,255,255,0.45), inset 0 -4px 8px rgba(23,23,23,0.22)`,
} as const;

const REPLY_TIMEOUT_MS = 45000;

/* Starter questions shown before the conversation begins */
const SUGGESTIONS = [
  "What is Maroon Apron?",
  "How much does it cost?",
  "How long does setup take?",
];

export default function Chat({
  cldImage,
}: {
  cldImage: (publicId: string) => string;
}) {
  const [usermessages, setUserMessages] = useState<string[]>([]);
  const [newinputValue, setnewnputValue] = useState<string>("");
  const [aimessages, setAiMessages] = useState<string[]>([]);
  const [failedReplies, setFailedReplies] = useState<number[]>([]);
  const [chatOpen, setChatOpen] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  // One session id for the whole conversation (created once, not on every render)
  const [sessionId] = useState<string>(() => uuidv4());

  const listRef = useRef<HTMLDivElement>(null);
  const lastReplyRef = useRef<HTMLDivElement>(null);

  // When the user sends a message (or the chat opens), go to the bottom
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [usermessages.length, chatOpen]);

  // When a reply arrives, show it from its first line
  useEffect(() => {
    if (aimessages.length === 0) return;
    lastReplyRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [aimessages.length]);

  // Sends any text (typed message or a tapped suggestion)
  const sendMessage = async (raw: string) => {
    const text = raw.trim();
    if (!text || loading) return;

    // Index this reply will occupy (messages are paired by index)
    const replyIndex = aimessages.length;

    // Show the user's message and clear the box immediately
    setUserMessages((prev) => [...prev, text]);
    setnewnputValue("");
    setLoading(true);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REPLY_TIMEOUT_MS);

    try {
      const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL as
        | string
        | undefined;
      if (!webhookUrl) {
        throw new Error(
          "VITE_N8N_WEBHOOK_URL is not set. Add it to your .env file and restart the dev server."
        );
      }

      const response = await fetch(webhookUrl, {
        method: "POST",
        body: JSON.stringify({ message: text, sessionId }),
        headers: {
          "Content-Type": "application/json",
        },
        signal: controller.signal,
      });

      if (!response.ok) throw new Error(`Request failed: ${response.status}`);

      const data = await response.json();
      const output: unknown = Array.isArray(data)
        ? data[0]?.output
        : data?.output;

      if (typeof output !== "string" || !output.trim()) {
        throw new Error("The assistant returned an empty reply.");
      }

      // Success: show the reply, no error
      setAiMessages((prev) => [...prev, output]);
    } catch (err) {
      console.error("Chat request failed:", err);
      // Placeholder keeps user/AI messages paired; rendered as an error bubble
      setAiMessages((prev) => [...prev, ""]);
      setFailedReplies((prev) => [...prev, replyIndex]);
    } finally {
      clearTimeout(timer);
      setLoading(false);
    }
  };

  const handleMessage = () => sendMessage(newinputValue);

  return (
    <>
      {chatOpen ? (
        <div
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[360px] h-[520px] max-h-[85vh] bg-white rounded-3xl flex flex-col overflow-hidden"
          style={{ boxShadow: RAISED, color: INK }}
        >
          {/* Header */}
          <div
            className="text-white px-5 py-4 flex items-center justify-between"
            style={RED_BODY}
          >
            <div className="flex items-center gap-3">
              <div
                className="h-10 w-10 rounded-xl flex items-center justify-center bg-white"
                style={{
                  boxShadow:
                    "0 4px 8px -3px rgba(23,23,23,0.25), inset 0 1.5px 1px rgba(255,255,255,0.95), inset 0 -3px 5px rgba(23,23,23,0.08)",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-white overflow-hidden"
                  style={{ backgroundColor: ACCENT }}
                >
                  <img
                    src={cldImage("MaroonApron-logo")}
                    alt="Maroon Apron logo"
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
              </div>
              <div>
                <h1 className="font-semibold text-base">Maroon Assistant</h1>
                <p className="text-xs text-white/80">Here to help you</p>
              </div>
            </div>

            <button
              onClick={() => setChatOpen(!chatOpen)}
              aria-label="Close chat"
              className="h-8 w-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition"
            >
              <X size={20} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto p-4 space-y-4"
            style={{ backgroundColor: SOFT }}
          >
            <div className="text-center text-xs" style={{ color: MUTE }}>
              Have a question about Maroon Apron? Ask away!
            </div>

            {/* Conversation starters (disappear once the chat begins) */}
            {usermessages.length === 0 && !loading && (
              <div className="flex flex-col items-center gap-2.5 pt-1">
                {SUGGESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="bg-white text-sm font-medium px-4 py-2.5 rounded-full transition hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6293F]/40"
                    style={{ color: INK, boxShadow: RAISED_SM }}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {Array.from({
              length: Math.max(usermessages.length, aimessages.length),
            }).map((_, index) => (
              <div key={index} className="space-y-3">
                {/* User message */}
                {usermessages[index] && (
                  <div className="flex justify-end">
                    <div
                      className="text-white text-sm leading-relaxed px-4 py-3 rounded-2xl max-w-[80%]"
                      style={{
                        ...RED_BODY,
                        borderBottomRightRadius: "0.35rem",
                      }}
                    >
                      {usermessages[index]}
                    </div>
                  </div>
                )}

                {/* AI response */}
                {aimessages[index] && (
                   <div
                    ref={index === aimessages.length - 1 ? lastReplyRef : undefined}
                  className="flex justify-start scroll-mt-3"
                 >
                    <div
                      className="bg-white text-sm leading-relaxed px-4 py-3 rounded-2xl max-w-[80%]"
                      style={{
                        color: INK,
                        boxShadow: RAISED_SM,
                        borderBottomLeftRadius: "0.35rem",
                      }}
                    >
                      <ReactMarkdown
                        components={{
                          p: ({ children }) => (
                            <p className="mb-2 last:mb-0">{children}</p>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-bold">{children}</strong>
                          ),
                          ul: ({ children }) => (
                            <ul className="list-disc pl-5 mb-2">{children}</ul>
                          ),
                          ol: ({ children }) => (
                            <ol className="list-decimal pl-5 mb-2">
                              {children}
                            </ol>
                          ),
                          li: ({ children }) => (
                            <li className="mb-1">{children}</li>
                          ),
                        }}
                      >
                        {aimessages[index]}
                      </ReactMarkdown>
                    </div>
                  </div>
                )}

                {/* AI error bubble (only when this reply actually failed) */}
                {failedReplies.includes(index) && (
                 <div
                    ref={index === aimessages.length - 1 ? lastReplyRef : undefined}
                  className="flex justify-start scroll-mt-3"
                   role="alert"
                 >
                    <div
                      className="flex items-start gap-2.5 text-sm leading-relaxed px-4 py-3 rounded-2xl max-w-[80%]"
                      style={{
                        color: INK,
                        backgroundColor: `color-mix(in oklab, ${ACCENT} 8%, white)`,
                        boxShadow: `0 1px 2px rgba(23,23,23,0.07), 0 6px 12px -4px color-mix(in oklab, ${ACCENT} 30%, transparent), inset 0 1.5px 1.5px rgba(255,255,255,0.95), inset 0 -4px 8px color-mix(in oklab, ${ACCENT} 8%, transparent)`,
                        borderBottomLeftRadius: "0.35rem",
                      }}
                    >
                      <AlertCircle
                        size={18}
                        className="mt-0.5 shrink-0"
                        style={{ color: ACCENT }}
                      />
                      <span>
                        Sorry, I couldn&apos;t get a reply. Please try sending
                        your message later.
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div
                  className="bg-white px-4 py-3 rounded-2xl text-sm"
                  style={{
                    color: MUTE,
                    boxShadow: RAISED_SM,
                    borderBottomLeftRadius: "0.35rem",
                  }}
                >
                  Thinking...
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 bg-white">
            <div
              className="flex items-center gap-2 rounded-full p-1.5 pl-3 focus-within:ring-2 focus-within:ring-[#D6293F]/40"
              style={{ backgroundColor: BASE, boxShadow: PRESSED }}
            >
              <input
                className="flex-1 bg-transparent px-1 py-2 text-sm focus:outline-none"
                style={{ color: INK }}
                type="text"
                placeholder="Type a message..."
                value={newinputValue}
                onChange={(e) => setnewnputValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleMessage();
                  }
                }}
              />

              <button
                className="text-white h-10 w-10 shrink-0 rounded-full flex items-center justify-center disabled:opacity-50 transition hover:brightness-105 active:scale-95"
                style={RED_BODY}
                disabled={loading}
                onClick={handleMessage}
                aria-label="Send message"
              >
                <Send size={18} />
              </button>
            </div>
            <p
              className="text-center text-[10px] mt-2"
              style={{ color: MUTE }}
            >
              AI-powered assistant
            </p>
          </div>
        </div>
      ) : (
        <button
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 text-white h-14 w-14 rounded-full flex items-center justify-center transition hover:scale-105"
          style={RED_BODY}
          onClick={() => setChatOpen(!chatOpen)}
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
        </button>
      )}
    </>
  );
}