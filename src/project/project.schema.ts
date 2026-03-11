import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

export type ProjectDocument = Project & Document;

/**
 * Project schema matching the MongoDB document structure for real estate projects.
 * Aligned with projectRecommender collection schema (location, summary, constructionStage, etc.).
 */
@Schema({ collection: 'projectRecommender', strict: false })
export class Project {
  @Prop({ type: Object })
  launchOffer?: { expiry?: number; text?: string };

  @Prop({ type: Object })
  configSummary?: {
    bedrooms?: unknown[];
    tuples?: unknown[];
    propertyTypes?: unknown[];
    propTypeBedrooms?: string;
    categorySummary?: Record<string, unknown>;
  };

  @Prop({ type: Object })
  sabLogo?: { mappingId?: string; _id?: unknown };

  @Prop({ type: Object })
  tempInfo?: { resale?: Record<string, unknown> };

  @Prop({ type: Object })
  tco?: { visibility?: boolean; mappingId?: string };

  @Prop({ type: Object })
  rei?: { sale?: Record<string, unknown>; rent?: Record<string, unknown> };

  @Prop({ type: Object })
  theme?: { description?: string; feedTheme?: string };

  @Prop({ type: Object })
  banners?: { tuples?: unknown[]; heading?: string };

  @Prop({ type: Object })
  areaDetails?: {
    openPercentage?: number;
    totalArea?: number[];
  };

  @Prop({ type: Object })
  rera?: {
    registrationStatus?: string;
    authorizedAdvertisers?: string;
    registrationNumber?: string;
  };

  @Prop({ type: Object })
  statusModified?: { timestamp?: number; workflow?: string };

  @Prop({ type: Object })
  seoContent?: {
    srpContent?: Record<string, unknown>;
    pageElements?: Record<string, unknown>;
    redirection?: Record<string, unknown>;
    pageSpecifiers?: unknown[];
    srpLinks?: Record<string, unknown>;
    url?: string;
  };

  @Prop({ type: Object })
  localityInfo?: {
    priceAppreciation?: Record<string, unknown>;
    ratings?: Record<string, unknown>;
  };

  @Prop({ type: Object })
  specificationDetails?: {
    description?: string;
    created?: Date;
    updated?: Date;
  };

  @Prop({ type: Object })
  premiumInfo?: {
    visibility?: boolean;
    endDate?: number;
    startDate?: number;
  };

  @Prop({ type: Object })
  sabCover?: { mappingId?: string; _id?: unknown };

  @Prop({ type: Object })
  paymentPlan?: { data?: Record<string, unknown>; document?: Record<string, unknown> };

  @Prop({ type: Object })
  floorPlanContent?: { resalePricePerSqft?: number };

  @Prop({ type: Object })
  srpDescription?: {
    templateMap?: Record<string, unknown>;
    text?: Record<string, unknown>;
  };

  @Prop({ type: Object })
  constructionStage?: {
    constructionTransitionDates?: Record<string, unknown>;
    constructionStatusInventory?: unknown[];
    completionDateTag?: string;
    listingTransactions?: unknown[];
    completionDate?: number;
    constructionStatus?: string;
    displayCompletionDate?: number;
    propertyCount?: number;
    completionDateLabel?: Record<string, unknown>;
    launchDate?: number;
    paidConstructionStatusInventory?: unknown[];
    towerCount?: number;
    constructionStatusLabel?: Record<string, unknown>;
    propertyTypes?: unknown[];
    constructionStatusTag?: string;
    amenities?: string[];
  };

  @Prop({ type: Object })
  exid?: { view?: string; mappingId?: string; visibility?: boolean };

  @Prop({ type: Object })
  transferFees?: { visibility?: boolean; description?: string; amount?: string };

  @Prop({ type: Object })
  newLaunchInfo?: {
    startDate?: number;
    visibility?: boolean;
    endDate?: number;
    label?: string;
  };

  @Prop({ type: Object })
  recommendations?: { projects?: unknown[] };

  @Prop({ type: Object })
  questionnaire?: { tuples?: unknown[] };

  @Prop({ type: Object })
  loadingFactor?: { min?: number; max?: number };

  @Prop({ type: Object })
  floorInfo?: {
    floorCount?: number | number[];
    startingFloor?: number;
  };

  @Prop({ type: Object })
  highlightStoriesMetaInfo?: {
    font?: string;
    backGroundPatternId?: string;
    visibility?: boolean;
    templateId?: string;
  };

  @Prop({ type: Object })
  locationFeatures?: { highlights?: Record<string, unknown> };

  @Prop({ type: Object })
  timestamps?: Record<string, Date>;

  @Prop({ type: Object })
  summary?: {
    categories?: Record<string, unknown>;
    display?: Record<string, unknown>;
    minPrice?: number;
    maxPrice?: number;
  };

  @Prop({ type: Object })
  customSummaryData?: { summary?: string; summaryJson?: string };

  @Prop({ type: Object })
  configSummaryV2?: {
    categorySummary?: Record<string, unknown>;
    propertyTypes?: unknown[];
    propTypeBedrooms?: string;
    bedrooms?: unknown[];
    tuples?: unknown[];
  };

  @Prop({ type: Object })
  floorPlanComponent?: { tuples?: unknown[] };

  @Prop({ type: Object })
  floorCount?: { min?: number; max?: number };

  /** Location: cityName, localityName, cityId, localityId, stateName, microMarketName, etc. */
  @Prop({ type: Object })
  location?: {
    cityId?: string;
    localityName?: string;
    localityUrlSlug?: string;
    longitude?: number;
    cityName?: string;
    localityId?: string;
    microMarketId?: string;
    landmarks?: unknown[];
    latitude?: number;
    stateId?: string;
    stateName?: string;
    citySeoLabel?: string;
    microMarketName?: string;
  };

  @Prop({ type: Object })
  listingDetails?: {
    selected?: Record<string, unknown>;
    totalCount?: Record<string, unknown>;
    propertyIds?: unknown[];
    tuples?: unknown[];
  };

  @Prop({ type: Object })
  listingTransactionDetails?: {
    backendUserOpinion?: unknown[];
    systemOpinion?: unknown[];
    preference?: string;
  };

  @Prop({ type: Object })
  brochure?: { mappingId?: string };

  @Prop({ type: Object })
  uspDetails?: { tuples?: unknown[] };

  @Prop({ type: Object })
  priceTrends?: {
    appreciation5Y?: number;
    visibility?: boolean;
    appreciationY?: number;
    appreciationQ?: number;
    resaleIncome?: number;
    areaConfig?: string;
    appreciation3Y?: number;
  };

  @Prop({ type: Object })
  ratingsAndReviews?: {
    ratingMap?: Record<string, unknown>;
    overallRating?: number;
  };

  @Prop({ type: Object })
  priceListInfo?: { mappingId?: string; captureDate?: number };

  @Prop({ type: Object })
  lockInPeriod?: { month?: number; year?: number };

  @Prop({ type: Object })
  builderInfo?: {
    name?: string;
    logoUrl?: string;
    shortLabel?: string;
  };

  @Prop({ type: Object })
  conversionFactor?: {
    projectLevel?: Record<string, unknown>;
    bhkLevel?: Record<string, unknown>;
    propTypeLevel?: Record<string, unknown>;
  };

  @Prop({ type: Object })
  areaUnitConfig?: Record<string, number>;

  @Prop({ type: Object })
  paymentPlanInfo?: { captureDate?: number; mappingId?: string };

  // Legacy / common fields
  @Prop()
  projectBuilderId?: string;

  @Prop()
  resaleCredits?: number;

  @Prop()
  _class?: string;

  @Prop({ type: [MongooseSchema.Types.Mixed] })
  autoGeneratedVideos?: unknown[];

  @Prop()
  entityType?: string;

  @Prop({ type: String, default: null })
  segment?: string | null;

  @Prop()
  parent?: string;

  @Prop()
  pmayEligible?: boolean;

  @Prop()
  mediaDirectory?: string;

  @Prop()
  description?: string;

  @Prop({ type: Date })
  created?: Date;

  @Prop()
  address?: string;

  @Prop({ type: [MongooseSchema.Types.Mixed] })
  floorPlans?: unknown[];

  @Prop()
  isPureR2M?: boolean;

  @Prop()
  builderId?: string;

  @Prop({ type: [MongooseSchema.Types.Mixed] })
  banks?: unknown[];

  @Prop()
  mappedBuilderId?: number;

  @Prop()
  priceType?: string;

  @Prop()
  xidPageUrl?: string;

  @Prop()
  isHighValue?: boolean;

  @Prop()
  gatedSociety?: boolean;

  @Prop()
  status?: string;

  @Prop({ type: [MongooseSchema.Types.Mixed] })
  phases?: unknown[];

  @Prop()
  name?: string;

  @Prop({ type: [MongooseSchema.Types.Mixed] })
  questionnaireIds?: unknown[];

  @Prop()
  primarySaleType?: string;

  @Prop()
  displayAddress?: string;

  @Prop()
  haveSabCampaign?: boolean;

  @Prop()
  phaseCount?: number;

  @Prop()
  visibility?: boolean;

  @Prop()
  localityPageExists?: boolean;

  @Prop()
  carpetAreaVisibility?: boolean;

  @Prop()
  dataSourceId?: string;

  @Prop({ type: MongooseSchema.Types.Mixed })
  projectUnitId?: string | number;

  @Prop()
  rentalCredits?: number;

  @Prop()
  showBsp?: boolean;

  @Prop()
  locationId?: string;

  @Prop()
  cslCredits?: number;

  @Prop()
  premiumInfoSystemOverride?: boolean;

  @Prop({ type: [MongooseSchema.Types.Mixed] })
  media?: unknown[];
}

export const ProjectSchema = SchemaFactory.createForClass(Project);

// Indexes for common search fields (location, summary price, name, constructionStage.amenities)
ProjectSchema.index({ name: 'text', address: 'text', displayAddress: 'text' });
ProjectSchema.index({ 'location.cityName': 1 });
ProjectSchema.index({ 'location.localityName': 1 });
ProjectSchema.index({ 'summary.minPrice': 1, 'summary.maxPrice': 1 });
ProjectSchema.index({ 'constructionStage.amenities': 1 });
ProjectSchema.index({ 'builderInfo.name': 1 });
