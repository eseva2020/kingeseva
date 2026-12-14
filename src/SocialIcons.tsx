import { useId, type SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Authentic red YouTube play mark. */
export function YouTubeBrandIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        fill="#FF0000"
        d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.51 3.55 12 3.55 12 3.55s-7.51 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.87.5 9.38.5 9.38.5s7.51 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81Z"
      />
      <path fill="#FFFFFF" d="M9.6 15.62V8.38L15.88 12 9.6 15.62Z" />
    </svg>
  );
}

/** Authentic sky-blue Telegram paper-plane circle mark. */
export function TelegramBrandIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <circle cx="12" cy="12" r="11.5" fill="#26A5E4" />
      <path
        fill="#FFFFFF"
        d="M17.47 7.12 5.42 11.77c-.82.33-.81.79-.15.99l3.09.96 7.16-4.51c.34-.21.65-.09.39.13l-5.8 5.23-.22 3.2c.32 0 .46-.14.64-.31l1.53-1.49 3.18 2.35c.59.32 1.01.16 1.16-.54l2.09-9.85c.21-.86-.33-1.25-1.02-.81Z"
      />
    </svg>
  );
}

/** Authentic Facebook blue circle mark. */
export function FacebookBrandIcon({ size = 20, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <circle cx="12" cy="12" r="11.5" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M16.47 15.13 17 11.7h-3.3V9.48c0-.94.46-1.85 1.94-1.85h1.5V4.7s-1.36-.23-2.66-.23c-2.72 0-4.49 1.65-4.49 4.63V11.7H6.97v3.43h3.02v8.28a12.1 12.1 0 0 0 3.71 0v-8.28h2.77Z"
      />
    </svg>
  );
}

/** Authentic gradient Instagram camera mark. */
export function InstagramBrandIcon({ size = 20, ...props }: IconProps) {
  const gradId = useId();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="0.5" y="0.5" width="23" height="23" rx="6" fill={`url(#${gradId})`} />
      <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="4.2" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="3.4" fill="none" stroke="#FFFFFF" strokeWidth="1.7" />
      <circle cx="16.4" cy="7.6" r="1.05" fill="#FFFFFF" />
    </svg>
  );
}
