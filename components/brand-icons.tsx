// lucide-react 1.x dropped brand icons, so the two we need live here.
type IconProps = React.SVGProps<SVGSVGElement>;

export function FacebookIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M13.5 21v-7.5h2.53l.38-2.94H13.5V8.69c0-.85.24-1.43 1.46-1.43h1.56V4.64A21 21 0 0 0 14.25 4.5c-2.25 0-3.79 1.37-3.79 3.9v2.16H7.92v2.94h2.54V21h3.04Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12.04 2.5a9.43 9.43 0 0 0-8.1 14.25L2.5 21.5l4.87-1.4a9.43 9.43 0 1 0 4.67-17.6Zm0 17.2a7.8 7.8 0 0 1-3.97-1.09l-.28-.17-2.89.83.85-2.8-.19-.29a7.78 7.78 0 1 1 6.48 3.52Zm4.28-5.83c-.23-.12-1.38-.68-1.6-.76-.21-.08-.37-.12-.53.12-.15.23-.6.76-.74.92-.13.15-.27.17-.5.06a6.4 6.4 0 0 1-3.17-2.77c-.24-.41.24-.38.69-1.27.07-.15.04-.29-.02-.4-.06-.12-.53-1.27-.72-1.74-.19-.46-.38-.39-.53-.4h-.45a.87.87 0 0 0-.63.3c-.22.23-.83.8-.83 1.96 0 1.15.84 2.27.96 2.43.12.15 1.65 2.52 4 3.53 1.49.64 2.07.7 2.81.59.45-.07 1.38-.57 1.58-1.11.19-.55.19-1.02.13-1.11-.05-.1-.21-.16-.44-.28Z" />
    </svg>
  );
}
