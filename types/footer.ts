export interface FooterLinkItem {
  readonly label: string;
  readonly href: string;
}

export interface TrustBadgeItem {
  readonly id: "origin" | "inspection" | "refund" | "support";
  readonly title: string;
  readonly description: string;
}

export interface ContactInfoData {
  readonly brandName: string;
  readonly originLocation: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly workingHours: string;
  readonly disclaimer: string;
}