import { CHAT_PROFILE } from "@/lib/chat-profile";

export const dynamic = "force-static";

export function GET() {
  return Response.json(CHAT_PROFILE);
}
