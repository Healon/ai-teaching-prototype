import type { HTMLAttributes } from "react";
import { cx } from "./cx";

export function Container({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx("mx-auto w-full max-w-site px-4 md:px-6", className)} {...rest} />;
}
