import { Header } from '@/components/header';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-6">
        {/* Hero Section */}
        <section className="py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Find the Best Prices in{' '}
                  <span className="text-primary">Bangladesh</span>
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  AI-powered price comparison across Daraz, Star Tech, Aarong, Chaldal, and 40+ more stores.
                  Never overpay again.
                </p>
              </div>
              <div className="space-x-4">
                <button className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                  Start Tracking Free
                </button>
                <button className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background px-8 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50">
                  View Today&apos;s Deals
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="container space-y-6 py-8 dark:text-white md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
              Powerful Features
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              Everything you need to track prices and find the best deals in Bangladesh
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 md:max-w-[64rem] md:grid-cols-3">
            {[
              { title: 'Price Tracking', desc: 'Monitor prices across 40+ stores' },
              { title: 'AI Matching', desc: 'Find same products across different sites' },
              { title: 'Flash Sale Alerts', desc: 'Never miss a limited-time deal' },
              { title: 'Price History', desc: 'See historical price trends' },
              { title: 'Deal Score', desc: 'AI-calculated deal quality ratings' },
              { title: 'Multi-channel', desc: 'Email, Push, Telegram notifications' },
            ].map((feature, i) => (
              <div key={i} className="relative overflow-hidden rounded-lg border bg-background p-2">
                <div className="flex h-[180px] flex-col justify-between rounded-md p-6">
                  <h3 className="font-bold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Target Stores */}
        <section className="container py-8 dark:text-white md:py-12 lg:py-24">
          <div className="mx-auto flex max-w-[58rem] flex-col items-center space-y-4 text-center">
            <h2 className="font-heading text-3xl leading-[1.1] sm:text-3xl md:text-6xl">
              Supported Stores
            </h2>
            <p className="max-w-[85%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
              We monitor prices from Bangladesh&apos;s top online retailers
            </p>
          </div>
          <div className="mx-auto grid justify-center gap-4 sm:grid-cols-3 md:max-w-[64rem] md:grid-cols-6 pt-8">
            {['Daraz', 'Star Tech', 'Aarong', 'Chaldal', 'Rokomari', 'Foodpanda'].map((store) => (
              <div key={store} className="flex items-center justify-center rounded-lg border bg-muted/50 p-4">
                <span className="font-semibold">{store}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
