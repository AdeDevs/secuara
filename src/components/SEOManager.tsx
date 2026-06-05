/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import { PageId, SEOData } from "../types";

const SEO_MAP: Record<PageId, SEOData> = {
  home: {
    title: "Compliance security & vCISO for healthcare and fintech",
    description:
      "Audit-ready compliance and fractional CISO services for healthcare and fintech in Atlanta, Lagos, and London.",
  },
  services: {
    title: "vCISO & fast compliance risk assessment services",
    description:
      "Get audit-ready compliance assessments starting at $1,500. Fractional CISO, pentesting, and response services.",
  },
  industries: {
    title: "Cybersecurity compliance consulting for regulated sectors",
    description:
      "Industry-focused security and regulatory compliance for HIPAA, NDPR, GDPR, and CMMC contractors.",
  },
  "case-studies": {
    title: "Secuara client outcomes & security success stories",
    description:
      "Real compliance outcomes for fintechs, clinics, and professional services in Atlanta, London, and Lagos.",
  },
  about: {
    title: "Meet the cybersecurity professionals behind Secuara",
    description:
      "Learn about our founder's technical background, our compliance mission, and active verified certifications.",
  },
  contact: {
    title: "Book a free cybersecurity & compliance advisory session",
    description:
      "Schedule a free 20-minute consultation directly. Pick a time on our interactive calendar. Contact us here.",
  },
};

interface SEOManagerProps {
  pageId: PageId;
}

export default function SEOManager({ pageId }: SEOManagerProps) {
  useEffect(() => {
    const data = SEO_MAP[pageId];
    if (data) {
      // Update page title
      document.title = `${data.title} | Secuara`;

      // Update or create meta description
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement("meta");
        metaDescription.setAttribute("name", "description");
        document.head.appendChild(metaDescription);
      }
      metaDescription.setAttribute("content", data.description);
    }
  }, [pageId]);

  return null;
}
