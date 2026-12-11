import { clsx } from "clsx";
export default function SmallText({ children, className, textSize = ".9rem", style, props, }) {

  return (
    <span className={clsx(`opacity-60 ${className}`)} style={{ fontSize: textSize, ...style }} {...props}>
            {children}
        </span>
    )
}