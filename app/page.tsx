export default function Home() {
  const faqs = [
    {
      q: "How does the task breakdown work?",
      a: "Enter your assignment details and due date. We split it into manageable daily tasks with time estimates so you always know what to do next."
    },
    {
      q: "Will I get reminders?",
      a: "Yes. You receive daily email reminders with your scheduled tasks so nothing slips through the cracks."
    },
    {
      q: "Can parents use this too?",
      a: "Absolutely. Parents can monitor progress and receive summary emails to stay informed without micromanaging."
    }
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          Smart Assignment Scheduling
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Stop the last-minute<br />
          <span className="text-[#58a6ff]">assignment panic</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          DeadlineSaver breaks your assignments into daily tasks with time estimates and sends reminders — so you never cram again.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Get Started for $7/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-4">Cancel anytime. No contracts.</p>
      </section>

      {/* How it works */}
      <section className="mb-20 grid sm:grid-cols-3 gap-6 text-center">
        {[
          { icon: "📋", title: "Add Assignment", desc: "Enter the name, subject, and due date." },
          { icon: "🗓️", title: "Get a Daily Plan", desc: "We generate bite-sized tasks spread across available days." },
          { icon: "🔔", title: "Receive Reminders", desc: "Daily emails keep you on track until submission." }
        ].map((step) => (
          <div key={step.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-3xl mb-3">{step.icon}</div>
            <h3 className="text-white font-semibold mb-2">{step.title}</h3>
            <p className="text-[#8b949e] text-sm">{step.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Student Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$7</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited assignments",
              "AI-powered daily task breakdown",
              "Daily email reminders",
              "Parent progress reports",
              "Cancel anytime"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Start Free Trial
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{faq.q}</h3>
              <p className="text-[#8b949e] text-sm">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        &copy; {new Date().getFullYear()} DeadlineSaver. All rights reserved.
      </footer>
    </main>
  );
}
