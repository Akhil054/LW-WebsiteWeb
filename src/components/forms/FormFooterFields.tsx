import { ConsentField, type ConsentFieldProps } from './ConsentField';
import { SpamTrapField, type SpamTrapFieldProps } from './SpamTrapField';

interface FormFooterFieldsProps {
  consent: ConsentFieldProps;
  spamTrap: SpamTrapFieldProps;
}

export const FormFooterFields = ({ consent, spamTrap }: FormFooterFieldsProps) => (
  <>
    <ConsentField {...consent} />
    <SpamTrapField {...spamTrap} />
  </>
);
