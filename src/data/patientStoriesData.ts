export type PatientStory = {
  id: string;
  label: string;
  title: string;
  quote: string;
  authorName: string;
  authorRole: string;
  authorImage: string;
  slideImage: string;
  videoUrl: string;
};

export const patientStories: PatientStory[] = [
  {
    id: "story-1",
    label: "PATIENT SUCCESS STORY",
    title: "How does Clinvero address our family's critical health issues?",
    quote: "\"Transitioning to Clinvero's integrated system was seamless and has significantly enhanced our data security posture while cutting administrative time. The platform runs flawlessly, providing real-time insights with minimal technical friction. Highly recommend Clinvero for any hospital aiming for clinical optimization.\"",
    authorName: "Alex Martinez",
    authorRole: "Verified Patient",
    authorImage: "/images/home-page/home-page-004.png",
    slideImage: "/images/home-page/slider/story-slide-1.png",
    videoUrl: "https://youtu.be/VRGFnhOpQU0?si=yZmx8swZWrhye_ko",
  },
  {
    id: "story-2",
    label: "DOCTOR-LED SUCCESS STORY",
    title: "How Clinvero's expert doctors safeguard and improve family healthcare",
    quote: "\"Clinvero's physician-driven system integrated smoothly, elevating data security and drastically reducing clinical admin time. Doctors now access real-time insights effortlessly—an ideal solution for hospitals seeking smarter clinical performance.\"",
    authorName: "Dr. Michael Reynolds",
    authorRole: "Verified Patient Experience",
    authorImage: "/images/home-page/home-page-004.png",
    slideImage: "/images/home-page/slider/story-slide-2.png",
    videoUrl: "https://youtu.be/vxwhgKWTLkM?si=OoSRzHUFjVohqmuT",
  },
  {
    id: "story-3",
    label: "CLINICAL EXCELLENCE STORY",
    title: "How Clinvero doctors deliver trusted solutions for complex health needs",
    quote: "\"Under Clinvero's doctor-led care model, our hospital achieved stronger security, faster workflows, and seamless real-time visibility. The platform is reliable, intuitive, and built for modern clinical teams.\"",
    authorName: "Dr. Andrew Collins",
    authorRole: "Authentic Patient Testimonial",
    authorImage: "/images/home-page/home-page-004.png",
    slideImage: "/images/home-page/slider/story-slide-3.png",
    videoUrl: "https://youtu.be/VRGFnhOpQU0?si=yZmx8swZWrhye_ko",
  },
  {
    id: "story-4",
    label: "DOCTOR-APPROVED PATIENT STORY",
    title: "How specialist doctors at Clinvero transform critical care outcomes",
    quote: "\"Clinvero empowered our medical team with a secure, frictionless system that minimized administrative load and maximized clinical insight. A powerful platform for hospitals committed to optimized patient care.\"",
    authorName: "Dr. Daniel Foster",
    authorRole: "Trusted Patient Review",
    authorImage: "/images/home-page/home-page-004.png",
    slideImage: "/images/home-page/slider/story-slide-4.png",
    videoUrl: "https://youtu.be/vxwhgKWTLkM?si=OoSRzHUFjVohqmuT",
  },
];
