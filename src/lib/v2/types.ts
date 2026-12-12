/**
 * Types du noyau ReClient AI 2.0.
 *
 * Ces types décrivent les entités métier ajoutées à la v1. Ils sont volontairement
 * séparés des types historiques pour permettre une migration compatible.
 * Aucune de ces données n'est acceptée telle quelle depuis le navigateur :
 * les identifiants d'organisation, les rôles, les points et les statuts sont
 * toujours recalculés côté serveur.
 */

export type ID = string;
export type ISODate = string;

/** Environnement explicite d'une donnée (jamais déduit d'un nom ou d'un montant). */
export type DataEnvironment = 'test' | 'live' | 'unknown';

export const PLANS = ['essential', 'business', 'premium'] as const;
export type PlanKey = (typeof PLANS)[number];

export const PLAN_LABELS: Record<PlanKey, string> = {
  essential: 'Essential',
  business: 'Business',
  premium: 'Premium IA',
};

export interface PlanConfig {
  key: PlanKey;
  priceMonthlyCents: number;
  priceAnnualCents: number;
  trialDays: number;
  features: {
    loyalty: boolean;
    crm: boolean;
    basicStats: boolean;
    advancedStats: boolean;
    manualCampaigns: boolean;
    website: boolean;
    aiReviewReplies: boolean;
    referral: boolean;
    autoReminders: boolean;
    prioritySupport: boolean;
  };
  /** Limites configurables. `null` signifie une limite déterminée par le prestataire. */
  quotas: {
    emailsPerMonth: number;
    smsPerMonth: number;
    aiRepliesPerMonth: number;
    websites: number;
    customDomains: number;
    storageMb: number;
  };
}

/** Offres versionnées : aucun contrat existant n'est modifié rétroactivement. */
export const PLAN_CONFIGS: Record<PlanKey, PlanConfig> = {
  essential: {
    key: 'essential',
    priceMonthlyCents: 4900,
    priceAnnualCents: 49000,
    trialDays: 0,
    features: {
      loyalty: true, crm: true, basicStats: true, advancedStats: false,
      manualCampaigns: false, website: false, aiReviewReplies: false,
      referral: false, autoReminders: false,
      prioritySupport: false,
    },
    quotas: { emailsPerMonth: 500, smsPerMonth: 0, aiRepliesPerMonth: 0, websites: 0, customDomains: 0, storageMb: 100 },
  },
  business: {
    key: 'business',
    priceMonthlyCents: 8900,
    priceAnnualCents: 89000,
    trialDays: 0,
    features: {
      loyalty: true, crm: true, basicStats: true, advancedStats: true,
      manualCampaigns: true, website: false, aiReviewReplies: false,
      referral: false, autoReminders: false,
      prioritySupport: false,
    },
    quotas: { emailsPerMonth: 2000, smsPerMonth: 50, aiRepliesPerMonth: 0, websites: 0, customDomains: 0, storageMb: 500 },
  },
  premium: {
    key: 'premium',
    priceMonthlyCents: 9900,
    priceAnnualCents: 99000,
    trialDays: 0,
    features: {
      loyalty: true, crm: true, basicStats: true, advancedStats: true,
      manualCampaigns: true, website: true, aiReviewReplies: true,
      referral: true, autoReminders: true,
      prioritySupport: true,
    },
    quotas: { emailsPerMonth: 5000, smsPerMonth: 200, aiRepliesPerMonth: 100, websites: 1, customDomains: 1, storageMb: 2000 },
  },
};

export const PLATFORM_ROLES = ['superadmin', 'admin_tech', 'admin_support', 'admin_billing', 'auditor'] as const;
export type PlatformRole = (typeof PLATFORM_ROLES)[number];

export const ORG_ROLES = ['owner', 'manager', 'employee', 'accountant'] as const;
export type OrgRole = (typeof ORG_ROLES)[number];

export const PERMISSIONS = [
  'org.read', 'org.settings', 'org.suspend',
  'customers.read', 'customers.write', 'customers.export', 'customers.merge', 'customers.delete',
  'loyalty.program', 'loyalty.award', 'loyalty.read', 'loyalty.correct',
  'rewards.configure', 'rewards.redeem',
  'referrals.read', 'referrals.configure',
  'campaigns.read', 'campaigns.write', 'campaigns.send',
  'websites.read', 'websites.write', 'websites.publish',
  'google.connect', 'google.reply',
  'billing.read', 'billing.manage',
  'team.read', 'team.invite', 'team.revoke',
  'support.read', 'support.write',
  'security.alerts', 'admin.audit', 'admin.impersonate',
] as const;
export type Permission = (typeof PERMISSIONS)[number];

/** Matrice de référence. Toute vérification est refaite côté serveur. */
export const ORG_ROLE_PERMISSIONS: Record<OrgRole, readonly Permission[]> = {
  owner: PERMISSIONS.filter((p) => !['admin.audit', 'admin.impersonate', 'security.alerts'].includes(p)),
  manager: [
    'org.read', 'customers.read', 'customers.write', 'loyalty.read', 'loyalty.award',
    'rewards.redeem', 'referrals.read', 'campaigns.read', 'campaigns.write',
    'websites.read', 'google.reply', 'support.read', 'support.write',
  ],
  employee: ['org.read', 'customers.read', 'loyalty.read', 'loyalty.award', 'rewards.redeem', 'support.read'],
  accountant: ['org.read', 'customers.read', 'billing.read', 'support.read'],
};

export const PLATFORM_ROLE_PERMISSIONS: Record<PlatformRole, readonly Permission[]> = {
  superadmin: PERMISSIONS,
  admin_tech: ['org.read', 'security.alerts', 'support.read', 'support.write', 'admin.audit', 'customers.read', 'loyalty.read'],
  admin_support: ['org.read', 'support.read', 'support.write', 'customers.read', 'loyalty.read', 'rewards.redeem'],
  admin_billing: ['org.read', 'billing.read', 'billing.manage', 'support.read'],
  auditor: ['org.read', 'admin.audit', 'security.alerts', 'billing.read', 'support.read', 'customers.read', 'loyalty.read'],
};

export interface OrganizationMember {
  id: ID;
  organizationId: ID;
  userId: ID;
  role: OrgRole;
  status: 'active' | 'invited' | 'revoked';
  invitedBy: ID | null;
  createdAt: ISODate;
  revokedAt: ISODate | null;
}

export interface Invitation {
  id: ID;
  organizationId: ID;
  email: string;
  role: OrgRole;
  tokenHash: string;
  expiresAt: ISODate;
  usedAt: ISODate | null;
  invitedBy: ID;
  createdAt: ISODate;
}

export interface PlatformAdminProfile {
  userId: ID;
  role: PlatformRole;
  mfaEnabled: boolean;
  grantedBy: ID | null;
  createdAt: ISODate;
  active: boolean;
  /** TOTP (RFC 6238) secret base32. Secret serveur uniquement ; jamais exposé en lecture. */
  mfaSecret?: string | null;
  /** Codes de récupération (hash SHA-256), à usage unique. */
  mfaRecoveryCodes?: string[];
  /** Horodatage d'enrôlement TOTP confirmé. */
  mfaEnrolledAt?: ISODate | null;
  /** Dernière authentification réussie (MFA vérifiée), jamais fournie par le client. */
  lastLoginAt?: ISODate | null;
}

export type LoyaltyProgramType = 'visits' | 'amount' | 'product';
export type RewardKind = 'free' | 'discount' | 'benefit';

export interface LoyaltyProgram {
  id: ID;
  organizationId: ID;
  name: string;
  type: LoyaltyProgramType;
  pointsRequired: number;
  rewardLabel: string;
  rewardKind: RewardKind;
  rewardValueCents: number;
  eligibleServices: string[];
  maxRedemptionsPerCustomer: number | null;
  active: boolean;
  createdAt: ISODate;
  updatedAt: ISODate;
  currentVersion: number;
}

/** Une version publiée est immuable : les points déjà acquis restent régis par elle. */
export interface LoyaltyProgramVersion {
  id: ID;
  organizationId: ID;
  programId: ID;
  version: number;
  rules: Omit<LoyaltyProgram, 'id' | 'organizationId' | 'createdAt' | 'updatedAt' | 'currentVersion'>;
  effectiveFrom: ISODate;
  createdBy: ID;
}

export interface LoyaltyAccount {
  id: ID;
  organizationId: ID;
  customerId: ID;
  programId: ID;
  points: number;
  lifetimePoints: number;
  version: number;
  updatedAt: ISODate;
}

/**
 * Compte consommateur du site fidélité (distinct de la session commerçant).
 * Le mot de passe est haché côté serveur (scrypt) ; l'identifiant personnel
 * numérique unique (max 8 chiffres, zéros initiaux conservés) est généré
 * serveur et n'a jamais d'effet sur les droits ni sur les tampons.
 */
export interface ConsumerAccount {
  id: ID;
  organizationId: ID;
  customerId: ID;
  /** NULL : carte créée au comptoir, sans compte numérique. */
  email: string | null;
  /** NULL : aucun mot de passe, connexion en ligne impossible. */
  passwordHash: string | null;
  /** Identifiant personnel unique par commerce, 1 à 8 chiffres, zéros initiaux conservés. */
  identifier: string;
  marketingOptIn: boolean;
  marketingOptInAt: ISODate | null;
  /** Jeton de réinitialisation du mot de passe (signé, usage unique) — jamais exposé au client. */
  resetToken?: string | null;
  resetTokenExpiresAt?: ISODate | null;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export type LoyaltyTransactionType = 'earn' | 'redeem' | 'referral' | 'correction' | 'expiration';

/** Registre append-only : aucune opération d'API ne permet de modifier ou supprimer une ligne. */
export interface LoyaltyTransaction {
  id: ID;
  organizationId: ID;
  customerId: ID;
  accountId: ID;
  type: LoyaltyTransactionType;
  points: number;
  reason: string;
  service: string | null;
  amountCents: number | null;
  staffUserId: ID | null;
  idempotencyKey: string;
  programVersion: number;
  createdAt: ISODate;
  correctedBy: ID | null;
  /** QR code source du crédit ; un seul crédit « earn » par QR (index unique partiel). */
  qrTokenId: ID | null;
}

export interface RewardDefinition {
  id: ID;
  organizationId: ID;
  programId: ID;
  label: string;
  kind: RewardKind;
  valueCents: number;
  conditions: string;
  expiresAfterDays: number | null;
  eligibleServices: string[];
  active: boolean;
  createdAt: ISODate;
}

export interface RewardInstance {
  id: ID;
  organizationId: ID;
  customerId: ID;
  definitionId: ID;
  programId: ID;
  code: string;
  /** Nombre de points immobilisés lors de l'émission, figé pour ne pas modifier un droit acquis. */
  pointsCost: number;
  status: 'available' | 'reserved' | 'used' | 'expired' | 'canceled';
  issuedAt: ISODate;
  expiresAt: ISODate | null;
  usedAt: ISODate | null;
}

export interface RewardRedemption {
  id: ID;
  organizationId: ID;
  rewardInstanceId: ID;
  customerId: ID;
  staffUserId: ID;
  service: string | null;
  idempotencyKey: string;
  status: 'confirmed' | 'reversed';
  createdAt: ISODate;
  reversedAt: ISODate | null;
  reversalReason: string | null;
}

export interface ReferralCode {
  id: ID;
  organizationId: ID;
  customerId: ID;
  code: string;
  active: boolean;
  createdAt: ISODate;
}

export type ReferralStatus = 'pending' | 'eligible' | 'confirmed' | 'rewarded' | 'rejected' | 'canceled';

export interface Referral {
  id: ID;
  organizationId: ID;
  codeId: ID;
  referrerCustomerId: ID;
  refereeCustomerId: ID;
  status: ReferralStatus;
  reason: string | null;
  createdAt: ISODate;
  qualifiedAt: ISODate | null;
  rewardedAt: ISODate | null;
  idempotencyKey: string;
}

export interface ReferralConfig {
  organizationId: ID;
  enabled: boolean;
  referrerRewardPoints: number;
  refereeRewardPoints: number;
  maxReferralsPerCustomer: number | null;
  eligibleServices: string[];
  requireManualReview: boolean;
  updatedAt: ISODate;
}

export type QrTokenType = 'card_validation' | 'card_access' | 'loyalty_join' | 'referral' | 'google_review' | 'website';

/** Le token ne contient aucune donnée personnelle lisible : seule une empreinte est stockée. */
export interface QrToken {
  id: ID;
  organizationId: ID;
  type: QrTokenType;
  customerId: ID | null;
  programId: ID | null;
  tokenHash: string;
  expiresAt: ISODate;
  usedAt: ISODate | null;
  singleUse: boolean;
  createdBy: ID | null;
  createdAt: ISODate;
}

export interface SecurityAlert {
  id: ID;
  organizationId: ID | null;
  type: 'burst_points' | 'duplicate_validation' | 'circular_referral' | 'mass_signup' | 'fast_redemption' | 'employee_volume' | 'rule_change' | 'suspicious_reward';
  severity: 'low' | 'medium' | 'high' | 'critical';
  subjectId: string | null;
  detail: string;
  status: 'open' | 'investigating' | 'resolved' | 'dismissed';
  createdAt: ISODate;
  resolvedAt: ISODate | null;
  resolvedBy: ID | null;
}

export interface AdminAuditLog {
  id: ID;
  actorId: ID;
  action: string;
  targetOrganizationId: ID | null;
  targetId: string | null;
  detail: string;
  sensitive: boolean;
  createdAt: ISODate;
}

export interface SupportTicket {
  id: ID;
  organizationId: ID;
  subject: string;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'open' | 'pending' | 'resolved' | 'closed';
  createdBy: ID;
  assigneeId: ID | null;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface SupportTicketMessage {
  id: ID;
  organizationId: ID;
  ticketId: ID;
  authorId: ID;
  body: string;
  internal: boolean;
  createdAt: ISODate;
}

export interface ImpersonationSession {
  id: ID;
  organizationId: ID;
  adminUserId: ID;
  reason: string;
  expiresAt: ISODate;
  startedAt: ISODate;
  endedAt: ISODate | null;
}

export interface MerchantWebsite {
  id: ID;
  organizationId: ID;
  slug: string;
  template: 'barbier' | 'coiffeur' | 'restaurant' | 'cafe' | 'institut' | 'commerce';
  status: 'draft' | 'preview' | 'published';
  publishedVersionId: ID | null;
  customDomain: string | null;
  domainVerified: boolean;
  createdAt: ISODate;
  updatedAt: ISODate;
}

export interface WebsiteVersion {
  id: ID;
  organizationId: ID;
  websiteId: ID;
  content: WebsiteContent;
  createdBy: ID;
  createdAt: ISODate;
  publishedAt: ISODate | null;
}

export interface WebsiteContent {
  name: string;
  logoSvg: string | null;
  primaryColor: string;
  tagline: string;
  description: string;
  services: Array<{ name: string; price: string; description: string }>;
  photos: string[];
  hours: string;
  address: string;
  phone: string;
  email: string;
  socials: Array<{ label: string; url: string }>;
  bookingUrl: string | null;
  googleReviewUrl: string | null;
}

export interface GoogleConnection {
  organizationId: ID;
  status: 'not_connected' | 'pending' | 'connected' | 'error';
  locationId: string | null;
  scopes: string[];
  note: string;
  connectedAt: ISODate | null;
  updatedAt: ISODate;
  /** Lien d'avis Google saisi manuellement par le commerçant (sans connexion OAuth). */
  manualReviewUrl?: string | null;
  /** Titre de l'établissement résolu automatiquement au retour OAuth. */
  locationTitle?: string | null;
}

export interface GoogleReview {
  id: ID;
  organizationId: ID;
  locationId: string;
  externalId: string;
  author: string | null;
  rating: number | null;
  text: string;
  receivedAt: ISODate;
  requiresHumanReview: boolean;
}

export interface ReviewReply {
  id: ID;
  organizationId: ID;
  reviewId: ID;
  draft: string;
  status: 'draft' | 'approved' | 'published' | 'rejected';
  createdBy: ID;
  createdAt: ISODate;
  publishedAt: ISODate | null;
}

export interface PromoCode {
  id: ID;
  /** Coupon Stripe (mode test) appliqué côté prestataire, jamais une réduction seulement affichée. */
  providerCouponId: string | null;
  code: string;
  plan: PlanKey;
  percentOff: number;
  maxUses: number | null;
  uses: number;
  expiresAt: ISODate | null;
  active: boolean;
  createdAt: ISODate;
}

export interface InvoiceRecord {
  id: ID;
  organizationId: ID;
  providerInvoiceId: string;
  number: string;
  amountCents: number;
  currency: string;
  status: 'paid' | 'open' | 'void' | 'uncollectible';
  hostedInvoiceUrl: string | null;
  createdAt: ISODate;
  environment?: DataEnvironment;
}

/** Dossier légal : le checkout réel reste bloqué tant que `validated` n'est pas vrai. */
export interface LegalEntityProfile {
  organizationId: ID;
  legalName: string;
  registrationNumber: string;
  vatNumber: string;
  registeredAddress: string;
  representativeName: string;
  representativeBirthDate: string;
  representativeMajorityConfirmed: boolean;
  documentPath: string | null;
  status: 'incomplete' | 'submitted' | 'validated' | 'rejected';
  submittedAt: ISODate | null;
  validatedAt: ISODate | null;
  validatedBy: ID | null;
  note: string;
  updatedAt: ISODate;
}

/** Dépense plateforme réelle saisie par un administrateur (jamais une estimation présentée comme réelle). */
export interface PlatformExpense {
  id: ID;
  label: string;
  category: string;
  amountCents: number;
  currency: string;
  incurredAt: ISODate;
  createdBy: ID;
  createdAt: ISODate;
  note: string;
  environment?: DataEnvironment;
}

/** État dérivé des webhooks Stripe, avec horodatage de l'événement le plus récent. */
export interface SubscriptionStateV2 {
  organizationId: ID;
  plan: PlanKey;
  status: 'trialing' | 'active' | 'past_due' | 'canceled' | 'none';
  annual: boolean;
  currentPeriodEnd: ISODate | null;
  cancelAtPeriodEnd: boolean;
  stripeCustomerId: string | null;
  stripeSubscriptionId: string | null;
  lastEventCreated: number;
  updatedAt: ISODate;
  environment?: DataEnvironment;
}

export interface QuotaUsage {
  organizationId: ID;
  period: string;
  emailsSent: number;
  smsSent: number;
  aiReplies: number;
  websites: number;
  customDomains: number;
  storageMb: number;
  updatedAt: ISODate;
}

/** Solde de SMS supplémentaires achetés (hors quota mensuel, jamais expirés au renouvellement). */
export interface SmsTopupBalance {
  organizationId: ID;
  balance: number;
  updatedAt: ISODate;
}

/** Achat de recharge SMS crédité uniquement après webhook Stripe vérifié. */
export interface SmsTopupPurchase {
  id: ID;
  organizationId: ID;
  stripeCheckoutSessionId: string;
  stripeEventId: string;
  quantity: number;
  priceCents: number;
  currency: string;
  createdAt: ISODate;
}

export interface OutboundMessageV2 {
  id: ID;
  organizationId: ID;
  category: 'transactional' | 'commercial' | 'internal';
  channel: 'email' | 'sms' | 'whatsapp';
  recipientHash: string;
  subject: string;
  body: string;
  status: 'queued' | 'accepted' | 'failed' | 'delivered' | 'bounced';
  provider: string;
  providerMessageId: string | null;
  costCents: number;
  idempotencyKey: string;
  createdAt: ISODate;
}

/** Note interne immuable de l'administration sur une organisation. */
export interface AdminNote {
  id: ID;
  organizationId: ID;
  authorId: ID;
  body: string;
  createdAt: ISODate;
}

/** Invitation d'un futur administrateur plateforme (jeton stocké haché). */
export interface AdminInvitation {
  id: ID;
  email: string;
  role: PlatformRole;
  tokenHash: string;
  expiresAt: ISODate;
  invitedBy: ID;
  createdAt: ISODate;
  acceptedAt: ISODate | null;
  revokedAt: ISODate | null;
  status: 'invited' | 'accepted' | 'revoked' | 'expired';
}

/** État « lu » d'une notification, propre à chaque administrateur. */
export interface AdminNotificationRead {
  userId: ID;
  notificationId: string;
  readAt: ISODate;
}

/** Préférence serveur d'un administrateur (clé/valeur JSON validée). */
export interface AdminSetting {
  userId: ID;
  key: string;
  value: Record<string, unknown>;
  updatedAt: ISODate;
}

/** Résultat horodaté d'une vérification d'intégration (lecture seule). */
export interface IntegrationCheck {
  id: ID;
  service: string;
  status: 'ok' | 'degraded' | 'not_configured' | 'error' | 'not_verified';
  mode: DataEnvironment;
  checkedAt: ISODate;
  checkedBy: ID;
  latencyMs: number | null;
  errorCode: string | null;
}

/** Incident technique réel constaté, avec acquittement et résolution tracés. */
export interface Incident {
  id: ID;
  organizationId: ID | null;
  source: 'api' | 'supabase' | 'stripe' | 'resend' | 'automation' | 'auth' | 'scheduler' | 'other';
  severity: 'info' | 'warning' | 'major' | 'critical';
  status: 'open' | 'acknowledged' | 'resolved';
  title: string;
  detail: string;
  createdAt: ISODate;
  acknowledgedAt: ISODate | null;
  acknowledgedBy: ID | null;
  resolvedAt: ISODate | null;
  resolvedBy: ID | null;
  resolutionNote: string | null;
}

export interface V2Snapshot {
  planConfigVersion: number;
  organizationMembers: OrganizationMember[];
  invitations: Invitation[];
  platformAdmins: PlatformAdminProfile[];
  loyaltyPrograms: LoyaltyProgram[];
  loyaltyProgramVersions: LoyaltyProgramVersion[];
  loyaltyAccounts: LoyaltyAccount[];
  loyaltyTransactions: LoyaltyTransaction[];
  rewardDefinitions: RewardDefinition[];
  rewardInstances: RewardInstance[];
  rewardRedemptions: RewardRedemption[];
  referralCodes: ReferralCode[];
  referrals: Referral[];
  referralConfigs: ReferralConfig[];
  qrTokens: QrToken[];
  securityAlerts: SecurityAlert[];
  adminAuditLogs: AdminAuditLog[];
  supportTickets: SupportTicket[];
  supportMessages: SupportTicketMessage[];
  impersonations: ImpersonationSession[];
  websites: MerchantWebsite[];
  websiteVersions: WebsiteVersion[];
  googleConnections: GoogleConnection[];
  googleReviews: GoogleReview[];
  reviewReplies: ReviewReply[];
  promoCodes: PromoCode[];
  legalProfiles: LegalEntityProfile[];
  subscriptionStates: SubscriptionStateV2[];
  quotaUsages: QuotaUsage[];
  smsTopupBalances: SmsTopupBalance[];
  smsTopupPurchases: SmsTopupPurchase[];
  invoices: InvoiceRecord[];
  outboundMessages: OutboundMessageV2[];
  processedWebhookEvents: Array<{ providerEventId: string; receivedAt: ISODate }>;
  maintenanceMode: { enabled: boolean; reason: string; updatedAt: ISODate };
  consumerAccounts: ConsumerAccount[];
  platformExpenses: PlatformExpense[];
  trialInvitations: TrialInvitation[];
  adminNotes: AdminNote[];
  adminInvitations: AdminInvitation[];
  adminNotificationReads: AdminNotificationRead[];
  adminSettings: AdminSetting[];
  integrationChecks: IntegrationCheck[];
  incidents: Incident[];
}

export function emptyV2Snapshot(): V2Snapshot {
  return {
    planConfigVersion: 1,
    organizationMembers: [],
    invitations: [],
    platformAdmins: [],
    loyaltyPrograms: [],
    loyaltyProgramVersions: [],
    loyaltyAccounts: [],
    loyaltyTransactions: [],
    rewardDefinitions: [],
    rewardInstances: [],
    rewardRedemptions: [],
    referralCodes: [],
    referrals: [],
    referralConfigs: [],
    qrTokens: [],
    securityAlerts: [],
    adminAuditLogs: [],
    supportTickets: [],
    supportMessages: [],
    impersonations: [],
    websites: [],
    websiteVersions: [],
    googleConnections: [],
    googleReviews: [],
    reviewReplies: [],
    promoCodes: [],
    legalProfiles: [],
    subscriptionStates: [],
    quotaUsages: [],
    smsTopupBalances: [],
    smsTopupPurchases: [],
    invoices: [],
    outboundMessages: [],
    processedWebhookEvents: [],
    maintenanceMode: { enabled: false, reason: '', updatedAt: new Date(0).toISOString() },
    consumerAccounts: [],
    platformExpenses: [],
    trialInvitations: [],
    adminNotes: [],
    adminInvitations: [],
    adminNotificationReads: [],
    adminSettings: [],
    integrationChecks: [],
    incidents: [],
  };
}


export interface TrialInvitation { id: ID; email: string; plan: PlanKey; startAt: ISODate | null; endAt: ISODate | null; tokenHash: string; expiresAt: ISODate; createdBy: ID; createdAt: ISODate; status: 'invited' | 'accepted' | 'revoked' | 'expired'; note: string | null; acceptedAt: ISODate | null; revokedAt: ISODate | null; organizationId: ID | null; }
