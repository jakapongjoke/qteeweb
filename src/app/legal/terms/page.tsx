// src/app/legal/terms/page.tsx
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Our terms of service explain the rules and guidelines for using our platform.',
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex justify-between items-center">
        <nav>
          <ul className="flex space-x-6">
            <li><a href="/" className="text-blue-600 font-medium">Home</a></li>
            <li><a href="/register" className="text-gray-600 hover:text-blue-600">Register</a></li>
            <li><a href="/privacy" className="text-gray-600 hover:text-blue-600">Privacy</a></li>
            <li><a href="/terms" className="text-gray-600 hover:text-blue-600">Terms</a></li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Terms of Service</h2>
          
          {/* Introduction Section */}
          <section className="mb-8">
            <p className="text-gray-700 leading-relaxed">
              Welcome to our platform. By using this service, you agree to these terms and conditions.
              Please read them carefully before proceeding.
            </p>
          </section>

          {/* Service Description Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              What We Provide
            </h3>
            <p className="text-gray-700 leading-relaxed">
              Our platform provides [describe your service here]. We strive to provide the best possible experience for our users.
            </p>
          </section>

          {/* User Responsibilities Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              Your Responsibilities
            </h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Use our service in accordance with the law</li>
              <li>• Be respectful to other users</li>
              <li>• Do not share your account credentials</li>
              <li>• Report any issues or concerns</li>
            </ul>
          </section>

          {/* Limitations Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              Limitations
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We are not responsible for any damages that may occur while using our service.
              This includes but is not limited to financial losses, data loss, or other damages.
            </p>
          </section>

          {/* Changes Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              Changes to Terms
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We reserve the right to change these terms at any time. We will notify you of significant changes.
            </p>
          </section>

          {/* Contact Section */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Contact Us</h3>
            <p className="text-gray-700 leading-relaxed">
              If you have questions about our terms of service or how we operate, please contact us at:
            </p>
            <div className="mt-2 space-y-1 text-gray-600">
              <p>• Email: support@example.com</p>
              <p>• Phone: +1 (555) 123-4567</p>
              <p>• Address: 123 Terms Street, Law City, DC 12345</p>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-sm text-gray-500">
              © 2025 Your Company. All rights reserved.
            </p>
          </footer>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 px-4 py-3 flex justify-between items-center text-sm text-gray-600">
        <div>© 2025 Your Company</div>
        <nav>
          <ul className="flex space-x-6">
            <li><a href="/privacy" className="hover:text-blue-600">Privacy Policy</a></li>
            <li><a href="/terms" className="hover:text-blue-600">Terms of Service</a></li>
            <li><a href="/" className="hover:text-blue-600">Home</a></li>
          </ul>
        </nav>
      </footer>
    </div>
  );
}