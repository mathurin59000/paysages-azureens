import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
}

const AnimatedSection = ({ children, className = "" }: Props) => (
  <div className={`reveal ${className}`}>{children}</div>
);

export default AnimatedSection;
