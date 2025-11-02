import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = await getDatabase()
    const { name, email, ticketType } = await request.json()

    // Get event
    const event = await db.collection("events").findOne({ _id: new ObjectId(params.id) })
    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    // Check capacity
    if (event.attendees >= event.capacity) {
      return NextResponse.json({ error: "Event is sold out" }, { status: 400 })
    }

    // Create attendee record
    const attendee = {
      eventId: params.id,
      userId: "guest", // In production, get from session
      email,
      name,
      ticketType,
      status: "registered",
      registeredAt: new Date(),
    }

    const result = await db.collection("attendees").insertOne(attendee)

    // Update event attendee count
    await db.collection("events").updateOne({ _id: new ObjectId(params.id) }, { $inc: { attendees: 1 } })

    return NextResponse.json({ _id: result.insertedId, ...attendee }, { status: 201 })
  } catch (error) {
    console.error("Error registering attendee:", error)
    return NextResponse.json({ error: "Failed to register" }, { status: 500 })
  }
}
