import { Link } from "react-router-dom";
import IconButton from "@features/shared/IconButton";

export default function PostFooterButton({
  icon,
  title,
  text,
  link,
  showOnCondition,
  pack,
  ...props
}) {
  if (!showOnCondition) return null;

  return (

    <IconButton
      title={title}
      aria-label={title}
      as={link ? Link : "button"}
      text={text}
      icon={icon}
      to={link}
      pack={pack}
      {...props}
    />
  );
}