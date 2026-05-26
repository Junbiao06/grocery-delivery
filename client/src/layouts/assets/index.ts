import { SiFacebook, SiInstagram, SiX } from "@icons-pack/react-simple-icons";
import { MailIcon, MapPinIcon, PhoneIcon } from "lucide-react";

export const appFooterData = {
  brand: {
    name: "Instacart",
    description:
      "Bringing fresh, organic groceries straight from local farms to your doorstep. Nourish your home with Earth's finest.",
    socials: [
      { icon: SiFacebook, label: "Facebook", link: "#" },
      { icon: SiX, label: "X", link: "#" },
      { icon: SiInstagram, label: "Instagram", link: "#" },
    ],
  },

  sections: [
    {
      title: "Quick Links",
      links: [
        { label: "All Products", to: "/products" },
        { label: "Flash Deals", to: "/deals" },
        { label: "Track Order", to: "/orders" },
        { label: "Delivery Partner", to: "/delivery" },
      ],
    },
    {
      title: "Customer Service",
      links: [
        { label: "My Account", to: "#" },
        { label: "Order History", to: "#" },
        { label: "Addresses", to: "#" },
        { label: "Help Center", href: "#" },
      ],
    },
  ],

  contact: [
    {
      icon: MapPinIcon,
      text: "Nanjing University of Posts and Telecommunications, Nanjing, Jiangsu, China",
    },
    { icon: PhoneIcon, text: "+86 135 4349 0899" },
    { icon: MailIcon, text: "junbiao@gmail.com" },
  ],

  bottom: {
    copyright: "© 2026 Greatstack. All rights reserved.",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Service", href: "#" },
    ],
  },
};
