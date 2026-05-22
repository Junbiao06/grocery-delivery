import { BikeIcon } from "lucide-react";
import { appFooterData } from "../assets";
import { Link } from "react-router-dom";

const AppFooter = () => {
  return (
    <footer className="bg-app-green text-white">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col items-center justify-between gap-x-6 pt-24 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-2 gap-y-16 md:gap-y-0 justify-between px-4 pb-32 border-b border-white/20">
          <div className="flex flex-col gap-y-8 items-center text-center md:items-baseline md:text-start mt-12 md:mt-6">
            <div className="flex items-center gap-x-2 font-bold text-2xl justify-center md:justify-start">
              <BikeIcon />
              {appFooterData.brand.name}
            </div>
            <div className="text-sm text-white/80 w-4/5 ">
              {appFooterData.brand.description}
            </div>
            <div className="flex items-center gap-x-4 mt-6">
              {appFooterData.brand.socials.map((social) => (
                <Link
                  to={"/"}
                  key={social.label}
                  className="bg-white/10 hover:bg-white/20
                  rounded-xl transition-colors p-2"
                >
                  <social.icon className="size-4 text-white/80 hover:text-white" />
                </Link>
              ))}
            </div>
          </div>

          {appFooterData.sections.map((section, index) => (
            <div
              key={index}
              className="flex flex-col gap-y-10 items-center text-center md:items-baseline md:text-start"
            >
              <h3 className="text-2xl font-semibold">{section.title}</h3>
              <div className="flex flex-col gap-y-6 text-sm text-white/80">
                {section.links.map((link) => (
                  <Link
                    to={"/"}
                    key={link.label}
                    className="hover:text-white transition-colors hover:underline"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-col gap-y-10 items-center text-center md:items-baseline md:text-start">
            <h3 className="text-2xl font-semibold">Contact</h3>
            <div className="text-sm text-white/80 flex gap-y-6 flex-col">
              {appFooterData.contact.map((contact) => (
                <p
                  key={contact.text}
                  className="flex gap-4 flex-col md:flex-row items-center md:items-start"
                >
                  <contact.icon className="size-5 shrink-0" />
                  <span className="leading-5 text-md">{contact.text}</span>
                </p>
              ))}
            </div>
          </div>
        </div>

        <div className="flex p-4 justify-between items-center w-full text-white/40 text-xs">
          <div>© 2026 Junbiao. All rights reserved.</div>
          <div className="flex gap-x-4 text-sm ">
            <div className="">Privacy Policy</div>
            <div className="">Terms of Service</div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
