import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AdminStats } from "@/components/admin-stats"
import { AdminUsersTable } from "@/components/admin-users-table"
import { AdminEventsTable } from "@/components/admin-events-table"

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <Link href="/">
            <h1 className="text-2xl font-bold text-primary">EventHub Admin</h1>
          </Link>
          <nav className="flex gap-4">
            <Link href="/events">
              <Button variant="ghost">Browse Events</Button>
            </Link>
            <Link href="/api/auth/logout">
              <Button variant="outline">Logout</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Dashboard</h2>
            <p className="text-muted-foreground">Manage users, events, and view platform statistics</p>
          </div>

          <AdminStats />

          <Tabs defaultValue="events" className="w-full">
            <TabsList>
              <TabsTrigger value="events">Events</TabsTrigger>
              <TabsTrigger value="users">Users</TabsTrigger>
            </TabsList>

            <TabsContent value="events" className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-4">All Events</h3>
                <AdminEventsTable />
              </div>
            </TabsContent>

            <TabsContent value="users" className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold mb-4">All Users</h3>
                <AdminUsersTable />
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  )
}
