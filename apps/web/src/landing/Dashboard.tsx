const TREND_LEGEND = [
  { label: 'Weight', value: '68.4 kg (-1.2)', color: '#ff6b00' },
  { label: 'Muscle', value: '42.8% (+1.4%)', color: '#10b981' },
  { label: 'Body Fat', value: '16.2% (-0.8%)', color: '#38bdf8' },
] as const

export function HealthDashboard() {
  return (
    <section className="bg-surface-lowest py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl space-y-3 text-center">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            See the Bigger Picture of Your Health.
          </h2>
          <p className="text-[18px] leading-[28px] text-muted">
            Bring your fitness goals, daily activities, and health trends together in one clear view.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div className="card ambient-shadow space-y-4 p-6 md:col-span-7">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  30-Day Overview
                </span>
                <h3 className="font-display text-[20px] leading-7 font-semibold text-white">
                  Body Health Trends (30 Days)
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {TREND_LEGEND.map((item) => (
                  <div
                    className="flex items-center gap-2 rounded-lg border border-white/5 bg-background px-2.5 py-1"
                    key={item.label}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />
                    <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-on-surface">
                      {item.label}
                    </span>
                    <span
                      className="text-[12px] leading-4 font-semibold tracking-[0.05em]"
                      style={{ color: item.color }}
                    >
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <svg
                className="h-48 w-full overflow-visible"
                fill="none"
                viewBox="0 0 600 180"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="grad-weight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ff6b00" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#ff6b00" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="grad-muscle" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="grad-fat" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
                  </linearGradient>
                  <filter id="glow-orange" width="200%" height="200%" x="-50%" y="-50%">
                    <feGaussianBlur result="blur" stdDeviation="3" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glow-emerald" width="200%" height="200%" x="-50%" y="-50%">
                    <feGaussianBlur result="blur" stdDeviation="3" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                  <filter id="glow-cyan" width="200%" height="200%" x="-50%" y="-50%">
                    <feGaussianBlur result="blur" stdDeviation="3" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <line stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" x1="40" x2="580" y1="25" y2="25" />
                <line stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" x1="40" x2="580" y1="65" y2="65" />
                <line stroke="rgba(255,255,255,0.06)" strokeDasharray="4 4" x1="40" x2="580" y1="105" y2="105" />
                <line stroke="rgba(255,255,255,0.1)" x1="40" x2="580" y1="145" y2="145" />
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="10" textAnchor="end" x="32" y="29">High</text>
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="10" textAnchor="end" x="32" y="69">Mid</text>
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="10" textAnchor="end" x="32" y="109">Low</text>
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="middle" x="55" y="166">Week 1</text>
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="middle" x="225" y="166">Week 2</text>
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="middle" x="395" y="166">Week 3</text>
                <text fill="#9ca3af" fontFamily="Inter, sans-serif" fontSize="11" textAnchor="middle" x="565" y="166">Week 4</text>

                <path d="M 55 42 C 125 44, 165 56, 225 62 C 285 68, 335 76, 395 85 C 455 94, 505 98, 565 104 L 565 145 L 55 145 Z" fill="url(#grad-weight)" />
                <path d="M 55 112 C 125 108, 165 98, 225 92 C 285 86, 335 74, 395 66 C 455 58, 505 48, 565 42 L 565 145 L 55 145 Z" fill="url(#grad-muscle)" />
                <path d="M 55 78 C 125 82, 165 86, 225 95 C 285 104, 335 108, 395 115 C 455 122, 505 124, 565 128 L 565 145 L 55 145 Z" fill="url(#grad-fat)" />

                <path d="M 55 42 C 125 44, 165 56, 225 62 C 285 68, 335 76, 395 85 C 455 94, 505 98, 565 104" fill="none" stroke="#ff6b00" strokeLinecap="round" strokeWidth="2.5" />
                <path d="M 55 112 C 125 108, 165 98, 225 92 C 285 86, 335 74, 395 66 C 455 58, 505 48, 565 42" fill="none" stroke="#10b981" strokeLinecap="round" strokeWidth="2.5" />
                <path d="M 55 78 C 125 82, 165 86, 225 95 C 285 104, 335 108, 395 115 C 455 122, 505 124, 565 128" fill="none" stroke="#38bdf8" strokeLinecap="round" strokeWidth="2.5" />

                <circle cx="565" cy="104" fill="#ff6b00" filter="url(#glow-orange)" r="5" stroke="#1a1c1f" strokeWidth="2" />
                <circle cx="565" cy="42" fill="#10b981" filter="url(#glow-emerald)" r="5" stroke="#1a1c1f" strokeWidth="2" />
                <circle cx="565" cy="128" fill="#38bdf8" filter="url(#glow-cyan)" r="5" stroke="#1a1c1f" strokeWidth="2" />
              </svg>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:col-span-5">
            <div className="card ambient-shadow space-y-3 p-6">
              <div className="flex items-center justify-between">
                <span className="text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  Fitness Goal Progress
                </span>
                <span className="text-[14px] leading-5 font-semibold tracking-[0.02em] text-primary">
                  82%
                </span>
              </div>
              <div className="progress-track h-3">
                <div className="progress-fill w-4/5" />
              </div>
              <p className="text-[14px] leading-5 text-muted">4 of 5 weekly workouts completed</p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="card ambient-shadow space-y-1 p-5">
                <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  Daily Activity
                </span>
                <div className="font-display text-[28px] leading-9 font-semibold tracking-[-0.01em] text-white">
                  8,420
                </div>
                <span className="text-[14px] leading-5 text-primary-soft">Steps today</span>
              </div>
              <div className="card ambient-shadow space-y-1 p-5">
                <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                  Nutrition
                </span>
                <div className="font-display text-[28px] leading-9 font-semibold tracking-[-0.01em] text-white">
                  1,950
                </div>
                <span className="text-[14px] leading-5 text-muted">kcal logged</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const PLAN_ITEMS = [
  { time: '07:00', title: 'Breakfast', icon: 'restaurant', status: 'Completed', action: 'View', active: false },
  { time: '09:00', title: 'Workout', icon: 'fitness_center', status: 'Completed', action: 'Summary', active: false },
  { time: '12:00', title: 'Lunch', icon: 'restaurant', status: 'Pending', action: 'Log Meal', active: true },
  { time: '18:00', title: 'Walking', icon: 'directions_walk', status: 'Pending', action: 'Start', active: true },
] as const

export function DailyPlanner() {
  return (
    <section className="bg-background py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <h2 className="font-display text-[28px] leading-[34px] font-bold tracking-[-0.015em] text-white lg:text-[40px] lg:leading-[48px]">
            A Plan That Fits Your Life.
          </h2>
          <p className="text-[18px] leading-[28px] text-muted">
            Stay organized with personalized daily workouts, meals, and activities.
          </p>
        </div>
        <div className="card ambient-shadow-lg space-y-4 p-6 lg:col-span-7">
          {PLAN_ITEMS.map((item) => (
            <div
              className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${
                item.active
                  ? 'border-white/10 bg-surface-container'
                  : 'border-white/5 bg-background'
              }`}
              key={item.time}
            >
              <div className="flex items-center gap-4">
                <span className="icon-tile h-10 w-10 text-[20px]">
                  <span className="material-symbols-outlined">{item.icon}</span>
                </span>
                <div>
                  <span className="block text-[12px] leading-4 font-semibold tracking-[0.05em] text-muted">
                    {item.time}
                  </span>
                  <span className="text-[14px] leading-5 font-semibold tracking-[0.02em]">
                    {item.title}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-[12px] leading-4 font-semibold tracking-[0.05em] whitespace-nowrap ${
                    item.active ? 'bg-surface-high text-muted' : 'bg-primary/15 text-primary-soft'
                  }`}
                >
                  {item.status}
                </span>
                <button
                  className={
                    item.active
                      ? 'btn-primary px-3 py-1.5 text-[12px] leading-4 tracking-[0.05em]'
                      : 'rounded-full border border-white/10 bg-surface-low px-3 py-1.5 text-[12px] leading-4 font-semibold tracking-[0.05em] text-on-surface transition-colors hover:bg-surface-high'
                  }
                  type="button"
                >
                  {item.action}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
