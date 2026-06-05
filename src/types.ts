/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PageId =
  | "home"
  | "services"
  | "industries"
  | "case-studies"
  | "about"
  | "contact";

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  price?: string;
  timeline?: string;
  ctaText: string;
}

export interface IndustryItem {
  id: string;
  title: string;
  regulation: string;
  anxiety: string;
  paragraphs: string[];
  focus: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  code: string;
  verified: boolean;
  link: string;
}

export interface ProblemCard {
  id: string;
  anxiety: string;
  description: string;
}

export interface HowItWorksStep {
  step: number;
  title: string;
  description: string;
}

export interface SEOData {
  title: string;
  description: string;
}
