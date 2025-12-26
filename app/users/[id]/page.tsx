import React from "react"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorMessage } from "@/components/error-message"
import { ArrowLeft, Mail, Phone, Globe, MapPin, Building2, FileText } from "lucide-react"
import { fetchUserById, fetchPostsByUserId } from "@/lib/api"

async function UserContent({ id }: { id: string }) {
  try {
    const userId = Number.parseInt(id)
    if (isNaN(userId)) {
      notFound()
    }

    const [user, posts] = await Promise.all([fetchUserById(userId), fetchPostsByUserId(userId)])

    return (
      <div className="space-y-6">
        {/* User Profile */}
        <Card className="p-8">
          <div className="flex items-start gap-6 mb-6">
            <div className="flex-shrink-0 w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold mb-1">{user.name}</h1>
              <p className="text-lg text-muted-foreground mb-4">@{user.username}</p>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${user.email}`} className="hover:text-primary">
                    {user.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <a href={`tel:${user.phone}`} className="hover:text-primary">
                    {user.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Globe className="h-4 w-4 text-muted-foreground" />
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    {user.website}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span>{posts.length} posts</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 pt-6 border-t border-border">
            {/* Address */}
            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Address
              </h2>
              <div className="text-sm space-y-1 text-muted-foreground">
                <p>
                  {user.address.suite} {user.address.street}
                </p>
                <p>
                  {user.address.city}, {user.address.zipcode}
                </p>
              </div>
            </div>

            {/* Company */}
            <div>
              <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Company
              </h2>
              <div className="text-sm space-y-1">
                <p className="font-medium">{user.company.name}</p>
                <p className="text-muted-foreground italic">"{user.company.catchPhrase}"</p>
                <p className="text-xs text-muted-foreground">{user.company.bs}</p>
              </div>
            </div>
          </div>
        </Card>

        {/* User's Posts */}
        <Card className="p-8">
          <h2 className="text-xl font-semibold mb-6">Posts by {user.name}</h2>
          <div className="space-y-4">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/posts/${post.id}`}
                className="block p-4 rounded-lg border border-border hover:border-primary hover:bg-secondary/50 transition-colors"
              >
                <h3 className="font-medium mb-2 hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{post.body}</p>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    )
  } catch (error) {
    return <ErrorMessage title="Failed to load user" message="Unable to fetch user data. The user may not exist." />
  }
}

export default function UserDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = React.use(params)

  return (
    <>
      <div className="mb-6">
        <Link href="/users">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Users
          </Button>
        </Link>
      </div>
      <Suspense fallback={<LoadingSkeleton />}>
        <UserContent id={id} />
      </Suspense>
    </>
  )
}
