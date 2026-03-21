// src/app/legal/privacy/page.tsx
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Our privacy policy explains how we handle user data and protect your information.',
}

export default function PrivacyPage() {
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
          <h2 className="text-xl font-semibold text-gray-900 mb-6">How We Protect Your Information</h2>
          
          {/* Data Collection Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              What Information We Collect
            </h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Personal information you provide when creating an account</li>
              <li>• Contact details (email, phone number)</li>
              <li>• Usage data and analytics collected through our services</li>
              <li>• IP addresses and device information for security purposes</li>
            </ul>
          </section>

          {/* Data Use Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              How We Use Your Information
            </h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• To provide and improve our services</li>
              <li>• For communication about your account or services</li>
              <li>• To send you important notifications and updates</li>
              <li>• For security and fraud prevention purposes</li>
            </ul>
          </section>

          {/* Data Sharing Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              Information We Share
            </h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• With service providers who help us operate our platform</li>
              <li>• With third-party partners for marketing and analytics (with your consent)</li>
              <li>• As required by law or to protect our rights</li>
            </ul>
          </section>

          {/* Security Measures Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              Security Measures
            </h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Encryption of sensitive data</li>
              <li>• Regular security audits and updates</li>
              <li>• Access controls to protect your information</li>
              <li>• Monitoring for suspicious activity</li>
            </ul>
          </section>

          {/* Your Rights Section */}
          <section className="mb-8">
            <h3 className="text-lg font-medium text-gray-800 mb-4 flex items-center">
              <span className="w-1 h-5 bg-blue-500 rounded mr-3"></span>
              Your Rights
            </h3>
            <ul className="space-y-2 text-gray-700 ml-6">
              <li>• Access and update your personal information</li>
              <li>• Request deletion of your data (where applicable)</li>
              <li>• Opt-out of marketing communications</li>
              <li>• Complain about our privacy practices</li>
            </ul>
          </section>

          {/* Contact Information */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-medium text-gray-800 mb-4">Contact Us</h3>
            <p className="text-gray-700">
              If you have questions about our privacy policy or how we handle your data, please contact us at:
            </p>
            <div className="mt-2 space-y-1 text-gray-600">
              <p>• Email: support@example.com</p>
              <p>• Phone: +1 (555) 123-4567</p>
              <p>• Address: 123 Privacy Street, Data City, DC 12345</p>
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