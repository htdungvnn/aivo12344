const FEATURES = [
  {
    icon: 'calendar_month',
    title: 'Personalized Fitness Plans',
    description:
      'Adaptive weekly workout schedules built around your fitness level, available time, and personal goals.',
    preview: (
      <div className="card-inset flex flex-col gap-2 p-3">
        <div className="flex items-center justify-between text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
          <span>Mon • Strength</span>
          <span className="text-primary-soft">Done</span>
        </div>
        <div className="flex items-center justify-between text-[12px] leading-4 font-semibold tracking-[0.05em] text-white">
          <span>Wed • Mobility</span>
          <span className="text-primary">Today</span>
        </div>
      </div>
    ),
  },
  {
    icon: 'videocam',
    title: 'Real-Time AI Workout Coach',
    description:
      'Camera-based pose tracking counts repetitions automatically and provides live form guidance.',
    preview: (
      <div className="card-inset flex items-center justify-between p-3">
        <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-white">
          Rep Counter
        </span>
        <span className="rounded-full bg-primary/20 px-2.5 py-1 text-[12px] leading-4 font-semibold tracking-[0.05em] text-primary">
          08 / 12
        </span>
      </div>
    ),
  },
  {
    icon: 'photo_camera',
    title: 'Smarter Nutrition Tracking',
    description:
      'Snap a photo of your meal to get instant AI-estimated calories and macronutrient breakdowns.',
    preview: (
      <div className="card-inset flex items-center justify-between p-3">
        <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-white">
          Meal Scan
        </span>
        <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-primary-soft">
          ~550 kcal
        </span>
      </div>
    ),
  },
  {
    icon: 'monitoring',
    title: 'Understand Your Progress',
    description:
      'Visualize your consistency, weight trends, and daily activity completion in one clear dashboard.',
    preview: (
      <div className="card-inset flex items-center gap-2 p-3">
        <div className="progress-track flex-1 h-2">
          <div className="progress-fill w-3/4" />
        </div>
        <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-white">75%</span>
      </div>
    ),
  },
] as const

function StepConnectors() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {[25, 50, 75].map((left) => (
        <div
          className="absolute top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 items-center text-primary"
          key={left}
          style={{ left: `${left}%` }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
          <span className="h-[2px] w-3 bg-primary/40" />
          <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
        </div>
      ))}
    </div>
  )
}

export function Features() {
  return (
    <section className="bg-surface-lowest py-20 lg:py-28" id="features">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Everything You Need to Reach Your Goals
          </h2>
          <p className="text-[18px] leading-[28px] text-muted">
            One intelligent companion for training, nutrition, and personal progress.
          </p>
        </div>

        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature) => (
            <article
              className="card ambient-shadow flex flex-col justify-between space-y-6 p-6 transition-transform duration-200 hover:-translate-y-1"
              key={feature.title}
            >
              <div className="space-y-4">
                <span className="icon-tile">
                  <span className="material-symbols-outlined">{feature.icon}</span>
                </span>
                <h3 className="font-display text-[20px] leading-7 font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="text-[14px] leading-5 text-muted">{feature.description}</p>
              </div>
              {feature.preview}
            </article>
          ))}
          <StepConnectors />
        </div>
      </div>
    </section>
  )
}

const STEPS = [
  {
    number: '1',
    title: 'Create Your Profile',
    description: 'Share your goals, fitness level, and preferences in minutes.',
  },
  {
    number: '2',
    title: 'Get Your AI Plan',
    description: 'Receive a tailored workout and nutrition routine built around your day.',
  },
  {
    number: '3',
    title: 'Train & Track',
    description: 'Follow guided workouts with live rep counting and log meals with a photo.',
  },
  {
    number: '4',
    title: 'Review & Improve',
    description: 'Track your trends and let AIVO refine your plan as you progress.',
  },
] as const

export function HowItWorks() {
  return (
    <section className="bg-background py-20 lg:py-28" id="how-it-works">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-2xl space-y-3 text-center">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Your Fitness Journey, Simplified
          </h2>
        </div>
        <div className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <article className="card ambient-shadow space-y-3 p-6" key={step.number}>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-[14px] leading-5 font-semibold tracking-[0.02em] text-white">
                {step.number}
              </span>
              <h3 className="font-display text-[20px] leading-7 font-semibold text-white">
                {step.title}
              </h3>
              <p className="text-[14px] leading-5 text-muted">{step.description}</p>
            </article>
          ))}
          <StepConnectors />
        </div>
      </div>
    </section>
  )
}
