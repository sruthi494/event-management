"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import type { Event } from "@/lib/types"

export function AdminEventsTable() {
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await fetch("/api/admin/events")
        if (!response.ok) throw new Error("Failed to fetch events")
        const data = await response.json()
        setEvents(data)
      } catch (error) {
        console.error("Error fetching events:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const handleStatusChange = async (eventId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/events/${eventId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })
      if (!response.ok) throw new Error("Failed to update event")
      setEvents(events.map((e) => (e._id === eventId ? { ...e, status: newStatus as any } : e)))
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to update event")
    }
  }

  const handleDelete = async (eventId: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return
    try {
      const response = await fetch(`/api/admin/events/${eventId}`, { method: "DELETE" })
      if (!response.ok) throw new Error("Failed to delete event")
      setEvents(events.filter((e) => e._id !== eventId))
    } catch (error) {
      alert(error instanceof Error ? error.message : "Failed to delete event")
    }
  }

  if (loading) {
    return <Spinner />
  }

  return (
    <div className="border rounded-lg overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Organizer</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Attendees</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {events.map((event) => (
            <TableRow key={event._id}>
              <TableCell className="font-medium">{event.title}</TableCell>
              <TableCell>{event.organizer}</TableCell>
              <TableCell>{new Date(event.date).toLocaleDateString()}</TableCell>
              <TableCell>
                {event.attendees} / {event.capacity}
              </TableCell>
              <TableCell>
                <Badge variant={event.status === "upcoming" ? "default" : "secondary"}>{event.status}</Badge>
              </TableCell>
              <TableCell className="space-x-2">
                <Link href={`/events/${event._id}`}>
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                </Link>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() =>
                    handleStatusChange(event._id!, event.status === "cancelled" ? "upcoming" : "cancelled")
                  }
                >
                  {event.status === "cancelled" ? "Restore" : "Cancel"}
                </Button>
                <Button size="sm" variant="destructive" onClick={() => handleDelete(event._id!)}>
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
