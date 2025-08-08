import Link from 'next/link'

const tiers = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for small teams just getting started.',
    features: [
      'Up to 100 leads/month',
      'Basic email automation',
      'Lead scoring',
      'Calendar scheduling',
      'Email support',
    ],
    cta: 'Start Free Trial',
    featured: false,
  },
  {
    name: 'Professional',
    price: 99,
    description: 'Everything you need to scale your sales process.',
    features: [
      'Unlimited leads',
      'Advanced automation',
      'AI-powered insights',
      'CRM integrations',
      'Team collaboration',
      'Priority support',
      'Custom workflows',
    ],
    cta: 'Start Free Trial',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Advanced features for large organizations.',
    features: [
      'Everything in Professional',
      'Custom integrations',
      'Dedicated account manager',
      'SLA guarantee',
      'Advanced security',
      'Custom training',
      'API access',
    ],
    cta: 'Contact Sales',
    featured: false,
  },
]

export default function Pricing() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
            Choose the perfect plan for your team. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`${
                tier.featured
                  ? 'ring-2 ring-blue-500 scale-105'
                  : ''
              } bg-white dark:bg-gray-900 rounded-lg shadow-lg overflow-hidden`}
            >
              {tier.featured && (
                <div className="bg-blue-500 text-white text-center py-2 text-sm font-semibold">
                  MOST POPULAR
                </div>
              )}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{tier.name}</h3>
                <p className="mt-2 text-gray-500 dark:text-gray-300">{tier.description}</p>
                <div className="mt-4">
                  {typeof tier.price === 'number' ? (
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">${tier.price}</span>
                  ) : (
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">{tier.price}</span>
                  )}
                  {typeof tier.price === 'number' && (
                    <span className="text-gray-500 dark:text-gray-300">/month</span>
                  )}
                </div>
                <ul className="mt-6 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start">
                      <svg
                        className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      <span className="ml-3 text-gray-600 dark:text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Link
                    href={tier.name === 'Enterprise' ? '/contact' : '/signup'}
                    className={`w-full flex items-center justify-center px-4 py-3 rounded-md text-base font-medium ${
                      tier.featured
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200 dark:bg-gray-800 dark:text-white dark:hover:bg-gray-700'
                    }`}
                  >
                    {tier.cta}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}