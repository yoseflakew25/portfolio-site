"use client"

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react"
import { MessageCircleIcon, SendIcon, XIcon } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  isChatConfigured,
  streamPortfolioReply,
  type ChatMessage,
} from "@/features/chat/ask"
import { CHAT_SUGGESTIONS } from "@/features/chat/knowledge"

type UiMessage = ChatMessage & { id: string }

const WELCOME: UiMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey — I'm Yosef's assistant. Ask about my work, stack, projects, or how to get in touch.",
}

function TypingDots() {
  return (
    <span
      className="inline-flex items-center gap-1 px-0.5 py-1"
      aria-label="Thinking"
    >
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          className="size-1.5 rounded-full bg-foreground/50"
          animate={{ y: [0, -3, 0], opacity: [0.35, 1, 0.35] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.15,
          }}
        />
      ))}
    </span>
  )
}

function ChatMarkdown({
  content,
  streaming,
}: {
  content: string
  streaming?: boolean
}) {
  return (
    <div
      className={cn(
        "prose prose-sm max-w-none prose-ncdai prose-zinc dark:prose-invert",
        "prose-p:my-1.5 prose-p:leading-relaxed",
        "prose-headings:my-2 prose-headings:text-sm",
        "prose-ol:my-1.5 prose-ul:my-1.5 prose-li:my-0.5",
        "prose-strong:font-semibold",
        "[&>*:first-child]:mt-0 [&>*:last-child]:mb-0"
      )}
    >
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{content}</ReactMarkdown>
      {streaming ? (
        <motion.span
          className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 rounded-sm bg-foreground/70 align-baseline"
          animate={{ opacity: [1, 0.15, 1] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        />
      ) : null}
    </div>
  )
}

export function PortfolioChat() {
  const listId = useId()
  const reduceMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState("")
  const [messages, setMessages] = useState<UiMessage[]>([WELCOME])
  const [pending, setPending] = useState(false)
  const [streamingId, setStreamingId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const configured = isChatConfigured()
  const bottomRef = useRef<HTMLDivElement>(null)
  const abortRef = useRef<AbortController | null>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!open) return
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" })
  }, [messages, open, pending])

  useEffect(() => {
    if (open) {
      inputRef.current?.focus()
    }
  }, [open])

  useEffect(() => {
    return () => abortRef.current?.abort()
  }, [])

  async function ask(question: string) {
    const trimmed = question.trim()
    if (!trimmed || pending) return

    if (!configured) {
      setError(
        "Chat is missing NEXT_PUBLIC_GEMINI_API_KEY. Locally add it to .env.local. On Netlify: Environment variables → add it (Production) → redeploy. Restrict HTTP referrers to https://yoseflakew.com/* in Google AI Studio."
      )
      return
    }

    setError(null)
    setInput("")

    const userMessage: UiMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    }
    const assistantId = `a-${Date.now()}`
    const nextMessages = [...messages, userMessage]

    setMessages([
      ...nextMessages,
      { id: assistantId, role: "assistant", content: "" },
    ])
    setPending(true)
    setStreamingId(assistantId)

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    try {
      const reply = await streamPortfolioReply({
        messages: nextMessages.map(({ role, content }) => ({ role, content })),
        signal: controller.signal,
        onDelta: (text) => {
          setMessages((current) =>
            current.map((message) =>
              message.id === assistantId
                ? { ...message, content: text }
                : message
            )
          )
        },
      })

      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId
            ? { ...message, content: reply || "I couldn't generate a reply." }
            : message
        )
      )
    } catch (err) {
      if (controller.signal.aborted) return
      const message =
        err instanceof Error ? err.message : "Something went wrong."
      setError(message)
      setMessages((current) =>
        current.filter(
          (item) => item.id !== assistantId || item.content.trim().length > 0
        )
      )
    } finally {
      setPending(false)
      setStreamingId(null)
    }
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    void ask(input)
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault()
      void ask(input)
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="secondary"
        size="icon-sm"
        className={cn(
          "[--bottom:0.5rem] sm:[--bottom:1rem] lg:[--bottom:2rem]",
          "fixed bottom-[calc(var(--bottom,0.5rem)+env(safe-area-inset-bottom,0))] left-4 z-50 lg:left-8",
          "border-none shadow-[inset_0_0_1px] shadow-foreground/20"
        )}
        aria-label={open ? "Close chat" : "Open chat about Yosef"}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <XIcon /> : <MessageCircleIcon />}
      </Button>

      <AnimatePresence>
        {open ? (
          <motion.div
            key="portfolio-chat-panel"
            id={listId}
            role="dialog"
            aria-label="Ask about Me"
            initial={reduceMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }
            }
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "[--bottom:3rem] sm:[--bottom:3.5rem] lg:[--bottom:4.5rem]",
              "fixed left-4 z-50 flex h-[min(78vh,40rem)] w-[min(100%-2rem,32rem)] flex-col overflow-hidden rounded-xl border border-border bg-background/95 shadow-lg backdrop-blur-md sm:left-8",
              "bottom-[calc(var(--bottom)+env(safe-area-inset-bottom,0))] dark:border-border/80 dark:bg-popover/95 dark:shadow-black/50"
            )}
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <div className="min-w-0">
                <p className="font-heading text-base font-semibold tracking-tight">
                  Ask about Me
                </p>
                <p className="text-xs text-muted-foreground">
                  Work, projects, stack, and contact
                </p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                aria-label="Close chat"
                onClick={() => setOpen(false)}
              >
                <XIcon />
              </Button>
            </div>

            <div
              className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4"
              aria-live="polite"
            >
              <AnimatePresence initial={false}>
                {messages.map((message) => {
                  const isStreaming =
                    message.id === streamingId && message.role === "assistant"
                  const isWaiting =
                    isStreaming && message.content.trim().length === 0

                  return (
                    <motion.div
                      key={message.id}
                      layout={!reduceMotion}
                      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18, ease: "easeOut" }}
                      className={cn(
                        "max-w-[92%] rounded-xl px-3 py-2.5 text-sm",
                        message.role === "user"
                          ? "ml-auto bg-primary text-primary-foreground"
                          : "bg-muted text-foreground"
                      )}
                    >
                      {message.role === "user" ? (
                        <p className="leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </p>
                      ) : isWaiting ? (
                        <TypingDots />
                      ) : (
                        <ChatMarkdown
                          content={message.content}
                          streaming={isStreaming}
                        />
                      )}
                    </motion.div>
                  )
                })}
              </AnimatePresence>

              {!pending && messages.length <= 1 ? (
                <motion.div
                  className="flex flex-wrap gap-1.5"
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.08 }}
                >
                  {CHAT_SUGGESTIONS.map((suggestion) => (
                    <button
                      key={suggestion}
                      type="button"
                      className="rounded-full border border-border px-2.5 py-1 text-left text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      onClick={() => void ask(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </motion.div>
              ) : null}

              {error ? (
                <p className="text-xs whitespace-pre-wrap text-destructive">
                  {error}
                </p>
              ) : null}
              <div ref={bottomRef} />
            </div>

            <form
              onSubmit={onSubmit}
              className="flex items-end gap-2 border-t border-border p-3"
            >
              <Textarea
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask about experience, projects…"
                rows={1}
                disabled={pending}
                className="max-h-32 min-h-10 resize-none py-2.5 shadow-none"
              />
              <Button
                type="submit"
                size="icon"
                disabled={pending || !input.trim()}
                aria-label="Send message"
                className={cn(pending && "opacity-70")}
              >
                {pending ? (
                  <motion.span
                    className="size-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 0.8,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    aria-hidden
                  />
                ) : (
                  <SendIcon />
                )}
              </Button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}

export default PortfolioChat
