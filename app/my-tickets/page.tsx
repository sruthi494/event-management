"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import type { Attendee } from "@/lib/types"

interface TicketWithEvent extends Attendee {
  eventTitle?: string
  eventDate?: string
}

export default function MyTicketsPage() {
  const [tickets, setTickets] = useState<TicketWithEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch("/api/my-tickets")
        if (!response.ok) throw new Error("Failed to fetch tickets")
        const data = await response.json()
        setTickets(data)
      } catch (error) {
        console.error("Error fetching tickets:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary">EventHub</h1>
          </Link>
          <nav className="flex gap-4">
            <Link href="/events">
              <Button variant="ghost">Browse Events</Button>
            </Link>
            <Link href="/profile">
              <Button variant="ghost">Profile</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold mb-8">My Tickets</h2>

        {loading ? (
          <div className="flex justify-center py-12">
            <Spinner />
          </div>
        ) : tickets.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tickets.map((ticket) => (
              <Card key={ticket._id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex-1">
                      <CardTitle className="line-clamp-2">{ticket.eventTitle || "Event"}</CardTitle>
                      <CardDescription>{ticket.name}</CardDescription>
                    </div>
                    <Badge variant={ticket.status === "checked-in" ? "default" : "secondary"}>{ticket.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Email</span>
                      <span>{ticket.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Ticket Type</span>
                      <span className="font-semibold">{ticket.ticketType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Registered</span>
                      <span>{new Date(ticket.registeredAt).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <Link href={`/events/${ticket.eventId}`}>
                    <Button variant="outline" className="w-full bg-transparent">
                      View Event
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">You haven't registered for any events yet</p>
            <Link href="/events">
              <Button>Browse Events</Button>
            </Link>
          </div>
        )}
      </main>
    </div>
  )
}
