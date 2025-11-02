import { getDatabase } from "@/lib/mongodb"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const db = await getDatabase()
    const body = await request.json()

    const attendee = {
      ...body,
      registeredAt: new Date(),
      status: "registered",
    }

    const result = await db.collection("attendees").insertOne(attendee)

    // Update event attendee count
    await db.collection("events").updateOne({ _id: body.eventId }, { $inc: { attendees: 1 } })

    return NextResponse.json({ _id: result.insertedId, ...attendee }, { status: 201 })
  } catch (error) {
    console.error("Error registering attendee:", error)
    return NextResponse.json({ error: "Failed to register attendee" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const db = await getDatabase()
    const { searchParams } = new URL(request.url)
    const eventId = searchParams.get("eventId")

    const query: any = {}
    if (eventId) {
      query.eventId = eventId
    }

    const attendees = await db.collection("attendees").find(query).toArray()

    return NextResponse.json(attendees)
  } catch (error) {
    console.error("Error fetching attendees:", error)
    return NextResponse.json({ error: "Failed to fetch attendees" }, { status: 500 })
  }
}
