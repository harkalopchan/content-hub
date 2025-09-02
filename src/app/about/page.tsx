import { siteConfig } from '@/lib/config'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About {siteConfig.title}
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A modern content hub built with Next.js, featuring blog posts, tutorials, and resources for developers.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <h2>Our Mission</h2>
          <p>
            We're passionate about sharing knowledge and helping developers build better web applications. 
            Our content hub serves as a central resource for tutorials, guides, and insights about modern web development.
          </p>

          <h2>What We Cover</h2>
          <ul>
            <li><strong>Next.js Development:</strong> Tutorials and guides for building modern React applications</li>
            <li><strong>CSS & Styling:</strong> Tips and techniques for creating beautiful user interfaces</li>
            <li><strong>Web Development:</strong> Best practices and modern development workflows</li>
            <li><strong>Technology Insights:</strong> Analysis and commentary on the latest web technologies</li>
          </ul>

          <h2>Our Approach</h2>
          <p>
            We believe in practical, hands-on learning. Every article and tutorial is designed to be immediately 
            applicable to real-world projects. We focus on modern tools and techniques that help developers 
            build better, faster, and more maintainable applications.
          </p>

          <h2>Get Involved</h2>
          <p>
            We welcome contributions from the community! Whether you want to share your knowledge, 
            suggest topics, or help improve our content, we'd love to hear from you.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
            <h3 className="text-blue-900 font-semibold mb-2">Contact Information</h3>
            <p className="text-blue-800 mb-4">
              Have questions or suggestions? We'd love to hear from you!
            </p>
            <div className="space-y-2 text-blue-800">
              <p>📧 Email: <a href="mailto:contact@example.com" className="underline hover:text-blue-600">contact@example.com</a></p>
              <p>🐦 Twitter: <a href="https://twitter.com/example" className="underline hover:text-blue-600">@example</a></p>
              <p>💻 GitHub: <a href="https://github.com/example" className="underline hover:text-blue-600">github.com/example</a></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
