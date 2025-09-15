export interface SidebarItemInfo {
  pathname: string;
  icon: string;
  children: SidebarItemInfo[];
}

export const sidebarItems: SidebarItemInfo[] = [
  {
    pathname: "/",
    icon: "home",
    children: [],
  },
  {
    pathname: "/manage",
    icon: "database",
    children: [
      {
        pathname: "/manage/users",
        icon: "group",
        children: [],
      },
      {
        pathname: "/manage/banners",
        icon: "ad",
        children: [],
      },
      {
        pathname: "/manage/genres",
        icon: "genres",
        children: [],
      },
      {
        pathname: "/manage/albums",
        icon: "album",
        children: [],
      },
      {
        pathname: "/manage/songs",
        icon: "music_note",
        children: [],
      },
      {
        pathname: "/manage/subscriptionPlans",
        icon: "paid",
        children: [],
      },
    ],
  },
];
