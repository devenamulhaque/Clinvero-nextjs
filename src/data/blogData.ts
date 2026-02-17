export interface Blog {
  id: number;
  slug: string;
  image: string;
  category: string;
  author: string;
  authorAvatar: string;
  date: string;
  isoDate: string;
  title: string;
  excerpt: string;
}

export const FEATURED_BLOGS: Blog[] = [
  {
    id: 1,
    slug: "designing-for-clinicians-ux-drives-successful-tech",
    image: "/images/blog-details-1/blog-detail-007.png",
    category: "Health Technology",
    author: "Dr. Elara Vance",
    authorAvatar: "/images/blog-details-1/blog-detail-010.png",
    date: "Nov 23, 2024",
    isoDate: "2024-11-23",
    title: "Designing for Clinicians: Why User Experience Drives Successful Tech",
    excerpt:
      "We explore the critical importance of intuitive, low-friction interfaces and how human-centered design principles reduce cognitive load and accelerate the effective use of new medical software.",
  },
  {
    id: 2,
    slug: "bridging-the-divide-telehealth-expand-care",
    image: "/images/blog-details-1/blog-detail-008.png",
    category: "Telemedicine",
    author: "Noah Harris",
    authorAvatar: "/images/blog/blog-001.png",
    date: "Nov 23, 2024",
    isoDate: "2024-11-23",
    title: "Bridging the Divide: Utilizing Telehealth to Expand Better Care",
    excerpt:
      "Examining how integrated telehealth infrastructure allows high-quality specialized medical services to reach underserved rural and remote populations globally.",
  },
];

export const LATEST_NEWS: Blog[] = [
  {
    id: 3,
    slug: "calculating-roi-of-telehealth",
    image: "/images/blog-details-1/blog-detail-007.png",
    category: "Telemedicine",
    author: "Samantha Chen",
    authorAvatar: "/images/blog-details-1/blog-detail-010.png",
    date: "Oct 15, 2024",
    isoDate: "2024-10-15",
    title: "Calculating the ROI of Telehealth: Metrics for Long-Term Success",
    excerpt:
      "Detailed breakdown of key performance indicators (KPIs) to measure the financial and clinical return on investment (ROI).",
  },
  {
    id: 4,
    slug: "predictive-modeling-proactive-patient-care",
    image: "/images/blog-details-1/blog-detail-008.png",
    category: "Health Technology",
    author: "Dr. Marcus Bell",
    authorAvatar: "/images/blog-details-1/blog-detail-011.png",
    date: "Oct 10, 2024",
    isoDate: "2024-10-10",
    title: "The Role of Predictive Modeling in Proactive Patient Care",
    excerpt:
      "Explore how machine learning is identifying high-risk patients earlier, allowing clinical teams to intervene proactively and drastically improve.",
  },
  {
    id: 5,
    slug: "optimizing-workflow-reducing-physician-burnout",
    image: "/images/blog-details-1/blog-detail-009.png",
    category: "Health Technology",
    author: "Liam Porter",
    authorAvatar: "/images/blog-details-1/blog-detail-012.png",
    date: "Sep 28, 2024",
    isoDate: "2024-09-28",
    title: "Optimizing Workflow: Reducing Physician Burnout Systems",
    excerpt:
      "Discover effective strategies and Clinvero solutions that streamline administrative burdens, giving physicians more time to focus.",
  },
  {
    id: 6,
    slug: "future-of-health-expanding-remote-services",
    image: "/images/blog/blog-img-001.png",
    category: "Telemedicine",
    author: "Dr. Anya Sharma",
    authorAvatar: "/images/blog/blog-002.png",
    date: "Sep 20, 2024",
    isoDate: "2024-09-20",
    title: "Future of Health: Expanding Care Through Remote Services",
    excerpt:
      "Discussing the benefits and challenges of integrating patient-owned wearable device data directly into clinical records.",
  },
  {
    id: 7,
    slug: "zero-trust-model-data-integrity-health",
    image: "/images/blog/blog-img-002.png",
    category: "Health Technology",
    author: "Dr. Marcus Bell",
    authorAvatar: "/images/blog/blog-003.png",
    date: "Sep 12, 2024",
    isoDate: "2024-09-12",
    title: "The Zero Trust Model: Ensuring Data Integrity in Health Systems",
    excerpt:
      "Learn why traditional security perimeter models are failing healthcare, and how implementing Zero Trust principles protects.",
  },
  {
    id: 8,
    slug: "achieving-operational-roi-maximizing-beyond-systems",
    image: "/images/blog/blog-img-003.png",
    category: "Telemedicine",
    author: "Daniel Lewis",
    authorAvatar: "/images/blog/blog-004.png",
    date: "Sep 05, 2024",
    isoDate: "2024-09-05",
    title: "Achieving Operational ROI: Maximizing Beyond Systems",
    excerpt:
      "Discover how optimizing resource allocation, automating supply chain logistics, and integrating financial data can significantly cut.",
  },
];
