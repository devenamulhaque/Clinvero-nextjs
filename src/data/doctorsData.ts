export type Doctor = {
  id: string;
  name: string;
  role: string;
  image: string;
  socials: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
};

export const doctors: Doctor[] = [
  { id: "elena-vance", name: "Dr. Elena Vance", role: "Senior Consultant", image: "/images/home-page/doctors-list-001.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "marcus-thorne", name: "Dr. Marcus Thorne", role: "Head of Department", image: "/images/home-page/doctors-list-002.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "robert-sterling", name: "Dr. Robert Sterling", role: "Medical Officer", image: "/images/home-page/doctors-list-003.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "sarah-jenkins", name: "Dr. Sarah Jenkins", role: "Consultant Diagnostic", image: "/images/home-page/doctors-list-004.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "james-callahan", name: "Dr. James Callahan", role: "Medicine & Trauma", image: "/images/home-page/doctors-list-005.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "adrian-sterling", name: "Dr. Adrian Sterling", role: "Robotic Surgeon", image: "/images/home-page/doctors-list-006.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "linda-moreno", name: "Dr. Linda Moreno", role: "Specialist in Physical", image: "/images/home-page/doctors-list-007.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
  { id: "julianna-rossi", name: "Dr. Julianna Rossi", role: "Head of Neurology", image: "/images/home-page/doctors-list-008.png", socials: { facebook: "#", twitter: "#", instagram: "#", linkedin: "#" } },
];
