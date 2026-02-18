export type HomeService = {
  id: string;
  number: string;
  title: string;
  image: string;
  href: string;
};

export const homeServices: HomeService[] = [
  { id: "general", number: "01", title: "General Consultation", image: "/images/home-page/home-page-006.png", href: "/service" },
  { id: "cardiology", number: "02", title: "Specialized Cardiology", image: "/images/home-page/home-page-005.png", href: "/service" },
  { id: "pediatric", number: "03", title: "Pediatric Care", image: "/images/home-page/home-page-007.png", href: "/service" },
  { id: "diagnostic", number: "04", title: "Diagnostic Imaging", image: "/images/home-page/home-page-008.png", href: "/service" },
];
