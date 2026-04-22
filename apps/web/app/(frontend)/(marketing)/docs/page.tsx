import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Documentation — Quantum AI',
  description: 'Learn how to use Quantum AI to build and deploy AI-powered web applications.',
}

const sections = [
  {
    title: 'Getting Started',
    description: 'Set up your account and create your first project in minutes.',
    items: [
      { title: 'Introduction', description: 'What is Quantum AI and how does it work?' },
      { title: 'Quick Start', description: 'Create and deploy your first app.' },
      { title: 'Account Setup', description: 'Configure your workspace and team.' },
    ],
  },
  {
    title: 'AI Code Generation',
    description: 'Use natural language to build complete web applications.',
    items: [
      { title: 'Prompt Guide', description: 'Write effective prompts for better results.' },
      { title: 'Supported Models', description: 'Claude, GPT-4, Gemini, DeepSeek and more.' },
      { title: 'Context Management', description: 'Manage your conversation context.' },
    ],
  },
  {
    title: 'Editor & Sandbox',
    description: 'Write, preview, and run your code in a secure environment.',
    items: [
      { title: 'Code Editor', description: 'Syntax highlighting and IntelliSense.' },
      { title: 'Live Preview', description: 'See your changes in real-time.' },
      { title: 'Sandbox Execution', description: 'Run code securely with E2B or Daytona.' },
    ],
  },
  {
    title: 'Deployment',
    description: 'Deploy your applications to Cloudflare Workers globally.',
    items: [
      { title: 'One-Click Deploy', description: 'Deploy to the edge in seconds.' },
      { title: 'Custom Domains', description: 'Connect your own domain.' },
      { title: 'Environment Variables', description: 'Manage secrets and configuration.' },
    ],
  },
  {
    title: 'Teams & Organizations',
    description: 'Collaborate with your team on shared projects.',
    items: [
      { title: 'Invite Members', description: 'Add teammates and set permissions.' },
      { title: 'Project Sharing', description: 'Share and fork projects.' },
      { title: 'Billing', description: 'Manage your subscription and usage.' },
    ],
  },
  {
    title: 'API Reference',
    description: 'Integrate Quantum AI into your own tools and workflows.',
    items: [
      { title: 'REST API', description: 'Full API reference documentation.' },
      { title: 'Webhooks', description: 'React to deployment and build events.' },
      { title: 'SDK', description: 'Official client libraries.' },
    ],
  },
]

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Documentation
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Everything you need to build, deploy, and scale AI-powered web applications with Quantum AI.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-primary/60 mx-auto rounded-full mt-6" />
        </div>

        {/* Search placeholder */}
        <div className="glass-2 rounded-xl p-4 mb-12 flex items-center gap-3 max-w-xl mx-auto">
          <svg className="w-5 h-5 text-muted-foreground flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-muted-foreground text-sm">Search documentation...</span>
        </div>

        {/* Sections grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section) => (
            <div key={section.title} className="glass-2 rounded-xl p-6 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-foreground mb-1">{section.title}</h2>
                <p className="text-muted-foreground text-sm">{section.description}</p>
              </div>
              <ul className="space-y-3">
                {section.items.map((item) => (
                  <li key={item.title}>
                    <div className="group flex items-start gap-3 cursor-default">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="glass-3 rounded-xl p-8 text-center mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-3">Need help?</h3>
          <p className="text-muted-foreground mb-6">
            Can't find what you're looking for? Our team is here to help.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Contact Support
          </Link>
        </div>
      </div>
    </div>
  )
}
