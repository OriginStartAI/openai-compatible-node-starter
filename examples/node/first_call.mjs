import 'dotenv/config'
import OpenAI from 'openai'

const apiKey = process.env.ORIGINSTARTAI_API_KEY
const baseURL = process.env.ORIGINSTARTAI_BASE_URL
const model = process.env.ORIGINSTARTAI_MODEL

if (!apiKey || !baseURL || !model) {
  throw new Error('Set ORIGINSTARTAI_API_KEY, ORIGINSTARTAI_BASE_URL, and ORIGINSTARTAI_MODEL in .env')
}

const client = new OpenAI({
  apiKey,
  baseURL,
  timeout: 30_000,
})

const response = await client.chat.completions.create({
  model,
  messages: [
    {
      role: 'system',
      content: 'You are a concise API integration assistant.',
    },
    {
      role: 'user',
      content: 'Reply with one sentence confirming this OpenAI-compatible Node.js call works.',
    },
  ],
})

console.log(response.choices[0]?.message?.content ?? response)

