"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Spinner } from "@/components/ui/spinner"
import type { Attendee } from "@/lib/types"

export default function ConfirmationPage() {
  const params = useParams()
  const [attendee, setAttendee] = useState<Attendee | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAttendee = async () => {
      try {
        const response = await fetch(`/api/attendees/${params.id}`)
        if (!response.ok) throw new Error("Confirmation not found")
        const data = await response.json()
        setAttendee(data)
      } catch (error) {
        console.error("Error fetching confirmation:", error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) fetchAttendee()
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    )
  }

  if (!attendee) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b border-border">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <Link href="/events">
              <Button variant="ghost">← Back to Events</Button>
            </Link>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-8">
          <p className="text-muted-foreground">Confirmation not found</p>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary">EventHub</h1>
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8">
        <Card>
          <CardHeader className="text-center">
            <div className="mb-4 text-4xl">✓</div>
            <CardTitle className="text-2xl">Registration Confirmed!</CardTitle>
            <CardDescription>Your ticket has been successfully registered</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted p-4 rounded-lg space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Name</span>
                <span className="font-semibold">{attendee.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Email</span>
                <span className="font-semibold">{attendee.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ticket Type</span>
                <Badge>{attendee.ticketType}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="outline">{attendee.status}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Registered At</span>
                <span className="font-semibold">{new Date(attendee.registeredAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                A confirmation email has been sent to <strong>{attendee.email}</strong>. Please check your inbox for
                your ticket details.
              </p>
            </div>

            <div className="flex gap-4">
              <Link href="/events" className="flex-1">
                <Button className="w-full">Browse More Events</Button>
              </Link>
              <Link href="/my-tickets" className="flex-1">
                <Button variant="outline" className="w-full bg-transparent">
                  View My Tickets
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
