import { PageHeader } from "@/components/page-header"
import { Card } from "@/components/ui/card"
import { Code2, Database, BarChart3, Layers } from "lucide-react"

export default function AboutPage() {
  const technologies = [
    {
      name: "Next.js 16",
      description: "App Router with server components and streaming",
      icon: Layers,
    },
    {
      name: "TypeScript",
      description: "Strict typing throughout the application",
      icon: Code2,
    },
    {
      name: "Recharts",
      description: "Beautiful, responsive data visualization charts",
      icon: BarChart3,
    },
    {
      name: "JSONPlaceholder",
      description: "Free REST API for testing and prototyping",
      icon: Database,
    },
  ]

  return (
    <>
      <PageHeader title="About" description="Learn about this demo dashboard application" />

      <div className="space-y-6">
        {/* Overview */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-4">Overview</h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              This is a demonstration dashboard application built with modern web technologies. It showcases how to
              create a multi-page analytics dashboard using real API data combined with mock metrics.
            </p>
            <p>
              The application uses{" "}
              <a
                href="https://jsonplaceholder.typicode.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                JSONPlaceholder
              </a>{" "}
              as a free REST API to fetch posts, users, and comments. Mock analytics data is generated on the client to
              simulate real-world dashboard metrics.
            </p>
          </div>
        </Card>

        {/* Technologies */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-6">Technologies Used</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {technologies.map((tech) => {
              const Icon = tech.icon
              return (
                <div key={tech.name} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{tech.name}</h3>
                    <p className="text-sm text-muted-foreground">{tech.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Extending */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-4">How to Extend This Project</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold mb-2">1. Add New Pages</h3>
              <p className="text-sm text-muted-foreground">
                Create new page components in the{" "}
                <code className="px-1 py-0.5 bg-secondary rounded text-foreground">app/</code> directory. Update the
                sidebar navigation in{" "}
                <code className="px-1 py-0.5 bg-secondary rounded text-foreground">components/sidebar.tsx</code> to
                include your new routes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">2. Integrate Real APIs</h3>
              <p className="text-sm text-muted-foreground">
                Replace the JSONPlaceholder endpoints in{" "}
                <code className="px-1 py-0.5 bg-secondary rounded text-foreground">lib/api.ts</code> with your own API.
                Update the TypeScript interfaces in{" "}
                <code className="px-1 py-0.5 bg-secondary rounded text-foreground">lib/types.ts</code> to match your
                data structure.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">3. Add Authentication</h3>
              <p className="text-sm text-muted-foreground">
                Implement authentication using NextAuth.js or similar solutions. Protect routes and add user-specific
                content.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">4. Customize Charts</h3>
              <p className="text-sm text-muted-foreground">
                Extend the chart components in{" "}
                <code className="px-1 py-0.5 bg-secondary rounded text-foreground">components/charts/</code> or add new
                visualization types using Recharts components.
              </p>
            </div>
          </div>
        </Card>

        {/* Features */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-4">Key Features</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Responsive design that works on mobile, tablet, and desktop</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Real-time data fetching with loading and error states</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Interactive charts with tooltips and legends</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Client-side search and filtering</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>Collapsible sidebar navigation for mobile devices</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>TypeScript for type safety and better developer experience</span>
            </li>
          </ul>
        </Card>
      </div>
    </>
  )
}
