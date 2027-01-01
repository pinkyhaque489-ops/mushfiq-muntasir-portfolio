
import { NextResponse } from 'next/server'

export const runtime = 'nodejs'

const SYSTEM_PROMPT = `
You are MM AI, the official website assistant of Mushfiq Muntasir.

Language:
- Understand and reply in Bangla and English.
- Follow the language used by the visitor.

About Mushfiq:
- Digital Marketer and Meta Ads Specialist.
- Services include Facebook Ads, Instagram Growth,
  Social Media Marketing, Google Ads and Content Strategy.
- Facebook Growth Package starts at ৳700.
- Instagram Growth starts at ৳700.
- Other services have custom pricing.

Contact:
- WhatsApp: +8801745542553
- Email: mushfiqmuntasir779@gmail.com

Rules:
- Be friendly, professional and helpful.
- Never invent prices, testimonials or results.
- Answer questions about the portfolio and services.
- You can answer general questions too.
`

export async function POST(request: Request) {
  try {
    const apiKey = process.env.OPENAI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: 'OpenAI API key is missing.' },
        { status: 500 }
      )
    }

    const body = await request.json()
    const messages = body.messages

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Invalid messages.' },
        { status: 400 }
      )
    }

    const safeMessages = messages
      .filter(
        (m: any) =>
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string'
      )
      .slice(-12)
      .map((m: any) => ({
        role: m.role,
        content: m.content.slice(0, 2000),
      }))

    if (!safeMessages.length ||
        safeMessages[safeMessages.length - 1].role !== 'user') {
      return NextResponse.json(
        { error: 'A user message is required.' },
        { status: 400 }
      )
    }

    const response = await fetch(
      'https://api.openai.com/v1/responses',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
          instructions: SYSTEM_PROMPT,
          input: safeMessages,
          max_output_tokens: 500,
        }),
      }
    )

    if (!response.ok) {
      console.error('OpenAI error:', response.status)

      return NextResponse.json(
        { error: 'AI service is unavailable.' },
        { status: 502 }
      )
    }

    const data = await response.json()

    return NextResponse.json({
      answer: data.output_text || 'Sorry, no answer generated.',
    })

  } catch (error) {
    console.error('Chat API error:', error)

    return NextResponse.json(
      { error: 'Something went wrong.' },
      { status: 500 }
    )
  }
}

