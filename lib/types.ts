export interface User {
  _id?: string
  email: string
  password: string
  name: string
  role: "user" | "admin"
  createdAt: Date
  updatedAt: Date
}

export interface Event {
  _id?: string
  title: string
  description: string
  category: string
  date: Date
  time: string
  location: string
  capacity: number
  attendees: number
  price: number
  image: string
  organizer: string
  organizerId: string
  status: "upcoming" | "ongoing" | "completed" | "cancelled"
  createdAt: Date
  updatedAt: Date
}

export interface Attendee {
  _id?: string
  eventId: string
  userId: string
  email: string
  name: string
  ticketType: "standard" | "vip" | "early-bird"
  status: "registered" | "checked-in" | "cancelled"
  registeredAt: Date
}

export interface Session {
  userId: string
  email: string
  name: string
  role: string
}
