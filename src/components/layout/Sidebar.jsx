import { NavLink } from "react-router-dom";
import {
  Home,
  Inbox,
  MessageCircle,
  Mail,
  BookOpen,
  Hotel,
  Map,
  Compass,
  Route,
  Settings,
  FileText,
  FileImage,
} from "lucide-react";

import styles from "./Sidebar.module.css";

const sections = [
  {
    title: "MAIN",
    items: [
     {
  label: "Home",
  icon: Home,
  path: "/",
},
{
  label: "New Inquiry",
  icon: Inbox,
  path: "/inquiry",
},
    ],
  },
 {
  title: "TOOLS",
  items: [
    {
      label: "Quote Builder",
      icon: FileText,
      path: "/quote",
    },
    {
      label: "Document Studio",
      icon: FileImage,
      path: "/documents",
    },
    {
      label: "WhatsApp",
      icon: MessageCircle,
      path: "/whatsapp",
    },
    {
      label: "Email",
      icon: Mail,
      path: "/email",
    },
  ],
},
  {
    title: "KNOWLEDGE",
    items: [
      {
        label: "Knowledge Base",
        icon: BookOpen,
        path: "/knowledge",
      },
      {
        label: "Hotels",
        icon: Hotel,
        path: "/hotels",
      },
      {
        label: "Tours",
        icon: Map,
        path: "/tours",
      },
      {
        label: "Activities",
        icon: Compass,
        path: "/activities",
      },
      {
        label: "Excursions",
        icon: Route,
        path: "/excursions",
      },
    ],
  },
  {
    title: "SYSTEM",
    items: [
      {
        label: "Settings",
        icon: Settings,
        path: "/settings",
      },
    ],
  },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>🌍</span>

        <div>
          <h2>Travel Copilot</h2>
          <p>Reservation Assistant</p>
        </div>
      </div>

      {sections.map((section) => (
        <div key={section.title} className={styles.section}>
          <p className={styles.sectionTitle}>{section.title}</p>

          {section.items.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.link} ${styles.active}`
                    : styles.link
                }
              >
                <Icon size={19} />

                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      ))}
    </aside>
  );
}