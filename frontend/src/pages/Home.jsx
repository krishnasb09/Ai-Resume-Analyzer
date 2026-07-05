import FeatureCard from '../components/FeatureCard'
import Hero from '../components/Hero'
import { features } from '../utils/resultData'

function Home() {
  return (
    <main>
      <Hero />
      <section className="border-y border-slate-100 bg-slate-50/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Features</p>
            <h2 className="mt-3 text-3xl font-black tracking-normal text-slate-950 sm:text-4xl">
              Resume insights built for focused applications
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureCard index={index} key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
