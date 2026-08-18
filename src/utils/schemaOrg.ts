import { HospitalInfo } from '../types';

export function generateHospitalSchema(info: HospitalInfo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Hospital',
    name: info.name,
    description: `${info.name} is a multi-speciality hospital in Santosh Nagar, Hyderabad providing Orthopedics, Gynecology, and round-the-clock patient care.`,
    url: 'https://sridharhospital.com',
    telephone: info.phoneRaw,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'No. 7-99, Maruthi Nagar Main Rd, opposite Bata Show Room',
      addressLocality: 'Santosh Nagar',
      addressRegion: 'Telangana',
      postalCode: '500059',
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 17.3484, // Santosh Nagar, Hyderabad general coordinates
      longitude: 78.5089,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: info.googleRating.toString(),
      reviewCount: info.googleReviewCount.toString(),
      bestRating: '5',
      worstRating: '1',
    },
    medicalSpecialty: [
      'Orthopedics',
      'Gynecology',
    ],
    department: [
      {
        '@type': 'MedicalSpecialty',
        name: 'Orthopedics',
      },
      {
        '@type': 'MedicalSpecialty',
        name: 'Gynecology',
      },
    ],
  };
}
