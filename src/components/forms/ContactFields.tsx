import { FORM_LABELS } from '@/constants/formConstants';
import { PhoneInput, type PhoneInputProps } from './PhoneInput';
import { EmailInput, TextInput, type TextInputProps } from './TextInput';

type TextFieldBinding = Pick<
  TextInputProps,
  'id' | 'name' | 'value' | 'error' | 'onValueChange' | 'onBlur'
>;

interface ContactFieldsProps {
  fullName: TextFieldBinding;
  email: TextFieldBinding;
  emailLabel: string;
  emailHint?: string;
  phone: PhoneInputProps;
  phoneRequired?: boolean;
}

export const ContactFields = ({
  fullName,
  email,
  emailLabel,
  emailHint,
  phone,
  phoneRequired = true,
}: ContactFieldsProps) => (
  <>
    <TextInput {...fullName} label={FORM_LABELS.FULL_NAME} required autoComplete="name" />
    <EmailInput {...email} label={emailLabel} hint={emailHint} required autoComplete="email" />
    <div className="sm:col-span-2">
      <PhoneInput {...phone} required={phoneRequired} />
    </div>
  </>
);
