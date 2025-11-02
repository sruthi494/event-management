import { getDatabase } from "@/lib/mongodb"
import { ObjectId } from "mongodb"
import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const db = await getDatabase()
    const attendee = await db.collection("attendees").findOne({ _id: new ObjectId(params.id) })

    if (!attendee) {
      return NextResponse.json({ error: "Attendee not found" }, { status: 404 })
    }

    return NextResponse.json(attendee)
  } catch (error) {
    console.error("Error fetching attendee:", error)
    return NextResponse.json({ error: "Failed to fetch attendee" }, { status: 500 })
  }
}
