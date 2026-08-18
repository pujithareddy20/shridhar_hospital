import React, { useEffect } from 'react';
import { useHospital } from '../../context/HospitalContext';
import { generateHospitalSchema } from '../../utils/schemaOrg';

interface SEOHeadProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalPath?: string;
  type?: string;
}

export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  keywords,
  canonicalPath = '',
  type = 'website',
}) => {
  const { info } = useHospital();

  const siteTitle = title
    ? `${title} | Sridhar Multi Speciality Hospital`
    : 'Sridhar Multi Speciality Hospital | Santosh Nagar, Hyderabad';

  const metaDescription =
    description ||
    'Sridhar Multi Speciality Hospital in Santosh Nagar, Hyderabad. Multi-speciality clinical care offering Orthopedics, Gynecology, 24x7 listed availability, and dedicated patient care.';

  useEffect(() => {
    // Document Title
    document.title = siteTitle;

    // Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', metaDescription);

    // Meta Keywords
    if (keywords) {
      let metaKw = document.querySelector('meta[name="keywords"]');
      if (!metaKw) {
        metaKw = document.createElement('meta');
        metaKw.setAttribute('name', 'keywords');
        document.head.appendChild(metaKw);
      }
      metaKw.setAttribute('content', keywords);
    }

    // OpenGraph Title & Description
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', siteTitle);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', metaDescription);

    // Canonical link
    const fullCanonicalUrl = `https://sridharhospital.com${canonicalPath}`;
    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement('link');
      linkCanonical.setAttribute('rel', 'canonical');
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute('href', fullCanonicalUrl);

    // Inject Schema.org JSON-LD
    let scriptTag = document.getElementById('hospital-schema-jsonld') as HTMLScriptElement | null;
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'hospital-schema-jsonld';
      scriptTag.type = 'application/ld+json';
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = JSON.stringify(generateHospitalSchema(info));
  }, [siteTitle, metaDescription, keywords, canonicalPath, type, info]);

  return null;
};
