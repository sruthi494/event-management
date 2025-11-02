import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary">
      {/* Navigation */}
      <nav className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">EventHub</div>
          <div className="flex gap-4">
            <Link href="/login">
              <Button variant="ghost">Login</Button>
            </Link>
            <Link href="/signup">
              <Button>Sign Up</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
          Discover & Manage Events Effortlessly
        </h1>
        <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Create memorable experiences. Connect with attendees. Manage everything from one place.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <Link href="/events">
            <Button size="lg" className="text-base">
              Browse Events
            </Button>
          </Link>
          <Link href="/events/create">
            <Button size="lg" variant="outline" className="text-base bg-transparent">
              Create Event
            </Button>
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-3xl font-bold text-center mb-12 text-foreground">Why Choose EventHub?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">📅</div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">Easy Event Creation</h3>
            <p className="text-muted-foreground">
              Create and manage events with our intuitive interface. Set dates, prices, and capacity in minutes.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">Attendee Management</h3>
            <p className="text-muted-foreground">
              Track registrations, manage tickets, and communicate with attendees all in one place.
            </p>
          </div>
          <div className="bg-card border border-border rounded-lg p-8 text-center">
            <div className="text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">Powerful Analytics</h3>
            <p className="text-muted-foreground">
              Get insights into your events with detailed analytics and reporting tools.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-12">
          <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to Get Started?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join thousands of event organizers using EventHub to create amazing experiences.
          </p>
          <Link href="/signup">
            <Button size="lg" className="text-base">
              Create Your Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>&copy; 2025 EventHub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
