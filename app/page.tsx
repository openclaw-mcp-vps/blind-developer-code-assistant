export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Accessibility-First Development
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Code Navigation Tools for{" "}
          <span className="text-[#58a6ff]">Visually Impaired Developers</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          A VS Code extension with audio-first code navigation, structure announcements, and voice-guided debugging — built for blind and low-vision developers.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
          aria-label="Get started with Code Assistant for $29 per month"
        >
          Get Started — $29/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. Includes VS Code extension + web dashboard.</p>
      </section>

      {/* Features strip */}
      <section className="max-w-3xl mx-auto px-6 pb-16" aria-label="Key features">
        <ul className="grid sm:grid-cols-3 gap-6 text-center">
          {[
            { icon: "🔊", title: "Audio Navigation", desc: "Hear your code structure read aloud as you move through files" },
            { icon: "🐛", title: "Voice Debugging", desc: "Step through errors with spoken guidance and context" },
            { icon: "⌨️", title: "Screen Reader Ready", desc: "Fully compatible with NVDA, JAWS, and VoiceOver" }
          ].map((f) => (
            <li key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-3xl mb-3" aria-hidden="true">{f.icon}</div>
              <h3 className="font-semibold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20" aria-labelledby="pricing-heading">
        <h2 id="pricing-heading" className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center shadow-lg">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-wide text-sm mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$29</p>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8" aria-label="Plan features">
            {[
              "VS Code extension (audio navigation)",
              "Voice-guided debugging",
              "Web dashboard & settings",
              "NVDA / JAWS / VoiceOver support",
              "Priority email support"
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5" aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
            aria-label="Subscribe to Pro Plan for $29 per month"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <dl className="space-y-6">
          {[
            {
              q: "Which screen readers are supported?",
              a: "The extension is tested and compatible with NVDA, JAWS, and VoiceOver on Windows and macOS. We follow ARIA best practices throughout."
            },
            {
              q: "Do I need any special hardware or software?",
              a: "All you need is VS Code and your existing screen reader. The extension installs in seconds from the VS Code Marketplace and connects to our backend automatically."
            },
            {
              q: "Can I cancel my subscription at any time?",
              a: "Yes. You can cancel anytime from your billing dashboard. You'll retain access until the end of your current billing period with no hidden fees."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <dt className="font-semibold text-white mb-2">{q}</dt>
              <dd className="text-sm text-[#8b949e]">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} Code Assistant for Blind Developers. All rights reserved.
      </footer>
    </main>
  );
}
