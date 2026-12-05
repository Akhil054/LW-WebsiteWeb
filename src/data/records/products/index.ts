import type { Product } from '@/types/product';
import { MOBILITY_MANAGEMENT_PLATFORM } from './mobilityManagementPlatform';
import { SOCIETY_MANAGEMENT_SYSTEM } from './societyManagementSystem';
import { BUSINESS_MANAGEMENT_PLATFORM } from './businessManagementPlatform';
import { SMART_ANALYTICS_PLATFORM } from './smartAnalyticsPlatform';
import { AI_AUTOMATION_PLATFORM } from './aiAutomationPlatform';

export const PRODUCTS: Product[] = [
  MOBILITY_MANAGEMENT_PLATFORM,
  SOCIETY_MANAGEMENT_SYSTEM,
  BUSINESS_MANAGEMENT_PLATFORM,
  SMART_ANALYTICS_PLATFORM,
  AI_AUTOMATION_PLATFORM,
];

export const getProductByUrlId = (urlId: string): Product | undefined =>
  PRODUCTS.find((product) => product.urlId === urlId);

export const getProductsByUrlIds = (urlIds: string[]): Product[] =>
  urlIds.map(getProductByUrlId).filter((product): product is Product => Boolean(product));
