interface DeskIllustrationProps {
  label: string;
  className?: string;
}


export const DeskIllustration = ({ label, className }: DeskIllustrationProps) => (
  <svg
    viewBox="0 0 240 240"
    role="img"
    aria-label={label}
    className={className}
    width="240"
    height="240"
  >
    <circle cx="120" cy="120" r="104" fill="#111A2E" />
    <circle cx="120" cy="120" r="104" fill="none" stroke="#1E293B" strokeWidth="2" />

    <rect x="44" y="40" width="64" height="44" rx="6" fill="#1E293B" />
    <rect x="52" y="49" width="22" height="4" rx="2" fill="#94A3B8" />
    <rect x="52" y="58" width="6" height="18" rx="1.5" fill="#4F46E5" />
    <rect x="61" y="64" width="6" height="12" rx="1.5" fill="#7C3AED" />
    <rect x="70" y="54" width="6" height="22" rx="1.5" fill="#06B6D4" />
    <rect x="82" y="58" width="18" height="4" rx="2" fill="#64748B" />
    <rect x="82" y="66" width="14" height="4" rx="2" fill="#64748B" />

    <rect x="84" y="96" width="72" height="84" rx="20" fill="#7C3AED" />

    <path d="M78 182c0-34 16-52 42-52s42 18 42 52z" fill="#4F46E5" />
    <path
      d="M110 131l10 13 10-13"
      fill="none"
      stroke="#EEF2FF"
      strokeWidth="3"
      strokeLinejoin="round"
    />

    <rect x="113" y="110" width="14" height="22" rx="6" fill="#E2E8F0" />
    <circle cx="120" cy="96" r="21" fill="#EEF2FF" />
    <circle cx="99" cy="98" r="4.5" fill="#E2E8F0" />
    <circle cx="141" cy="98" r="4.5" fill="#E2E8F0" />
    <path
      d="M99 96c-1-17 9-27 22-27 14 0 23 10 21 25-6-8-15-11-25-10-8 1-14 5-18 12z"
      fill="#0B1120"
    />
    <path d="M111 101h5M125 101h5" stroke="#0B1120" strokeWidth="2.4" strokeLinecap="round" />
    <path
      d="M97 98c0-30 46-30 46 0"
      fill="none"
      stroke="#06B6D4"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <rect x="93" y="92" width="8" height="14" rx="4" fill="#06B6D4" />
    <rect x="139" y="92" width="8" height="14" rx="4" fill="#06B6D4" />

    <rect x="34" y="176" width="172" height="9" rx="4" fill="#94A3B8" />
    <rect x="48" y="185" width="144" height="26" rx="3" fill="#1E293B" />

    <path
      d="M88 158c4 10 10 16 20 18"
      fill="none"
      stroke="#4F46E5"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M152 158c-4 10-10 16-20 18"
      fill="none"
      stroke="#4F46E5"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <circle cx="108" cy="174" r="5.5" fill="#EEF2FF" />
    <circle cx="132" cy="174" r="5.5" fill="#EEF2FF" />

    <path d="M90 134h60a4 4 0 0 1 4 4v38H86v-38a4 4 0 0 1 4-4z" fill="#E2E8F0" />
    <circle cx="120" cy="155" r="7" fill="#4F46E5" />
    <path
      d="M117 152v6h3.5"
      fill="none"
      stroke="#EEF2FF"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="80" y="174" width="80" height="4" rx="2" fill="#64748B" />

    <rect x="170" y="158" width="15" height="18" rx="3" fill="#06B6D4" />
    <path d="M185 162h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#06B6D4" strokeWidth="2.5" />
    <path
      d="M174 150c-2-3 2-5 0-8M181 150c-2-3 2-5 0-8"
      fill="none"
      stroke="#64748B"
      strokeWidth="1.8"
      strokeLinecap="round"
    />

    <rect x="52" y="160" width="17" height="16" rx="3" fill="#7C3AED" />
    <ellipse cx="55" cy="150" rx="5" ry="11" transform="rotate(-24 55 150)" fill="#06B6D4" />
    <ellipse cx="66" cy="148" rx="5" ry="12" transform="rotate(20 66 148)" fill="#4F46E5" />
    <ellipse cx="60.5" cy="145" rx="4.5" ry="13" fill="#06B6D4" />
  </svg>
);
