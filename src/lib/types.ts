import type { PlanKey } from './v2/types';

export type ID = string;
export type ISODate = string;

export const SECTORS = [
  'coiffeur',
  'barbier',
  'institut_beaute',
  'garage_auto',
  'lavage_auto',
  'salle_sport',
  'commerce_proximite',
  'services',
  'autre',
] as const;
export type Sector = (typeof SECTORS)[number];

export const SECTOR_LABELS: Record<Sector, string> = {
  coiffeur: 'Coiffeur',
  barbier: 'Barbier',
  institut_beaute: 'Institut de beauté',
  garage_auto: 'Garage automobile',
  lavage_auto: 'Centre de lavage automobile',
  salle_sport: 'Salle de sport',
  commerce_proximite: 'Commerce de proximité',
  services: 'Entreprise de services',
  autre: 'Autre secteur',
};

export const CUSTOMER_STATUSES = [
  'nouveau',
  'actif',
  'fidele',
  'a_risque',
  'inactif',
  'tres_inactif',
  'reactivation',
] as const;
export type CustomerStatus = (typeof CUSTOMER_STATUSES)[number];

export const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  nouveau: 'Nouveau client',
  actif: 'Client actif',
  fidele: 'Client fidèle',
  a_risque: 'Client à risque',
  inactif: 'Client inactif',
  tres_inactif: 'Client très inactif',
  reactivation: 'Client réactivé',
};

export const CAMPAIGN_TYPES = [
  'rappel_personnalise',
  'invitation_revenir',
  'nouveaute',
  'offre_autorisee',
  'rappel_entretien',
  'rappel_rendezvous',
  'saisonnier',
] as const;
export type CampaignType = (typeof CAMPAIGN_TYPES)[number];

export const CAMPAIGN_TYPE_LABELS: Record<CampaignType, string> = {
  rappel_personnalise: 'Rappel personnalisé',
  invitation_revenir: 'Invitation à revenir',
  nouveaute: 'Présentation d’une nouveauté',
  offre_autorisee: 'Offre commerciale autorisée',
  rappel_entretien: 'Rappel d’entretien',
  rappel_rendezvous: 'Rappel de rendez-vous',
  saisonnier: 'Campagne saisonnière',
};

/** Ces types sont commercialement promotionnels : consentement explicite obligatoire. */
export const COMMERCIAL_CAMPAIGN_TYPES: readonly CampaignType[] = ['offre_autorisee', 'nouveaute', 'saisonnier'];

export const CAMPAIGN_STATUSES = [
  'brouillon',
  'programmee',
  'en_cours',
  'terminee',
  'suspendue',
  'annulee',
  'echec',
] as const;
export type CampaignStatus = (typeof CAMPAIGN_STATUSES)[number];

export const CAMPAIGN_STATUS_LABELS: Record<CampaignStatus, string> = {
  brouillon: 'Brouillon',
  programmee: 'Programmée',
  en_cours: 'En cours',
  terminee: 'Terminée',
  suspendue: 'Suspendue',
  annulee: 'Annulée',
  echec: 'Échec',
};

export type Channel = 'email' | 'sms' | 'whatsapp';
/** Canal choisi pour une campagne ou une automatisation (`both` = les deux, jamais de substitution silencieuse). */
export type CampaignChannel = 'email' | 'sms' | 'both';
export type ConsentValue = 'granted' | 'refused' | 'unknown';
export type Tone = 'professionnel' | 'chaleureux' | 'premium' | 'amical' | 'court';
export type Language = 'fr' | 'en';

export interface User {
  id: ID;
  email: string;
  fullName: string;
  passwordHash: string;
  role: 'owner' | 'member' | 'superadmin';
  organizationId: ID | null;
  onboarded: boolean;
  emailVerified: boolean;
  verificationToken: string | null;
  resetToken: string | null;
  resetTokenExpiresAt: ISODate | null;
  createdAt: ISODate;
}

export interface Organization {
  id: ID;
  name: string;
  slug: string;
  sector: Sector;
  ownerId: ID;
  createdAt: ISODate;
  updatedAt: ISODate;
  status: 'active' | 'suspended';
  /** Approbation manuelle superadmin : pending/approved/rejected/needs_info. */
  approvalStatus?: 'pending' | 'approved' | 'rejected' | 'needs_info';
  suspensionReason: string | null;
  plan: 'trial' | 'professional' | 'none';
  trialEndsAt: ISODate | null;
  /** Offre commerciale choisie lors de l'inscription ou mise à jour lors du checkout. */
  selectedPlan?: PlanKey | null;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  /** Environnement explicite (jamais déduit) ; null = inconnu. */
  environment?: 'test' | 'live' | 'unknown' | null;
}

export interface OrganizationSettings {
  shopProfile?: { activity: string; city: string; days: string[]; services: string[] } | null;
  organizationId: ID;
  managerName: string;
  professionalEmail: string;
  phone: string | null;
  website: string | null;
  bookingUrl: string | null;
  avgBasket: number;
  returnFrequencyDays: number;
  timezone: string;
  language: Language;
  riskDays: number;
  inactiveDays: number;
  veryInactiveDays: number;
  attributionWindowDays: number;
  maxContactsPerDay: number;
  contactWindowStart: number;
  contactWindowEnd: number;
  autoSendEnabled: boolean;
  retentionDays: number;
  updatedAt: ISODate;
}

export interface MarketingPermission {
  id: ID;
  organizationId: ID;
  customerId: ID;
  channel: Channel;
  value: ConsentValue;
  source: string;
  createdAt: ISODate;
}

export interface Customer {
  id: ID;
  organizationId: ID;
  externalId: string | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  createdAt: ISODate;
  lastVisitAt: ISODate;
  visits: number;
  totalSpent: number;
  preferredService: string | null;
  avgBasket: number | null;
  frequencyDays: number | null;
  status: CustomerStatus;
  statusReason: string;
  tags: string[];
  notes: string;
  reactivatedAt: ISODate | null;
  updatedAt: ISODate;
  isDemo?: boolean;
}

export interface CustomerVisit {
  id: ID;
  organizationId: ID;
  customerId: ID;
  occurredAt: ISODate;
  amount: number;
  service: string | null;
  source: 'manual' | 'import' | 'booking';
  createdAt: ISODate;
}

export interface MessageTemplate {
  id: ID;
  organizationId: ID;
  name: string;
  type: CampaignType;
  tone: Tone;
  subject: string;
  body: string;
  createdAt: ISODate;
}

export interface CampaignRecipient {
  id: ID;
  organizationId: ID;
  campaignId: ID;
  customerId: ID;
  status: 'pending' | 'sent' | 'failed' | 'skipped' | 'approved';
  reason: string | null;
  messageId: ID | null;
  createdAt: ISODate;
}

export interface Campaign {
  id: ID;
  organizationId: ID;
  name: string;
  type: CampaignType;
  channel: CampaignChannel;
  segment: CustomerStatus | 'tous';
  subject: string;
  body: string;
  status: CampaignStatus;
  scheduledAt: ISODate | null;
  createdBy: ID;
  createdAt: ISODate;
  updatedAt: ISODate;
  sentAt: ISODate | null;
  sentCount: number;
  failureCount: number;
  skippedCount: number;
  idempotencyKey: string;
  requiresApproval: boolean;
  approvedAt: ISODate | null;
}

export interface Message {
  id: ID;
  organizationId: ID;
  campaignId: ID | null;
  customerId: ID;
  channel: Channel;
  subject: string;
  body: string;
  status: 'test' | 'queued' | 'accepted' | 'failed' | 'bounced' | 'delivered';
  providerId: string | null;
  error: string | null;
  createdAt: ISODate;
  sentAt: ISODate | null;
}

export interface MessageEvent {
  id: ID;
  organizationId: ID;
  messageId: ID;
  type: 'accepted' | 'delivered' | 'bounced' | 'complained' | 'opened' | 'clicked';
  occurredAt: ISODate;
  providerEventId: string | null;
}

export interface Automation {
  id: ID;
  organizationId: ID;
  name: string;
  triggerDays: number;
  channel: CampaignChannel;
  type: CampaignType;
  subject: string;
  body: string;
  enabled: boolean;
  autoSend: boolean;
  maxContactsPerDay: number;
  windowStart: number;
  windowEnd: number;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface AutomationRun {
  id: ID;
  organizationId: ID;
  automationId: ID;
  customerId: ID;
  status: 'prepared' | 'approved' | 'sent' | 'skipped' | 'error';
  reason: string | null;
  idempotencyKey: string;
  createdAt: ISODate;
  sentAt: ISODate | null;
}

export interface Subscription {
  id: ID;
  organizationId: ID;
  status: 'trialing' | 'active' | 'past_due' | 'canceled' | 'none';
  plan: 'professional' | 'none';
  currentPeriodEnd: ISODate | null;
  cancelAtPeriodEnd: boolean;
  stripeSubscriptionId: string | null;
  updatedAt: ISODate;
}

export interface BillingEvent {
  id: ID;
  organizationId: ID;
  type: string;
  amount: number;
  currency: string;
  providerEventId: string;
  createdAt: ISODate;
}

export interface ActivityLog {
  id: ID;
  organizationId: ID | null;
  actorId: ID | null;
  action: string;
  target: string | null;
  detail: string;
  createdAt: ISODate;
  sensitive: boolean;
}

export interface SupportRequest {
  id: ID;
  organizationId: ID | null;
  email: string;
  subject: string;
  message: string;
  status: 'open' | 'closed';
  createdAt: ISODate;
}

export interface DatabaseSnapshot {
  users: User[];
  organizations: Organization[];
  settings: OrganizationSettings[];
  customers: Customer[];
  visits: CustomerVisit[];
  permissions: MarketingPermission[];
  templates: MessageTemplate[];
  campaigns: Campaign[];
  recipients: CampaignRecipient[];
  messages: Message[];
  events: MessageEvent[];
  automations: Automation[];
  automationRuns: AutomationRun[];
  subscriptions: Subscription[];
  billingEvents: BillingEvent[];
  activityLogs: ActivityLog[];
  supportRequests: SupportRequest[];
}

export function emptySnapshot(): DatabaseSnapshot {
  return {
    users: [],
    organizations: [],
    settings: [],
    customers: [],
    visits: [],
    permissions: [],
    templates: [],
    campaigns: [],
    recipients: [],
    messages: [],
    events: [],
    automations: [],
    automationRuns: [],
    subscriptions: [],
    billingEvents: [],
    activityLogs: [],
    supportRequests: [],
  };
}
