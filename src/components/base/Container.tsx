import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const Container = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mx-auto w-full max-w-content px-5 md:px-8", className)} {...props} />
);

export default Container;
