import type { Service } from '@/types/service';
import { ROUTE_BUILDERS } from '@/constants/routeConstants';
import { CardLink } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import { cn } from '@/utils/cn';

interface ServiceCardProps {
  service: Service;
  className?: string;
}

export const ServiceCard = ({ service, className }: ServiceCardProps) => (
  <article
    className={cn(
      'group relative flex w-full flex-col rounded-card bg-white p-5 shadow-sm ring-1 ring-border/60 transition-[box-shadow,transform] duration-200 focus-within:ring-primary hover:-translate-y-0.5 hover:shadow-md hover:ring-primary/40 motion-reduce:hover:translate-y-0',
      className
    )}
  >
    <Icon name={service.icon} size={24} className="text-primary" />
    <h3 className="mt-4 text-base font-bold tracking-tight">
      <CardLink href={ROUTE_BUILDERS.service(service.urlId)}>{service.name}</CardLink>
    </h3>
    <p className="mt-1.5 text-small text-text-secondary">{service.tagline}</p>
  </article>
);
