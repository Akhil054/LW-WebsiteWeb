'use client';

import { useCallback, useMemo } from 'react';
import { DEFAULT_COUNTRY_CODE } from '@/constants/phoneConstants';
import { PRODUCT_NOT_SURE } from '@/constants/enquiryConstants';
import { FORM_ACTIONS, FORM_HINTS, FORM_LABELS, FORM_MESSAGES } from '@/constants/formConstants';
import { FIELD_LIMITS } from '@/constants/validationConstants';
import { useClientDateRange } from '@/hooks/useClientDateRange';
import { useEnquiryForm } from '@/hooks/useEnquiryForm';
import { toDemoRequestPayload, validateDemoRequest } from '@/schemas/demoRequestSchema';
import { demoRequestService } from '@/services/demoRequest/demoRequestService';
import type {
  DemoRequestPayload,
  DemoRequestField,
  DemoRequestFormValues,
  SelectOption,
} from '@/types/forms';
import { FormFooterFields } from '@/components/forms/FormFooterFields';
import { ContactFields } from '@/components/forms/ContactFields';
import { FormShell } from '@/components/forms/FormShell';
import { Select } from '@/components/forms/Select';
import { SuccessPanel } from '@/components/forms/SuccessPanel';
import { DateInput, TextInput } from '@/components/forms/TextInput';
import { Textarea } from '@/components/forms/Textarea';

const FIELD_ORDER: readonly DemoRequestField[] = [
  'fullName',
  'workEmail',
  'countryCode',
  'phoneNumber',
  'companyName',
  'productSlug',
  'preferredDate',
  'businessRequirements',
  'additionalComments',
  'consent',
];

export interface DemoRequestFormProps {
  title: string;
  intro?: string;
  productOptions: SelectOption[];
  initialProductSlug?: string;
  fallbackEmail: string;
}

export const DemoRequestForm = ({
  title,
  intro,
  productOptions,
  initialProductSlug = '',
  fallbackEmail,
}: DemoRequestFormProps) => {
  const options = useMemo(() => [...productOptions, PRODUCT_NOT_SURE], [productOptions]);
  const productSlugs = useMemo(
    () => productOptions.map((option) => option.value),
    [productOptions]
  );
  const validate = useCallback(
    (values: DemoRequestFormValues) => validateDemoRequest(values, productSlugs),
    [productSlugs]
  );
  const dateRange = useClientDateRange();

  const form = useEnquiryForm<DemoRequestFormValues, DemoRequestField, DemoRequestPayload>({
    formId: 'demo',
    initialValues: {
      fullName: '',
      companyName: '',
      workEmail: '',
      productSlug: initialProductSlug,
      countryCode: DEFAULT_COUNTRY_CODE,
      phoneNumber: '',
      preferredDate: '',
      businessRequirements: '',
      additionalComments: '',
      consent: false,
      website: '',
    },
    fieldOrder: FIELD_ORDER,
    validate,
    toPayload: toDemoRequestPayload,
    send: demoRequestService.create,
  });

  if (form.result) {
    return (
      <SuccessPanel
        title={
          form.result.duplicate
            ? FORM_MESSAGES.DEMO_DUPLICATE_TITLE
            : FORM_MESSAGES.DEMO_SUCCESS_TITLE
        }
        body={
          form.result.duplicate
            ? FORM_MESSAGES.DEMO_DUPLICATE_BODY
            : FORM_MESSAGES.DEMO_SUCCESS_BODY
        }
        referenceNo={form.result.referenceNo}
      />
    );
  }

  const product = form.bindText('productSlug');

  return (
    <FormShell
      id="demo-request-form"
      title={title}
      intro={intro}
      submitLabel={FORM_ACTIONS.DEMO_SUBMIT}
      isSubmitting={form.isSubmitting}
      firstInvalidFieldId={form.firstInvalidFieldId}
      errorFocusKey={form.errorFocusKey}
      requestError={form.requestError?.message ?? null}
      fallbackEmail={fallbackEmail}
      onSubmit={form.handleSubmit}
    >
      <ContactFields
        fullName={form.bindText('fullName')}
        email={form.bindText('workEmail')}
        emailLabel={FORM_LABELS.BUSINESS_EMAIL}
        emailHint={FORM_HINTS.BUSINESS_EMAIL}
        phone={form.bindPhone()}
        phoneRequired={false}
      />
      <TextInput
        {...form.bindText('companyName')}
        label={FORM_LABELS.COMPANY}
        required
        autoComplete="organization"
      />
      <Select
        {...product}
        label={FORM_LABELS.INTEREST}
        placeholder={FORM_LABELS.INTEREST_PLACEHOLDER}
        options={options}
        required
      />
      <DateInput
        {...form.bindText('preferredDate')}
        label={FORM_LABELS.PREFERRED_DATE}
        hint={FORM_HINTS.PREFERRED_DATE}
        min={dateRange?.min}
        max={dateRange?.max}
      />
      <div className="sm:col-span-2">
        <Textarea
          {...form.bindText('businessRequirements')}
          label={FORM_LABELS.BUSINESS_REQUIREMENTS}
          hint={FORM_HINTS.BUSINESS_REQUIREMENTS}
          maxLength={FIELD_LIMITS.BUSINESS_REQUIREMENTS_MAX}
          rows={4}
        />
      </div>
      <div className="sm:col-span-2">
        <Textarea
          {...form.bindText('additionalComments')}
          label={FORM_LABELS.ADDITIONAL_COMMENTS}
          maxLength={FIELD_LIMITS.ADDITIONAL_COMMENTS_MAX}
          rows={3}
        />
      </div>
      <FormFooterFields consent={form.bindConsent()} spamTrap={form.bindSpamTrap()} />
    </FormShell>
  );
};
