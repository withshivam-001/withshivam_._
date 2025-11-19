import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-300 dark:border-gray-800 py-10">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          
          <div>
            <h3 className="text-xs font-semibold tracking-widest text-gray-700 dark:text-gray-300 mb-4">
              PRODUCT
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/demo">View Demo</Link></li>
              <li><Link href="/changelog">Changelog</Link></li>
              <li><Link href="/roadmap">Our Roadmap</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest text-gray-700 dark:text-gray-300 mb-4">
              FEATURES
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/feedback">Feedback Boards</Link></li>
              <li><Link href="/roadmap">Product Roadmap</Link></li>
              <li><Link href="/changelog">Product Changelog</Link></li>
              <li><Link href="/features">All Features</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest text-gray-700 dark:text-gray-300 mb-4">
              RESOURCES
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/glossary">Glossary</Link></li>
              <li><Link href="/request-feature">Request a Feature</Link></li>
              <li><Link href="/docs">Developer Docs</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest text-gray-700 dark:text-gray-300 mb-4">
              POLICIES
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/privacy">Privacy Policy</Link></li>
              <li><Link href="/terms">Terms of Service</Link></li>
              <li><Link href="/legal">All Legal</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest text-gray-700 dark:text-gray-300 mb-4">
              COMPARE
            </h3>
            <ul className="space-y-2 text-gray-600 dark:text-gray-400">
              <li><Link href="/compare/canny">Alternative to Canny.io</Link></li>
              <li><Link href="/compare/beamer">Alternative to Beamer</Link></li>
              <li><Link href="/compare/nolt">Alternative to Nolt.io</Link></li>
              <li><Link href="/compare/uservoice">Alternative to UserVoice</Link></li>
              <li><Link href="/compare/trello">Alternative to Trello</Link></li>
            </ul>
          </div>

        </div>

        <div className="mt-10 text-gray-500 dark:text-gray-400 text-sm flex justify-between items-center">
          <span>© {new Date().getFullYear()} Bruvvv LLC. All rights reserved.</span>

          <div className="flex gap-4">
            <Link href="#">X</Link>
            <Link href="#">Instagram</Link>
            <Link href="#">LinkedIn</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
