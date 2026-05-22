import { type ComponentProps } from "react";
import { Loader2Icon } from "lucide-react";
import { cn } from "@/lib/utils";

type AppLoadingProps = ComponentProps<typeof Loader2Icon>;

const AppLoading = ({ className, ...props }: AppLoadingProps) => {
  return (
    <Loader2Icon
      aria-hidden="true"
      className={cn("size-6 animate-spin", className)}
      {...props}
    />
  );
};

export default AppLoading;
