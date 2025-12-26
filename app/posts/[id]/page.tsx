import React from "react"
import { Suspense } from "react"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorMessage } from "@/components/error-message"
import { ArrowLeft, Mail, Globe, Eye, Heart, MousePointerClick } from "lucide-react"
import { fetchPostById, fetchUserById, fetchCommentsByPostId } from "@/lib/api"
import { getPostAnalytics } from "@/lib/mockMetrics"

async function PostContent({ id }: { id: string }) {
  try {
    const postId = Number.parseInt(id)
    if (isNaN(postId)) {
      notFound()
    }

    const [post, comments] = await Promise.all([fetchPostById(postId), fetchCommentsByPostId(postId)])

    const user = await fetchUserById(post.userId)
    const analytics = getPostAnalytics(postId)

    return (
      <div className="space-y-6">
        {/* Post Content */}
        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-4">{post.title}</h1>
          <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{post.body}</p>
        </Card>

        {/* Author Info & Analytics */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Author Info */}
          <Card className="p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold mb-4">About the Author</h2>
            <div className="space-y-3">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-sm text-muted-foreground">@{user.username}</p>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4" />
                  <a href={`mailto:${user.email}`} className="hover:text-primary">
                    {user.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Globe className="h-4 w-4" />
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-primary"
                  >
                    {user.website}
                  </a>
                </div>
              </div>
              <div className="pt-2">
                <p className="text-sm">
                  <span className="font-medium">Company:</span> {user.company.name}
                </p>
                <p className="text-xs text-muted-foreground mt-1">{user.company.catchPhrase}</p>
              </div>
            </div>
          </Card>

          {/* Mock Analytics */}
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4">Post Analytics</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Eye className="h-4 w-4" />
                  <span className="text-sm">Views</span>
                </div>
                <span className="font-semibold">{analytics.views.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">Likes</span>
                </div>
                <span className="font-semibold">{analytics.likes}</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <MousePointerClick className="h-4 w-4" />
                  <span className="text-sm">CTR</span>
                </div>
                <span className="font-semibold">{analytics.ctr}</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Comments */}
        <Card className="p-8">
          <h2 className="text-xl font-semibold mb-6">Comments ({comments.length})</h2>
          <div className="space-y-6">
            {comments.map((comment) => (
              <div key={comment.id} className="pb-6 border-b border-border last:border-0 last:pb-0">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-medium">
                    {comment.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm">{comment.name}</p>
                      <p className="text-xs text-muted-foreground">{comment.email}</p>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{comment.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    )
  } catch (error) {
    return <ErrorMessage title="Failed to load post" message="Unable to fetch post data. The post may not exist." />
  }
}

export default function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = React.use(params)

  return (
    <>
      <div className="mb-6">
        <Link href="/posts">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Posts
          </Button>
        </Link>
      </div>
      <Suspense fallback={<LoadingSkeleton />}>
        <PostContent id={id} />
      </Suspense>
    </>
  )
}
