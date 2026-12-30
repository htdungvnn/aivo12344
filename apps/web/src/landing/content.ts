export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'AI Coach', href: '#ai-coach' },
  { label: 'Nutrition', href: '#nutrition' },
  { label: 'FAQ', href: '#faq' },
] as const

export const FAQ_ITEMS = [
  {
    question: '1. What is AIVO?',
    answer:
      'AIVO is an AI-powered personal fitness and nutrition coach that helps you plan workouts, track form, and log meals in one place.',
  },
  {
    question: '2. How does AI workout coaching work?',
    answer:
      "Using your phone's camera, AIVO detects body keypoints in real time to guide your posture and track your workout progress.",
  },
  {
    question: '3. Can AIVO count workout repetitions?',
    answer:
      'Yes. AIVO automatically counts repetitions for supported exercises so you can stay focused on your form.',
  },
  {
    question: '4. How accurate is AI food analysis?',
    answer:
      'AI food estimates are approximate and intended as a convenient starting point. You can review and adjust portions or ingredients before saving.',
  },
  {
    question: '5. Do I need gym equipment?',
    answer:
      'No. AIVO adapts to your environment, whether you are training at home with bodyweight or at a full gym.',
  },
  {
    question: '6. Can I customize my fitness plan?',
    answer:
      'Yes. You can adjust your schedule, preferred workout days, and fitness goals at any time.',
  },
  {
    question: '7. Is AIVO a medical application?',
    answer:
      'No. AIVO is a general fitness and nutrition wellness companion and is not a medical application.',
  },
  {
    question: '8. How is my camera used?',
    answer:
      'Camera-based movement analysis is designed to work on-device to provide real-time rep counting and form feedback.',
  },
] as const
