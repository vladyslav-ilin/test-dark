import { Suspense } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { Card } from "@/components/ui/card"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorMessage } from "@/components/error-message"
import { Building2, MapPin, ExternalLink } from "lucide-react"
import { fetchUsers } from "@/lib/api"

async function UsersContent() {
  try {
    const users = await fetchUsers()

    return (
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <Link key={user.id} href={`/users/${user.id}`}>
            <Card className="p-6 h-full hover:border-primary transition-colors cursor-pointer group">
              <div className="flex items-start justify-between gap-2 mb-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-lg font-semibold">
                  {user.name.charAt(0)}
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="space-y-2">
                <div>
                  <h3 className="font-semibold group-hover:text-primary transition-colors">{user.name}</h3>
                  <p className="text-sm text-muted-foreground">@{user.username}</p>
                </div>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <div className="flex flex-col gap-1 pt-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Building2 className="h-3 w-3" />
                    <span>{user.company.name}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" />
                    <span>{user.address.city}</span>
                  </div>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    )
  } catch (error) {
    return <ErrorMessage title="Failed to load users" message="Unable to fetch users data. Please try again later." />
  }
}

export default function UsersPage() {
  return (
    <>
      <PageHeader title="Users" description="Browse all users" />
      <Suspense fallback={<LoadingSkeleton />}>
        <UsersContent />
      </Suspense>
    </>
  )
}
