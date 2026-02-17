// data/reviewsData.ts

export interface Review {
    id: number
    title: string
    body: string
    author: string
    role: string
    avatar: string
  }
  
  export const HERO_REVIEW: Review = {
    id: 0,
    title: '',
    body: 'Using Clinveros integrated health portal was seamless and has significantly enhanced my ability to manage my care and appointments. The system runs flawlessly, ensuring minimal confusion while maximizing the security and clarity of my personal data. Furthermore, the intuitive interface facilitates direct communication with my providers, fostering a more collaborative approach to my health.',
    author: 'Alex Martinez',
    role: 'Verified Platform User',
    avatar: '/images/reviews/reviews-002.png',
  }
  
  export const REVIEWS: Review[] = [
    {
      id: 1,
      title: 'Exceptional Support',
      body: '"The Clinvero team made the sign-up and setup process seamless. They handled everything with such kindness and professionalism, and the app support was outstanding. I feel so confident knowing my health records are secure and easy to access."',
      author: 'Sarah Mitchell',
      role: 'Long-Term Patient',
      avatar: '/images/reviews/reviews-002.png',
    },
    {
      id: 2,
      title: 'Reliable and Easy Access',
      body: '"I was initially unsure about using a new health app, but Clinvero addressed every concern. The system was quick to deploy on my phone, and now my test results and communication records load consistently faster. The app works flawlessly, and I highly recommend it."',
      author: 'Michael Roberts',
      role: 'Diabetic Patient',
      avatar: '/images/reviews/reviews-003.png',
    },
    {
      id: 3,
      title: 'A Positive Health Experience',
      body: '"From the start, Clinvero provided exceptional service. Their team made sure I understood how the platform would benefit my care, guiding me through complex medical documents. The app performs beautifully, and I\'m thrilled with how easy it is to manage."',
      author: 'David Young',
      role: 'Recent App User',
      avatar: '/images/reviews/reviews-004.png',
    },
    {
      id: 4,
      title: 'A True Game-Changer',
      body: '"Switching to the Clinvero patient portal has been one of the best decisions for my family\'s health. The team was incredible—explaining every step, installing the app with ease, and ensuring we knew exactly how to utilize the new tools to track our wellness."',
      author: 'Thomas Jones',
      role: 'Family Caregiver',
      avatar: '/images/reviews/reviews-005.png',
    },
    {
      id: 5,
      title: 'Best Patient Professionalism',
      body: '"From the initial consultation about my care plan to the ongoing use of the app, Clinvero exceeded my expectations. Their team was knowledgeable, respectful, and ensured there was minimal disruption to my daily life during the entire setup."',
      author: 'Gregory Lewis',
      role: 'Rehabilitation Patient',
      avatar: '/images/reviews/reviews-006.png',
    },
    {
      id: 6,
      title: 'Confidence and Peace',
      body: '"Not only did Clinvero help me access the right health information, but the app also made it affordable with flexible communication options. I\'m thrilled with the system\'s performance and the significant reduction in my medical paperwork errors."',
      author: 'Emily Rodriguez',
      role: 'Health Portal User',
      avatar: '/images/reviews/reviews-007.png',
    },
  ]
  
  export const TOTAL_PAGES = 11