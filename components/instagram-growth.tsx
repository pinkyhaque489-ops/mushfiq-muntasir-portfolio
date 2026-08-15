'use client'

const growthPackages = [
  {
    name: 'Starter',
    price: '৳299',
    description: 'Perfect for getting your Instagram profile started.',
    features: [
      'Profile optimization',
      'Content strategy',
      'Audience targeting',
    ],
  },
  {
    name: 'Growth',
    price: '৳599',
    description: 'For creators and businesses looking for consistent growth.',
    features: [
      'Everything in Starter',
      'Targeted promotion',
      'Growth strategy',
      'Performance tracking',
    ],
    popular: true,
  },
  {
    name: 'Pro',
    price: '৳999',
    description: 'A complete growth strategy for your brand.',
    features: [
      'Everything in Growth',
      'Meta Ads strategy',
      'Content planning',
      'Monthly performance report',
    ],
  },
]

export function InstagramGrowth() {
  return (
    <section id="instagram-growth" className="px-5 py-20">
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-primary">
            Instagram Growth
          </p>

          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            Grow Your Instagram
            <span className="text-primary"> Organically.</span>
          </h2>

          <p className="mt-4 text-muted-foreground">
            Build a stronger Instagram presence with targeted promotion,
            content strategy and real audience growth.
          </p>
        </div>

        {/* Packages */}
        <div className="grid gap-6 md:grid-cols-3">
          {growthPackages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 ${
                pkg.popular ? 'ring-1 ring-primary/40' : ''
              }`}
            >

              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-bold text-primary-foreground">
                  MOST POPULAR
                </div>
              )}

              <h3 className="text-xl font-bold">
                {pkg.name}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {pkg.description}
              </p>

              <div className="mt-6">
                <span className="text-3xl font-bold">
                  {pkg.price}
                </span>
                <span className="text-sm text-muted-foreground">
                  {' '} / package
                </span>
              </div>

              <ul className="mt-6 space-y-3">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm"
                  >
                    <span className="text-primary">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href={`https://wa.me/8801745542553?text=${encodeURIComponent(
                  `Hi Mushfiq, I'm interested in the ${pkg.name} Instagram Growth package (${pkg.price}).`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Get Started →
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
