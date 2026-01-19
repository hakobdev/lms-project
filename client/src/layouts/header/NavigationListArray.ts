import { House } from "lucide-react";
import { BookOpen } from "lucide-react";
import { BookMarked } from "lucide-react";
import { Contact } from "lucide-react";
import { Users } from "lucide-react";

const navigationListArray = [
  { id: 1, icon: House, title: "Home", href: "/" },
  { id: 2, icon: BookOpen, title: "Courses", href: "/courses" },
  { id: 3, icon: BookMarked, title: "About", href: "/about" },
  { id: 5, icon: Users, title: "Faculty", href: "/faculty" },
  { id: 4, icon: Contact, title: "Contact", href: "/contact" },
];

export default navigationListArray;
