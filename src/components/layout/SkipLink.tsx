import { UI_LABELS } from '@/constants/uiConstants';

export const MAIN_CONTENT_ID = 'main-content';

export const SkipLink = () => (
  <a
    href={`#${MAIN_CONTENT_ID}`}
    className="sr-only z-[100] rounded-input bg-white px-4 py-3 font-semibold text-primary shadow-md focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
  >
    {UI_LABELS.SKIP_TO_CONTENT}
  </a>
);
