import { getDatabase } from "@/lib/mongodb"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const db = await getDatabase()

    const totalUsers = await db.collection("users").countDocuments()
    const totalEvents = await db.collection("events").countDocuments({ status: { $ne: "cancelled" } })
    const totalAttendees = await db.collection("attendees").countDocuments()

    const revenueResult = await db
      .collection("events")
      .aggregate([
        {
          $group: {
            _id: null,
            totalRevenue: {
              $sum: { $multiply: ["$price", "$attendees"] },
            },
          },
        },
      ])
      .toArray()

    const totalRevenue = revenueResult[0]?.totalRevenue || 0

    return NextResponse.json({
      totalUsers,
      totalEvents,
      totalAttendees,
      totalRevenue,
    })
  } catch (error) {
    console.error("Error fetching stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
