import { Turnstile } from "react-turnstile";

interface Props {
  onVerify: (token: string) => void;
  onExpire: () => void;
}

export default function TurnstileWidget({ onVerify, onExpire }: Props) {
  return (
    <Turnstile
      sitekey={import.meta.env.VITE_TURNSTILE_SITE_KEY}
      onVerify={onVerify}
      onExpire={onExpire}
      onError={() => {
        console.error("Turnstile failed");
      }}
      refreshExpired="auto"
      retry="auto"
      theme="light"
    />
  );
}
