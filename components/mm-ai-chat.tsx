
'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Bot,
  MessageCircle,
  Send,
  X,
  LoaderCircle,
  Sparkles,
} from 'lucide-react'

type Message = {
  role: 'user' | 'assistant'
  content: string
}

export function MMAIChat() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content:
        'Hello! I am MM AI Assistant. Ask me anything in Bangla or English!',
    },
  ])

  const chatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [messages, open])

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return

    const userMessage: Message = {
      role: 'user',
      content: text.trim(),
    }

    const updatedMessages = [...messages, userMessage]

    setMessages(updatedMessages)
    setInput('')
    setLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      })

      if (!response.ok) {
        throw new Error('AI response failed')
      }

const data = await response.json()
const answer = data.answer || 'No response received.'

      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: answer,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Sorry! Something went wrong. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-4 z-[100] flex h-[550px] w-[min(380px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101010] shadow-2xl sm:right-6">

          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#181818] p-4">

            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-red-600 p-2 text-white">
                <Bot size={23} />
              </div>

              <div>
                <h3 className="font-semibold text-white">
                  MM AI Assistant
                </h3>
                <p className="text-xs text-green-400">
                  ● Online · Bangla + English
                </p>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="text-gray-400 hover:text-white"
            >
              <X size={21} />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={chatRef}
            className="flex-1 space-y-4 overflow-y-auto p-4"
          >
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Sparkles size={14} />
              Powered by MM AI
            </div>

            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${
                  message.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === 'user'
                      ? 'bg-red-600 text-white'
                      : 'border border-white/10 bg-[#222] text-gray-100'
                  }`}
                >
                  {message.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <LoaderCircle size={15} className="animate-spin" />
                MM AI is thinking...
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage(input)
            }}
            className="border-t border-white/10 bg-[#181818] p-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#252525] p-2">

              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-2 text-sm text-white outline-none placeholder:text-gray-500"
              />

              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="rounded-lg bg-red-600 p-2 text-white disabled:opacity-40"
              >
                <Send size={18} />
              </button>
            </div>

            <p className="mt-2 text-center text-[10px] text-gray-500">
              MM AI · Your Digital Assistant
            </p>
          </form>
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Open MM AI Assistant"
        className="fixed bottom-5 right-5 z-[100] flex items-center gap-2 rounded-full bg-red-600 px-5 py-3.5 font-semibold text-white shadow-lg transition hover:scale-105"
      >
        {open ? <X size={20} /> : <MessageCircle size={20} />}

        {open ? 'Close' : 'Chat with MM AI'}
      </button>
    </>
  )
}
