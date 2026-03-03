import { StreamChat } from 'stream-chat'

const API_KEY = process.env.EXPO_PUBLIC_STREAM_API_KEY!
const SECRET_KEY = process.env.STREAM_SECRET_KEY!

export async function POST(req: Request) {
  const client = StreamChat.getInstance(API_KEY, SECRET_KEY)
  const body = await req.json()
  const userId = body?.userId
  if (!userId) {
    return Response.json({ error: 'userId is required' }, { status: 400 })
  }
  const token = client.createToken(userId)

  return Response.json({ token })
}
