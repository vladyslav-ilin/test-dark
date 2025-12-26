import { Suspense } from "react"
import { FileText, Users, MessageSquare, Clock } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { MetricCard } from "@/components/metric-card"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorMessage } from "@/components/error-message"
import { TrafficLineChart } from "@/components/charts/traffic-line-chart"
import { SignupsBarChart } from "@/components/charts/signups-bar-chart"
import { ConversionPieChart } from "@/components/charts/conversion-pie-chart"
import { Card } from "@/components/ui/card"
import { fetchPosts, fetchUsers, fetchCommentsByPostId } from "@/lib/api"
import { getTrafficData, getSignupsByPlan, getConversionByChannel, getKpiMetrics } from "@/lib/mockMetrics"

async function DashboardContent() {
  try {
    // Fetch data from JSONPlaceholder
    const [posts, users] = await Promise.all([fetchPosts(), fetchUsers()])

    // Get mock metrics
    const trafficData = getTrafficData()
    const signupsData = getSignupsByPlan()
    const conversionData = getConversionByChannel()
    const kpiMetrics = getKpiMetrics()

    // Calculate total comments (from first 10 posts for performance)
    const commentCounts = await Promise.all(posts.slice(0, 10).map((post) => fetchCommentsByPostId(post.id)))
    const totalComments = commentCounts.reduce((sum, comments) => sum + comments.length, 0)

    return (
      <>
        {/* KPI Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <MetricCard label="Total Posts" value={posts.length} icon={FileText} />
          <MetricCard label="Total Users" value={users.length} icon={Users} />
          <MetricCard label="Comments (Sample)" value={totalComments} icon={MessageSquare} />
          <MetricCard
            label={kpiMetrics[0].label}
            value={kpiMetrics[0].value}
            change={kpiMetrics[0].change}
            trend={kpiMetrics[0].trend}
            icon={Clock}
          />
        </div>

        {/* Additional KPI Metrics */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
          {kpiMetrics.slice(1).map((metric) => (
            <MetricCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              change={metric.change}
              trend={metric.trend}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="space-y-8">
          {/* Traffic Overview */}
          <Card className="p-6 bg-neutral-900 border-neutral-800">
            <h2 className="text-xl font-semibold mb-6">Traffic Overview</h2>
            <div className="h-80">
              <TrafficLineChart data={trafficData} />
            </div>
          </Card>

          {/* Signups and Conversion */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="p-6 bg-neutral-900 border-neutral-800">
              <h2 className="text-xl font-semibold mb-6">Signups by Plan</h2>
              <div className="h-80">
                <SignupsBarChart data={signupsData} />
              </div>
            </Card>

            <Card className="p-6 bg-neutral-900 border-neutral-800">
              <h2 className="text-xl font-semibold mb-6">Conversion by Channel</h2>
              <div className="h-80">
                <ConversionPieChart data={conversionData} />
              </div>
            </Card>
          </div>
        </div>
      </>
    )
  } catch (error) {
    return (
      <ErrorMessage
        title="Failed to load dashboard"
        message="Unable to fetch data from the API. Please try again later."
      />
    )
  }
}

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" description="Analytics overview and key metrics" />
      <Suspense fallback={<LoadingSkeleton />}>
        <DashboardContent />
      </Suspense>
    </>
  )
}
