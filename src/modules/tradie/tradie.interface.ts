export interface AbnData {
  businessName?: string;
  status?: string;
  entityType?: string;
}

export interface SetupTradieProfileDto {
  businessName: string;
  businessNumber?: string;
  categoryIds: string[];
  regionIds: string[];
  serviceDescription?: string;
  website?: string;
  timeFrom?: string;
  timeTo?: string;
  openDays?: string[];
  isEmergencyAvailable?: boolean;
  isAvailable?: boolean | string;
  yearsOfExperience?: number | string;
  abn: string;
  abnData?: AbnData;
  licenseNumber?: string;
  licenseExpiryDate?: string;
  // resolved from uploaded files
  businessImageUrl?: string;
  businessVideoUrl?: string;
  tradeLicenseUrl?: string;
  publicLiabilityInsuranceUrl?: string;
  idProofUrl?: string;
}

// Kept for internal use / backwards compat
export interface UpdateTradieProfileDto {
  businessName?: string;
  businessLocation?: string;
  serviceDescription?: string;
  website?: string;
  bio?: string;
  awards?: string;
  hasLicense?: boolean;
  licenseNumber?: string;
  licenseExpiryDate?: string;
  serviceRadiusKm?: number;
  isEmergencyAvailable?: boolean;
  isAvailable?: boolean;
  timeFrom?: string;
  timeTo?: string;
  openDays?: string[];
  abnData?: AbnData;
}

export interface TradieFilterQuery {
  categoryId?: string;
  regionId?: string;
  rating?: string;
  availability?: string;
  emergency?: string;
  page?: number;
  limit?: number;
}

// Legacy — kept for createProfile internal use
export interface CreateTradieProfileDto {
  abn: string;
  yearsOfExperience: number;
  businessName?: string;
  businessLocation?: string;
  serviceDescription?: string;
  website?: string;
  bio?: string;
  awards?: string;
  hasLicense?: boolean;
  licenseNumber?: string;
  licenseExpiryDate?: string;
  serviceRadiusKm?: number;
  isEmergencyAvailable?: boolean;
  categoryIds: string[];
  regionIds: string[];
}

/** `GET /tradies/profile/stats`. Totals are all-time; the 30-day pairs feed the dashboard trends. */
export interface TradieStats {
  visitCount: number;
  visitsLast30Days: number;
  visitsPrevious30Days: number;
  /** Times a signed-in customer opened the contact details (phone, email). */
  contactCount: number;
  contactsLast30Days: number;
  contactsPrevious30Days: number;
  favouriteCount: number;
  reviewCount: number;
  averageRating: number;
  /** Approved reviews per star value. */
  ratingBreakdown: Record<'1' | '2' | '3' | '4' | '5', number>;
}
