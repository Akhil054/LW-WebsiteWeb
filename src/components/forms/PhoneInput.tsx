import { COUNTRY_CODES } from '@/constants/phoneConstants';
import { FORM_HINTS, FORM_LABELS } from '@/constants/formConstants';
import { Icon } from '@/components/ui/Icon';
import { sanitizePhoneInput } from '@/utils/phone';
import { FieldMessages, OptionalMark, RequiredMark } from './FormField';
import { describedBy, errorId, hintId, inputClass } from './fieldStyles';

export interface PhoneInputProps {
  id: string;
  countryCodeId: string;
  countryCode: string;
  phoneNumber: string;
  onCountryCodeChange: (value: string) => void;
  onPhoneNumberChange: (value: string) => void;
  onCountryCodeBlur: () => void;
  onPhoneNumberBlur: () => void;
  error?: string;
  countryCodeError?: string;
  required?: boolean;
}

export const PhoneInput = ({
  id,
  countryCodeId,
  countryCode,
  phoneNumber,
  onCountryCodeChange,
  onPhoneNumberChange,
  onCountryCodeBlur,
  onPhoneNumberBlur,
  error,
  countryCodeError,
  required = true,
}: PhoneInputProps) => {
  return (
    <fieldset>
      <legend className="mb-1.5 block font-semibold text-text">
        {FORM_LABELS.PHONE}
        {required ? <RequiredMark /> : <OptionalMark />}
      </legend>
      <div className="flex gap-2">
        <div className="relative w-36 shrink-0">
          <label htmlFor={countryCodeId} className="sr-only">
            {FORM_LABELS.COUNTRY_CODE}
          </label>
          <select
            id={countryCodeId}
            name="countryCode"
            value={countryCode}
            required={required}
            autoComplete="tel-country-code"
            aria-invalid={Boolean(countryCodeError)}
            aria-describedby={countryCodeError ? errorId(countryCodeId) : undefined}
            onChange={(event) => onCountryCodeChange(event.target.value)}
            onBlur={onCountryCodeBlur}
            className={inputClass(Boolean(countryCodeError), 'appearance-none pr-9')}
          >
            {COUNTRY_CODES.map((code) => (
              <option key={code.value} value={code.value}>
                {code.label}
              </option>
            ))}
          </select>
          <Icon
            name="chevronDown"
            size={16}
            className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-text-secondary"
          />
        </div>
        <div className="min-w-0 flex-1">
          <label htmlFor={id} className="sr-only">
            {FORM_LABELS.PHONE}
          </label>
          <input
            id={id}
            name="phoneNumber"
            type="tel"
            inputMode="numeric"
            value={phoneNumber}
            required={required}
            autoComplete="tel-national"
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy(hintId(id), error && errorId(id))}
            onChange={(event) =>
              onPhoneNumberChange(sanitizePhoneInput(event.target.value, countryCode))
            }
            onBlur={onPhoneNumberBlur}
            className={inputClass(Boolean(error))}
          />
        </div>
      </div>
      <FieldMessages id={countryCodeId} error={countryCodeError} />
      <FieldMessages id={id} hint={FORM_HINTS.PHONE} error={error} />
    </fieldset>
  );
};
