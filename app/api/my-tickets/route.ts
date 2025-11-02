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

    // Get attendee records for user
    const tickets = await db
      .collection("attendees")
      .find({ userId: session.userId })
      .sort({ registeredAt: -1 })
      .toArray()

    // Enrich with event details
    const enrichedTickets = await Promise.all(
      tickets.map(async (ticket) => {
        const event = await db.collection("events").findOne({ _id: ticket.eventId })
        return {
          ...ticket,
          eventTitle: event?.title,
          eventDate: event?.date,
        }
      }),
    )

    return NextResponse.json(enrichedTickets)
  } catch (error) {
    console.error("Error fetching tickets:", error)
    return NextResponse.json({ error: "Failed to fetch tickets" }, { status: 500 })
  }
}
