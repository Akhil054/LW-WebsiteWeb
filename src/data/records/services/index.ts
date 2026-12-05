import type { Service } from '@/types/service';
import { CUSTOM_PRODUCT_DEVELOPMENT } from './customProductDevelopment';
import { WEB_APPLICATION_DEVELOPMENT } from './webApplicationDevelopment';
import { MOBILE_APPLICATION_DEVELOPMENT } from './mobileApplicationDevelopment';
import { CLOUD_DEVOPS } from './cloudDevops';
import { AI_BUSINESS_AUTOMATION } from './aiBusinessAutomation';
import { SOFTWARE_TESTING_QA } from './softwareTestingQa';
import { UI_UX_DESIGN } from './uiUxDesign';
import { MAINTENANCE_TECHNICAL_SUPPORT } from './maintenanceTechnicalSupport';

export const SERVICES: Service[] = [
  CUSTOM_PRODUCT_DEVELOPMENT,
  WEB_APPLICATION_DEVELOPMENT,
  MOBILE_APPLICATION_DEVELOPMENT,
  CLOUD_DEVOPS,
  AI_BUSINESS_AUTOMATION,
  SOFTWARE_TESTING_QA,
  UI_UX_DESIGN,
  MAINTENANCE_TECHNICAL_SUPPORT,
];

export const OLD_SERVICE_URLS_TO_REDIRECT = [
  'lead-generation',
  'content-syndication',
  'appointment-generation',
  'demand-generation',
  'database-services',
] as const;

export const getServiceByUrlId = (urlId: string): Service | undefined =>
  SERVICES.find((service) => service.urlId === urlId);

export const getServicesByUrlIds = (urlIds: string[]): Service[] =>
  urlIds.map(getServiceByUrlId).filter((service): service is Service => Boolean(service));
