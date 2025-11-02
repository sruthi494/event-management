import { getDatabase } from "@/lib/mongodb"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase()

    // Get user from session cookie
    const sessionCookie = request.cookies.get("session")
    if (!sessionCookie) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const session = JSON.parse(sessionCookie.value)

    const events = await db.collection("events").find({ organizerId: session.userId }).sort({ date: 1 }).toArray()

    return NextResponse.json(events)
  } catch (error) {
    console.error("Error fetching user events:", error)
    return NextResponse.json({ error: "Failed to fetch events" }, { status: 500 })
  }
}
