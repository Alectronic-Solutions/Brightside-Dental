import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
} & Omit<ComponentPropsWithoutRef<"div">, "children" | "className">;

/** Plain section block. The one moving thing on this site is the tooth. */
export function Block({ children, as: Tag = "div", ...rest }: Props) {
  return <Tag {...rest}>{children}</Tag>;
}
