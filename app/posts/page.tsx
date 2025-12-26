"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorMessage } from "@/components/error-message"
import { Search, ExternalLink } from "lucide-react"
import { fetchPosts, fetchUsers } from "@/lib/api"
import type { Post, User } from "@/lib/types"

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [displayCount, setDisplayCount] = useState(20)

  useEffect(() => {
    async function loadData() {
      try {
        const [postsData, usersData] = await Promise.all([fetchPosts(), fetchUsers()])
        setPosts(postsData)
        setUsers(usersData)
      } catch (err) {
        setError("Failed to load posts. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const getUserName = (userId: number) => {
    const user = users.find((u) => u.id === userId)
    return user ? user.name : `User ${userId}`
  }

  const filteredPosts = posts.filter((post) => post.title.toLowerCase().includes(searchQuery.toLowerCase()))

  const displayedPosts = filteredPosts.slice(0, displayCount)

  if (loading) return <LoadingSkeleton />
  if (error) return <ErrorMessage message={error} />

  return (
    <>
      <PageHeader title="Posts" description={`Viewing ${filteredPosts.length} of ${posts.length} posts`} />

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Posts Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {displayedPosts.map((post) => (
          <Link key={post.id} href={`/posts/${post.id}`}>
            <Card className="p-6 h-full hover:border-primary transition-colors cursor-pointer group">
              <div className="flex items-start justify-between gap-2 mb-3">
                <h3 className="font-semibold line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-sm text-muted-foreground line-clamp-3 mb-4">{post.body}</p>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="px-2 py-1 bg-secondary rounded">{getUserName(post.userId)}</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Load More */}
      {displayedPosts.length < filteredPosts.length && (
        <div className="flex justify-center mt-8">
          <Button onClick={() => setDisplayCount((prev) => prev + 20)} variant="outline">
            Load More Posts
          </Button>
        </div>
      )}
    </>
  )
}
