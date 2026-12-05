import { Fragment } from 'react';
import type { ServiceSection } from '@/types/service';
import type { SectionTone } from '@/components/ui/Section';
import { ChecklistBlock } from '@/components/sections/ChecklistBlock';
import { FeatureGrid } from '@/components/sections/FeatureGrid';
import { ProcessSteps } from '@/components/sections/ProcessSteps';
import { ProseBlock } from '@/components/sections/ProseBlock';

const renderSection = (section: ServiceSection, tone: SectionTone) => {
  switch (section.kind) {
    case 'featureGrid':
      return <FeatureGrid {...section} tone={tone} />;
    case 'checklist':
      return <ChecklistBlock {...section} tone={tone} />;
    case 'process':
      return <ProcessSteps {...section} tone={tone} />;
    case 'prose':
      return <ProseBlock {...section} tone={tone} />;
  }
};

interface ServiceSectionsProps {
  sections: readonly ServiceSection[];
}

export const ServiceSections = ({ sections }: ServiceSectionsProps) => (
  <>
    {sections.map((section, index) => (
      <Fragment key={section.id}>
        {renderSection(section, index % 2 === 0 ? 'default' : 'subtle')}
      </Fragment>
    ))}
  </>
);
