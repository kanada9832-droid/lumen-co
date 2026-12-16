import rawSiteConfig from '../../public/site-config.json';

export type ObjectTypeKey = 'restaurant' | 'residence' | 'hotel';
export type AutomationLevelKey = 'basic' | 'dali' | 'knx';

export interface ObjectTypeConfig {
  key: ObjectTypeKey;
  label: string;
  subtitle: string;
  ratePerSqm: number;
  groupsPer100Sqm: number;
  baseWeeks: number;
}

export interface AutomationConfig {
  key: AutomationLevelKey;
  label: string;
  subtitle: string;
  multiplier: number;
  extraWeeks: number;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    cities: string;
  };
  contacts: {
    phoneDisplay: string;
    phoneHref: string;
    email: string;
    telegramHandle: string;
    telegramUrl: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    address: string;
    hours: string;
  };
  legal: {
    isDemoConcept: boolean;
    demoNotice: string;
    entityName: string;
    inn: string;
    ogrn: string;
    legalAddress: string;
    privacyEmail: string;
    policyUpdated: string;
  };
  calculator: {
    minFeeRub: number;
    objectTypes: ObjectTypeConfig[];
    automationLevels: AutomationConfig[];
  };
  integrations: {
    webhookUrl: string;
    telegramProxyUrl: string;
    yandexMetrikaId: number;
    goals: {
      estimateTransferred: string;
      auditLeadSent: string;
      receiptOpened: string;
    };
  };
}

export const SITE_CONFIG: SiteConfig = rawSiteConfig as SiteConfig;
