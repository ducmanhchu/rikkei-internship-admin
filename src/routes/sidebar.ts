export interface SidebarItemInfo {
  pathname: string;
  name: string;
  icon: string;
  children: SidebarItemInfo[];
}

export const sidebarItems: SidebarItemInfo[] = [
  {
    pathname: "/",
    name: "Home",
    icon: "home",
    children: [],
  },
  {
    pathname: "/manage",
    name: "Manage",
    icon: "database",
    children: [
      {
        pathname: "/manage/users",
        name: "Users",
        icon: "group",
        children: [],
      },
      {
        pathname: "/manage/banners",
        name: "Banners",
        icon: "ad",
        children: [],
      },
      {
        pathname: "/manage/genres",
        name: "Genres",
        icon: "genres",
        children: [],
      },
      {
        pathname: "/manage/albums",
        name: "Albums",
        icon: "album",
        children: [],
      },
      {
        pathname: "/manage/songs",
        name: "Songs",
        icon: "music_note",
        children: [],
      },
      {
        pathname: "/manage/subscriptionPlans",
        name: "Subscriptions",
        icon: "paid",
        children: [],
      },
    ],
  },
];
