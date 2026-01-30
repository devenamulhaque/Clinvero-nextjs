// types/menu.ts
export type MenuChild = {
  title: string;
  link: string;
};

export type MenuItem = {
  title: string;
  link: string;
  type?: "submenu" | "mega";
  items?: MenuChild[];          // for submenu
  columns?: MenuChild[][];      // for mega menu
};
