// TurnstileField.jsx
import { Turnstile } from "@marsidev/react-turnstile";

export const TurnstileField = ({
  onToken,
  ref,
  className = null,
  ...props
}) => {
  return (
    <Turnstile
      {...props}
      className={`mt-5 rounded-2xl ${className ?? ""}`}
      ref={ref}
      siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
      onSuccess={onToken}
      onError={() => onToken(null)}
      onExpire={() =>  onToken(null)}
      options={{ refreshExpired: "auto", theme: "dark", size: "flexible" }}
    />
  );
};
