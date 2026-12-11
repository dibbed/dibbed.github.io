import { type ReactNode } from "react";

/** Reading sections stay on a stable plane. The dedicated cinematic showcase
 * owns the scroll-driven 3D animation; prose never inherits perspective. */
interface StageProps {
  children: ReactNode;
  className?: string;
}
export function ScrollStage({ children, className = "" }: StageProps) {
  return <div className={"relative depth-stage " + className}><div data-depth-mode="static" data-reading-plane="section">{children}</div></div>;
}
