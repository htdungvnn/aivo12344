const POSE_JOINTS = [
  { cx: 100, cy: 80, r: 5 },
  { cx: 78, cy: 118, r: 4 },
  { cx: 122, cy: 118, r: 4 },
  { cx: 72, cy: 175, r: 4 },
  { cx: 128, cy: 175, r: 4 },
  { cx: 78, cy: 240, r: 4 },
  { cx: 122, cy: 240, r: 4 },
] as const

const COACH_BULLETS = [
  {
    title: 'Camera-based pose tracking',
    description: 'Real-time skeletal keypoint detection during your sets.',
  },
  {
    title: 'Automatic rep counting',
    description: 'Focus on your movement while AIVO counts every repetition.',
  },
  {
    title: 'Exercise form guidance',
    description: 'Clear visual and audio cues to help you maintain proper posture.',
  },
  {
    title: 'Workout summaries & voice controls',
    description: 'Hands-free camera and voice controls with instant post-session recaps.',
  },
] as const

export function AiCoachShowcase() {
  return (
    <section className="bg-surface-lowest py-20 lg:py-28" id="ai-coach">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="flex justify-center lg:col-span-6">
          <div className="card ambient-shadow-lg w-72 p-3.5 sm:w-80">
            <div className="relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-lg bg-background p-4 text-white">
              <img
                alt="Person performing a squat in a bright home workout space"
                className="absolute inset-0 h-full w-full object-cover opacity-55"
                src="/stitch/coach-workout.jpg"
              />
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
                viewBox="0 0 200 350"
              >
                <path
                  d="M100 80 L78 118 L72 175 L78 240 M100 80 L122 118 L128 175 L122 240 M78 118 L122 118 M72 175 L128 175"
                  stroke="#ff6b00"
                  strokeDasharray="4 3"
                  strokeWidth="2.5"
                />
                {POSE_JOINTS.map((joint) => (
                  <circle
                    cx={joint.cx}
                    cy={joint.cy}
                    fill="#ff6b00"
                    key={`${joint.cx}-${joint.cy}`}
                    r={joint.r}
                  />
                ))}
              </svg>
              <div className="relative z-10 flex h-full flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="pill-glass flex items-center gap-1.5 text-[12px] leading-4 font-semibold tracking-[0.05em]">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span>04:18</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-surface-lowest/75 text-white backdrop-blur-md">
                      <span className="material-symbols-outlined text-[16px]">volume_up</span>
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-surface-lowest/75 text-white backdrop-blur-md">
                      <span className="material-symbols-outlined text-[16px]">pause</span>
                    </span>
                  </div>
                </div>
                <div className="space-y-2 rounded-xl border border-white/10 bg-surface-lowest/95 p-4 backdrop-blur-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                        Exercise
                      </span>
                      <span className="font-display text-[20px] leading-7 font-semibold text-white">
                        Squat
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                        Reps
                      </span>
                      <span className="font-display text-[28px] leading-9 font-semibold tracking-[-0.01em] text-primary">
                        08 / 12
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 border-t border-white/10 pt-2 text-[14px] leading-5 font-semibold tracking-[0.02em] text-primary-soft">
                    <span className="material-symbols-outlined text-[18px]">check_circle</span>
                    <span>Keep your back neutral</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6 lg:col-span-6">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Your AI Coach. Right in Your Pocket.
          </h2>
          <p className="text-[18px] leading-[28px] text-muted">
            Turn your phone into an intelligent workout companion with camera-based movement tracking.
          </p>
          <ul className="space-y-4 pt-2">
            {COACH_BULLETS.map((item) => (
              <li className="flex items-start gap-3" key={item.title}>
                <span className="material-symbols-outlined mt-0.5 text-primary">check_circle</span>
                <div>
                  <span className="block text-[14px] leading-5 font-semibold tracking-[0.02em] text-white">
                    {item.title}
                  </span>
                  <span className="text-[14px] leading-5 text-muted">{item.description}</span>
                </div>
              </li>
            ))}
          </ul>
          <div className="card flex items-center gap-3 p-4">
            <span className="material-symbols-outlined text-primary">verified_user</span>
            <p className="text-[14px] leading-5 text-muted">
              Camera-based movement analysis is designed to work on-device.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

const NUTRITION_BENEFITS = [
  'Photo-based meal logging',
  'Calorie estimates & macronutrient tracking',
  'Personalized meal plans & daily nutrition overview',
] as const

const MEAL_FLOW = [
  { label: 'Food photo', accent: '' },
  { label: 'AI analysis', accent: 'soft' },
  { label: 'Estimated nutrition', accent: '' },
  { label: 'User confirmation', accent: '' },
  { label: 'Meal log', accent: 'solid' },
] as const

const MACROS = [
  { label: 'Protein', value: '~35g' },
  { label: 'Carbs', value: '~65g' },
  { label: 'Fat', value: '~15g' },
] as const

export function NutritionShowcase() {
  return (
    <section className="bg-background py-20 lg:py-28" id="nutrition">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            Know What&apos;s on Your Plate.
          </h2>
          <p className="text-[18px] leading-[28px] text-muted">
            Capture your meal, review AI-estimated nutrition information, and stay aligned with your goals.
          </p>
          <ul className="space-y-3">
            {NUTRITION_BENEFITS.map((benefit) => (
              <li className="flex items-center gap-3 text-[16px] leading-6 text-on-surface" key={benefit}>
                <span className="material-symbols-outlined text-[20px] text-primary">check_circle</span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <span className="mb-3 block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
              How Meal Logging Works
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {MEAL_FLOW.map((step, index) => (
                <div className="flex items-center gap-2" key={step.label}>
                  {index > 0 && (
                    <span className="material-symbols-outlined text-[16px] text-muted">
                      arrow_forward
                    </span>
                  )}
                  <span
                    className={`rounded-full border px-3 py-1.5 text-[12px] leading-4 font-semibold tracking-[0.05em] ${
                      step.accent === 'soft'
                        ? 'border-primary/30 bg-primary/20 text-primary'
                        : step.accent === 'solid'
                          ? 'border-transparent bg-primary text-white'
                          : 'border-white/10 bg-surface-low text-on-surface'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:col-span-6">
          <div className="card ambient-shadow-lg w-full max-w-sm space-y-4 p-4">
            <div className="relative h-56 overflow-hidden rounded-lg">
              <img
                alt="Grilled chicken bowl with roasted sweet potatoes, broccoli, and brown rice"
                className="h-full w-full object-cover"
                src="/stitch/nutrition-bowl.jpg"
              />
              <span className="pill-glass absolute top-3 left-3 text-[12px] leading-4 font-semibold tracking-[0.05em]">
                AI Meal Analysis
              </span>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-[20px] leading-7 font-semibold text-white">
                    Grilled Chicken Bowl
                  </h3>
                  <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                    Illustrative estimates • Review before saving
                  </span>
                </div>
                <span className="rounded-full bg-primary/20 px-3 py-1 text-[14px] leading-5 font-semibold tracking-[0.02em] whitespace-nowrap text-primary">
                  ~550 kcal
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-2">
                {MACROS.map((macro) => (
                  <div className="card-inset p-3 text-center" key={macro.label}>
                    <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                      {macro.label}
                    </span>
                    <span className="font-display text-[20px] leading-7 font-semibold text-white">
                      {macro.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
