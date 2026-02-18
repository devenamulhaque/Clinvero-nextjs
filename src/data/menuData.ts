// data/menuData.ts
import type { MenuItem } from "@/types/menu";

export const menuData: MenuItem[] = [
  {
    title: "Home",
    link: "/",
  },
  {
    title: "Blogs",
    link: "/blog",
  },
  {
    title: "Reviews",
    link: "/reviews",
  },
  {
    title: "Services",
    link: "/service",
  },
  {
    title: "About",
    link: "/about",
  },
  {
    title: "Pages",
    link: "#",
    type: "submenu",
    items: [
      { title: "Services detail", link: "/services-detail" },
      { title: "Terms & Conditions", link: "/terms-and-conditon" },
      { title: "Contact", link: "/contact" },
      { title: "Blog detail 1", link: "/blog/designing-for-clinicians-ux-drives-successful-tech" },
      { title: "Blog detail 2", link: "/blog-detail-2" },
    ],
  },
];
