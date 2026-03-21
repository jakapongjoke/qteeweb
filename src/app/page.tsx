import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/auth/config';
export default async function Home() {
  const session = await getServerSession(authOptions);

  if (session?.user) {
    redirect('/dashboard');
  }

  return (
    <main className="min-h-screen bg-[#F8FAFC] text-[#0F172A]" style={{ fontFamily: 'system-ui' }}>
      {/* Header */}
      <header 
        style={{
          backgroundColor: '#FFFFFF',
          borderBottom: `1px solid ${'#E2E8F0'}`,
          padding: '16px 0'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <div>
            <h1 
              style={{ 
                fontSize: '20px', 
                fontWeight: 700,
                lineHeight: 1.3,
                color: '#111827'
              }}
            >
              QuotePro
            </h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-6">
            <a href="/" style={{ color: '#111827' }}>Home</a>
            <a href="/register" style={{ color: '#475569', textDecoration: 'underline' }}>Register</a>
            <a href="/terms" style={{ color: '#475569', textDecoration: 'underline' }}>Terms</a>
            <a href="/privacy" style={{ color: '#475569', textDecoration: 'underline' }}>Privacy</a>
            <a href="/login" style={{ color: '#111827' }}>Login</a>
          </nav>

          {/* Mobile menu button */}
          <button className="md:hidden">
            Menu
          </button>
        </div>
      </header>

      {/* Main content */}
      <section 
        className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center" 
        style={{
          backgroundColor: '#F8FAFC',
          color: '#0F172A'
        }}
      >
        <div>
          <h1 
            className="font-semibold"
            style={{ 
              fontSize: '28px', 
              fontWeight: 700, 
              lineHeight: 1.2,
              color: '#111827'
            }}
          >
            Create and send a quote in 30 seconds
          </h1>

          <p 
            className="mt-6"
            style={{ 
              fontSize: '14px', 
              fontWeight: '400',
              lineHeight: 1.5,
              color: '#475569'
            }}
          >
            Turn your meeting notes into a ready-to-send quotation instantly.
            Built for freelancers, consultants, and service businesses who want
            to send quotes faster — before their competitors do.
          </p>

          <div className="mt-8 flex gap-4">
            <button 
              style={{
                height: '44px',
                width: '100%',
                backgroundColor: '#111827',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '10px'
              }}
            >
              Start free
            </button>
            <button 
              style={{
                height: '44px',
                width: '100%',
                backgroundColor: 'transparent',
                color: '#475569',
                border: `1px solid ${'#E2E8F0'}`,
                borderRadius: '10px'
              }}
            >
              Watch demo
            </button>
          </div>
        </div>

        <div 
          style={{
            backgroundColor: '#FFFFFF',
            height: '350px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '16px'
          }}
        >
          <span className="text-[#475569]">App Preview</span>
        </div>
      </section>

      {/* Aurora Flow Component */}
      <section 
        style={{
          backgroundColor: '#FFFFFF',
          padding: '28px 0'
        }}
      >
        <h2 
          className="font-semibold text-center"
          style={{ 
            fontSize: '20px', 
            fontWeight: 600,
            lineHeight: 1.3,
            color: '#111827'
          }}
        >
          Experience the Aurora Flow
        </h2>

        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="hero-container p-6 md:p-8">
              <div className="hero-canvas h-[400px] w-full relative">
                <Canvas
                  camera={{ position: [0, 0, 30], fov: 75 }}
                  gl={{ 
                    antialias: true, 
                    alpha: false,
                    powerPreference: "high-performance"
                  }}
                >
                  <AuroraBackground />
                  <CameraController />
                  
                  {/* Subtle lighting to enhance the aurora effect */}
                  <ambientLight intensity={0.9} />
                  <pointLight 
                    position={[20, 20, 10]} 
                    intensity={0.8} 
                    color="#00cccc"
                    distance={100}
                    decay={2}
                  />
                  <pointLight 
                    position={[-20, -10, 5]} 
                    intensity={0.6} 
                    color="#00ff99"
                    distance={80}
                    decay={2}
                  />
                </Canvas>
              </div>
              
              <div className="hero-content">
                <div className="hero-text text-center px-4 md:px-8">
                  <h1 className="hero-title" style={{ 
                    fontSize: '32px', 
                    fontWeight: 700,
                    lineHeight: 1.2
                  }}>
                    <span className="gradient-text" style={{ animation: "aurora-glow 3s ease-in-out infinite" }}>Aurora Flow</span>
                    <br />
                    Digital Experience
                  </h1>
                  <p className="hero-description mt-4 text-gray-600">
                    Experience the mesmerizing beauty of digital aurora with flowing 
                    patterns and sparkling particles that dance across your screen.
                  </p>
                  <div className="hero-buttons flex justify-center gap-4 mt-6">
                    <button className="btn-primary">Explore</button>
                    <button className="btn-secondary">Learn More</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
</section>
      {/* Features Section */}
      <section 
        style={{
          backgroundColor: '#FFFFFF',
          padding: '28px 0'
        }}
      >
        <h2 
          className="font-semibold text-center"
          style={{ 
            fontSize: '20px', 
            fontWeight: 600,
            lineHeight: 1.3,
            color: '#111827'
          }}
        >
          Turn your ideas into a quote instantly
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            "Quick list → Quote",
            "Handwriting → Quote",
            "Sales call → Quote",
            "Meeting → Quote"
          ].map((item, index) => (
            <div 
              key={index} 
              style={{
                backgroundColor: '#FFFFFF',
                padding: '16px',
                borderRadius: '10px'
              }}
            >
              <h3 className="font-semibold">{item}</h3>
              <p 
                className="mt-2"
                style={{ 
                  fontSize: '12px', 
                  fontWeight: 400,
                  lineHeight: 1.4,
                  color: '#475569'
                }}
              >
                Generate professional quotations instantly.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Section */}
      <section 
        style={{
          backgroundColor: '#FFFFFF',
          padding: '28px 0'
        }}
      >
        <h2 
          className="font-semibold text-center"
          style={{ 
            fontSize: '20px', 
            fontWeight: 600,
            lineHeight: 1.3,
            color: '#111827'
          }}
        >
          Why it matters
        </h2>

        <p 
          className="mt-6 max-w-2xl mx-auto"
          style={{ 
            fontSize: '14px', 
            fontWeight: '400',
            lineHeight: 1.5,
            color: '#475569'
          }}
        >
          Many deals are won by the person who sends the quote first.
          Create and send your quotation right after the meeting.
        </p>
      </section>

      {/* Target Audience Section */}
      <section 
        style={{
          backgroundColor: '#FFFFFF',
          padding: '28px 0'
        }}
      >
        <h2 
          className="font-semibold text-center"
          style={{ 
            fontSize: '20px', 
            fontWeight: 600,
            lineHeight: 1.3,
            color: '#111827'
          }}
        >
          Perfect for
        </h2>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          {[
            "Freelancers",
            "Consultants",
            "Agencies",
            "Contractors",
            "Service businesses"
          ].map((item, index) => (
            <span 
              key={index} 
              style={{
                backgroundColor: '#111827',
                color: '#FFFFFF',
                padding: '6px 12px',
                borderRadius: '10px'
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section 
        style={{
          backgroundColor: '#FFFFFF',
          padding: '28px 0'
        }}
      >
        <h2 
          className="font-semibold text-center"
          style={{ 
            fontSize: '20px', 
            fontWeight: 600,
            lineHeight: 1.3,
            color: '#111827'
          }}
        >
          Start sending quotes faster
        </h2>

        <p 
          className="mt-4 max-w-2xl mx-auto"
          style={{ 
            fontSize: '14px', 
            fontWeight: '400',
            lineHeight: 1.5,
            color: '#475569'
          }}
        >
          Create your first quote in seconds.
        </p>

        <button 
          style={{
            height: '44px',
            width: '100%',
            backgroundColor: '#111827',
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '10px'
          }}
        >
          Start free
        </button>
      </section>

      {/* Footer */}
      <footer 
        style={{
          backgroundColor: '#F8FAFC',
          borderTop: `1px solid ${'#E2E8F0'}`,
          padding: '24px 0'
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 600,
                  color: '#111827'
                }}
              >
                About
              </h3>
              <p 
                className="mt-2"
                style={{ 
                  fontSize: '12px',
                  color: '#475569'
                }}
              >
                Create professional quotes instantly.
              </p>
            </div>

            <div>
              <h3 
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 600,
                  color: '#111827'
                }}
              >
                Links
              </h3>
              <ul className="mt-2 space-y-1 text-center">
                {[
                  "Home",
                  "Register",
                  "Terms",
                  "Privacy"
                ].map((item, index) => (
                  <li key={index}>
                    <a 
                      href={`/${item.toLowerCase()}`}
                      style={{ color: '#475569', textDecoration: 'underline' }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 600,
                  color: '#111827'
                }}
              >
                Contact
              </h3>
              <p 
                className="mt-2"
                style={{ 
                  fontSize: '12px',
                  color: '#475569'
                }}
              >
                support@quotepro.com
              </p>
            </div>

            <div>
              <h3 
                style={{ 
                  fontSize: '14px', 
                  fontWeight: 600,
                  color: '#111827'
                }}
              >
                Social
              </h3>
              <div className="flex justify-center gap-4 mt-2">
                {[
                  "Twitter",
                  "LinkedIn",
                  "GitHub"
                ].map((item, index) => (
                  <a 
                    key={index}
                    href={`#${item}`}
                    style={{ color: '#111827' }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E2E8F0] mt-8 pt-4 text-center">
            <p 
              style={{ 
                fontSize: '12px',
                color: '#475569'
              }}
            >
              © 2026 QuotePro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
