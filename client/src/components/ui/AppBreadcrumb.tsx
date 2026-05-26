import { cn } from "@/lib/utils";
import { ChevronRightIcon, HomeIcon } from "lucide-react";
import { Link } from "react-router-dom";

export interface AppBreadcrumbItem {
  label: string;
  to?: string;
}

interface AppBreadcrumbProps {
  items: AppBreadcrumbItem[];
  className?: string;
  homeTo?: string;
}

const AppBreadcrumb = ({
  items,
  className,
  homeTo = "/",
}: AppBreadcrumbProps) => {
  return (
    <nav
      className={cn("text-sm", className)}
      aria-label="Breadcrumb"
    >
      <ol className="flex flex-wrap items-center gap-2 text-app-text-light">
        <li>
          <Link to={homeTo} className="hover:text-app-green" aria-label="Home">
            <HomeIcon className="size-4" />
          </Link>
        </li>

        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <li key={`${item.label}-${index}`} className="contents">
              <ChevronRightIcon className="size-4" aria-hidden="true" />

              {item.to && !isCurrent ? (
                <Link to={item.to} className="hover:text-app-green">
                  {item.label}
                </Link>
              ) : item.to ? (
                <Link
                  to={item.to}
                  className="font-medium text-app-text"
                  aria-current="page"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="font-medium text-app-text" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default AppBreadcrumb;
