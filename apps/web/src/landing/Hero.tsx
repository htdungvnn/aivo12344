export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-primary/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="space-y-6 text-center lg:col-span-6 lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3.5 py-1.5 text-[12px] leading-4 font-semibold tracking-[0.05em] text-primary">
            <span className="material-symbols-outlined text-[16px]">auto_awesome</span>
            <span>AI-Powered Fitness &amp; Nutrition</span>
          </div>

          <h1 className="font-display text-[36px] leading-[42px] font-bold tracking-[-0.02em] text-white lg:text-[56px] lg:leading-[64px]">
            Your Personal AI Fitness Coach. Built Around You.
          </h1>

          <p className="mx-auto max-w-xl text-[18px] leading-[28px] text-muted lg:mx-0">
            Train smarter, eat better, and understand your progress with personalized AI coaching.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row lg:justify-start">
            <a className="btn-primary primary-glow w-full px-7 py-3.5 sm:w-auto" href="#cta">
              <span>Get Started</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </a>
            <a className="btn-secondary w-full px-7 py-3.5 sm:w-auto" href="#features">
              Explore Features
            </a>
          </div>
        </div>

        <div className="relative flex min-h-[480px] items-center justify-center sm:min-h-[540px] lg:col-span-6">
          {/* Phone 1 (Left): Health Dashboard */}
          <div className="ambient-shadow absolute top-12 left-0 z-10 hidden w-56 -rotate-6 rounded-xl border border-white/10 bg-surface-lowest p-3 sm:block lg:-left-4">
            <div className="space-y-3 rounded-lg bg-surface-low p-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  Health Dashboard
                </span>
                <span className="material-symbols-outlined text-[18px] text-primary">monitoring</span>
              </div>
              <div className="card-inset space-y-1.5 p-3">
                <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  Daily Activity
                </span>
                <span className="font-display block text-[28px] leading-9 font-semibold tracking-[-0.01em] text-white">
                  84%
                </span>
                <div className="progress-track h-2">
                  <div className="progress-fill w-4/5" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="card-inset p-2.5">
                  <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                    Active
                  </span>
                  <span className="font-display text-[20px] leading-7 font-semibold text-white">42m</span>
                </div>
                <div className="card-inset p-2.5">
                  <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                    Goal
                  </span>
                  <span className="font-display text-[20px] leading-7 font-semibold text-primary">
                    On Track
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Phone 2 (Center): AI Workout Coach */}
          <div className="ambient-shadow-lg relative z-20 w-64 rounded-xl border border-white/15 bg-surface-lowest p-3 sm:w-72">
            <div className="relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-lg bg-background p-4 text-white">
              <img
                alt="Athlete performing a bodyweight squat in a bright minimalist studio"
                className="absolute inset-0 h-full w-full object-cover opacity-55"
                src="/stitch/hero-meal.jpg"
              />
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="pill-glass text-[12px] leading-4 font-semibold tracking-[0.05em]">
                    AI Coach
                  </span>
                  <span className="rounded-full bg-primary px-2.5 py-1 text-[12px] leading-4 font-semibold tracking-[0.05em] text-white">
                    Live
                  </span>
                </div>
                <div className="card-inset bg-surface-lowest/90 p-3 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                      Squat
                    </span>
                    <span className="font-display text-[20px] leading-7 font-semibold text-primary">
                      08 / 12
                    </span>
                  </div>
                  <p className="mt-1 flex items-center gap-1 text-[14px] leading-5 text-primary-soft">
                    <span className="material-symbols-outlined text-[16px]">check_circle</span>
                    <span>Keep your back neutral</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Phone 3 (Right): AI Nutrition */}
          <div className="ambient-shadow absolute right-0 bottom-8 z-10 hidden w-56 rotate-6 rounded-xl border border-white/10 bg-surface-lowest p-3 sm:block lg:-right-4">
            <div className="space-y-3 rounded-lg bg-surface-low p-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  AI Nutrition
                </span>
                <span className="material-symbols-outlined text-[18px] text-primary">restaurant</span>
              </div>
              <div className="h-24 overflow-hidden rounded-lg">
                <img
                  alt="Grilled salmon quinoa bowl with avocado and fresh greens"
                  className="h-full w-full object-cover"
                  src="/stitch/coach-workout.jpg"
                />
              </div>
              <div className="card-inset space-y-1 p-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                    Est. Calories
                  </span>
                  <span className="text-[14px] leading-5 font-semibold tracking-[0.02em] text-white">
                    ~550 kcal
                  </span>
                </div>
                <div className="flex justify-between text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  <span>P: 35g</span>
                  <span>C: 65g</span>
                  <span>F: 15g</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
