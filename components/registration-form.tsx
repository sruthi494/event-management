"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Event } from "@/lib/types"

interface RegistrationFormProps {
  event: Event
}

const TICKET_TYPES = [
  { value: "standard", label: "Standard Ticket" },
  { value: "vip", label: "VIP Ticket (+$50)" },
  { value: "early-bird", label: "Early Bird Ticket (-$10)" },
]

export function RegistrationForm({ event }: RegistrationFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    ticketType: "standard",
  })

  const getTicketPrice = () => {
    const basePrice = event.price
    switch (formData.ticketType) {
      case "vip":
        return basePrice + 50
      case "early-bird":
        return Math.max(0, basePrice - 10)
      default:
        return basePrice
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSelectChange = (value: string) => {
    setFormData({
      ...formData,
      ticketType: value as "standard" | "vip" | "early-bird",
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const response = await fetch(`/api/events/${event._id}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          ticketPrice: getTicketPrice(),
        }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Registration failed")
      }

      const registration = await response.json()
      router.push(`/confirmation/${registration._id}`)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }

  const spotsLeft = event.capacity - event.attendees

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>Register for Event</CardTitle>
        <CardDescription>{event.title}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {spotsLeft <= 0 && (
            <Alert variant="destructive">
              <AlertDescription>This event is sold out</AlertDescription>
            </Alert>
          )}

          <div>
            <label className="text-sm font-medium">Full Name</label>
            <Input name="name" placeholder="Your name" value={formData.name} onChange={handleChange} required />
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <Input
              name="email"
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Ticket Type</label>
            <Select value={formData.ticketType} onValueChange={handleSelectChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {TICKET_TYPES.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="bg-muted p-4 rounded-lg space-y-2">
            <div className="flex justify-between">
              <span className="text-sm">Ticket Price:</span>
              <span className="font-semibold">${getTicketPrice().toFixed(2)}</span>
            </div>
            <div className="border-t border-border pt-2 flex justify-between">
              <span className="font-medium">Total:</span>
              <span className="text-lg font-bold">${getTicketPrice().toFixed(2)}</span>
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={loading || spotsLeft <= 0}>
            {loading ? "Processing..." : "Proceed to Checkout"}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            {spotsLeft} spot{spotsLeft !== 1 ? "s" : ""} available
          </p>
        </form>
      </CardContent>
    </Card>
  )
}
