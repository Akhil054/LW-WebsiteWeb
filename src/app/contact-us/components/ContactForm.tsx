'use client';

import { DEFAULT_COUNTRY_CODE } from '@/constants/phoneConstants';
import { ENQUIRY_TYPES } from '@/constants/enquiryConstants';
import { FORM_ACTIONS, FORM_HINTS, FORM_LABELS, FORM_MESSAGES } from '@/constants/formConstants';
import { FIELD_LIMITS } from '@/constants/validationConstants';
import { useEnquiryForm } from '@/hooks/useEnquiryForm';
import { toContactEnquiryPayload, validateContactEnquiry } from '@/schemas/contactEnquirySchema';
import { contactEnquiryService } from '@/services/contactEnquiry/contactEnquiryService';
import type {
  ContactEnquiryPayload,
  ContactEnquiryField,
  ContactEnquiryFormValues,
} from '@/types/forms';
import { FormFooterFields } from '@/components/forms/FormFooterFields';
import { ContactFields } from '@/components/forms/ContactFields';
import { FormShell } from '@/components/forms/FormShell';
import { Select } from '@/components/forms/Select';
import { SuccessPanel } from '@/components/forms/SuccessPanel';
import { TextInput } from '@/components/forms/TextInput';
import { Textarea } from '@/components/forms/Textarea';

const FIELD_ORDER: readonly ContactEnquiryField[] = [
  'fullName',
  'email',
  'countryCode',
  'phoneNumber',
  'companyName',
  'enquiryType',
  'subject',
  'message',
  'consent',
];

export interface ContactFormProps {
  title: string;
  intro?: string;
  initialEnquiryType?: string;
  initialSubject?: string;
  initialMessage?: string;
  fallbackEmail: string;
}

export const ContactForm = ({
  title,
  intro,
  initialEnquiryType = '',
  initialSubject = '',
  initialMessage = '',
  fallbackEmail,
}: ContactFormProps) => {
  const form = useEnquiryForm<ContactEnquiryFormValues, ContactEnquiryField, ContactEnquiryPayload>(
    {
      formId: 'contact',
      initialValues: {
        fullName: '',
        email: '',
        countryCode: DEFAULT_COUNTRY_CODE,
        phoneNumber: '',
        companyName: '',
        enquiryType: initialEnquiryType,
        subject: initialSubject,
        message: initialMessage,
        consent: false,
        website: '',
      },
      fieldOrder: FIELD_ORDER,
      validate: validateContactEnquiry,
      toPayload: toContactEnquiryPayload,
      send: contactEnquiryService.create,
    }
  );

  if (form.result) {
    return (
      <SuccessPanel
        title={FORM_MESSAGES.CONTACT_SUCCESS_TITLE}
        body={FORM_MESSAGES.CONTACT_SUCCESS_BODY}
        referenceNo={form.result.referenceNo}
      />
    );
  }

  return (
    <FormShell
      id="contact-form"
      title={title}
      intro={intro}
      submitLabel={FORM_ACTIONS.CONTACT_SUBMIT}
      isSubmitting={form.isSubmitting}
      firstInvalidFieldId={form.firstInvalidFieldId}
      errorFocusKey={form.errorFocusKey}
      requestError={form.requestError?.message ?? null}
      fallbackEmail={fallbackEmail}
      onSubmit={form.handleSubmit}
    >
      <ContactFields
        fullName={form.bindText('fullName')}
        email={form.bindText('email')}
        emailLabel={FORM_LABELS.EMAIL}
        phone={form.bindPhone()}
      />
      <TextInput
        {...form.bindText('companyName')}
        label={FORM_LABELS.COMPANY}
        autoComplete="organization"
      />
      <Select
        {...form.bindText('enquiryType')}
        label={FORM_LABELS.ENQUIRY_TYPE}
        placeholder={FORM_LABELS.ENQUIRY_TYPE_PLACEHOLDER}
        options={ENQUIRY_TYPES}
        required
      />
      <div className="sm:col-span-2">
        <TextInput {...form.bindText('subject')} label={FORM_LABELS.SUBJECT} required />
      </div>
      <div className="sm:col-span-2">
        <Textarea
          {...form.bindText('message')}
          label={FORM_LABELS.MESSAGE}
          hint={FORM_HINTS.CONTACT_MESSAGE}
          maxLength={FIELD_LIMITS.CONTACT_MESSAGE_MAX}
          required
        />
      </div>
      <FormFooterFields consent={form.bindConsent()} spamTrap={form.bindSpamTrap()} />
    </FormShell>
  );
};
