const features = [
  {
    name: 'AI-Powered Lead Scoring',
    description: 'Automatically identify and prioritize your hottest leads using machine learning algorithms.',
    icon: '🎯',
  },
  {
    name: 'Automated Email Sequences',
    description: 'Create personalized email campaigns that nurture leads and close deals on autopilot.',
    icon: '📧',
  },
  {
    name: 'Real-time Analytics',
    description: 'Track performance metrics and gain actionable insights with comprehensive dashboards.',
    icon: '📊',
  },
  {
    name: 'CRM Integration',
    description: 'Seamlessly connect with Salesforce, HubSpot, and other popular CRM platforms.',
    icon: '🔗',
  },
  {
    name: 'Smart Calendar Scheduling',
    description: 'Let prospects book meetings directly on your calendar without back-and-forth emails.',
    icon: '📅',
  },
  {
    name: 'Team Collaboration',
    description: 'Share leads, notes, and strategies with your team in real-time for better coordination.',
    icon: '👥',
  },
]

export default function Features() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            Everything You Need to Close More Deals
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-300">
            Powerful features designed to streamline your sales process and boost productivity.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.name} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 dark:bg-blue-900 text-3xl mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white">{feature.name}</h3>
                <p className="mt-2 text-base text-gray-500 dark:text-gray-300">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}