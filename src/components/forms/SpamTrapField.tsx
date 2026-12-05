import { FORM_LABELS } from '@/constants/formConstants';

export interface SpamTrapFieldProps {
  id: string;
  value: string;
  onValueChange: (value: string) => void;
}

export const SpamTrapField = ({ id, value, onValueChange }: SpamTrapFieldProps) => (
  <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
    <label htmlFor={id}>{FORM_LABELS.SPAM_TRAP}</label>
    <input
      id={id}
      name="website"
      type="text"
      tabIndex={-1}
      autoComplete="off"
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
    />
  </div>
);
