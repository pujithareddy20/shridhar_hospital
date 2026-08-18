export interface HospitalInfo {
  name: string;
  type: string;
  address: string;
  landmark: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappRaw: string;
  email: string;
  timingListing: string;
  is24x7: boolean;
  googleRating: number;
  googleReviewCount: number;
  googleReviewUrl: string;
  googleMapsDirectionsUrl: string;
  googleMapsEmbedQuery: string;
  demoNotice: string;
  showDemoNotice: boolean;
  heroHeadline: string;
  heroSubheadline: string;
  logoUrl?: string;
  faviconUrl?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  linkedin?: string;
}

export interface WhyChooseUsCard {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface HomepageContent {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  heroCtaPrimaryLabel: string;
  heroCtaPrimaryUrl: string;
  heroCtaSecondaryLabel: string;
  heroCtaSecondaryUrl: string;
  aboutHeading: string;
  aboutDescription: string;
  aboutImage: string;
  whyChooseUsCards: WhyChooseUsCard[];
  ctaHeading: string;
  ctaDescription: string;
  ctaButtonLabel: string;
  ctaButtonUrl: string;
}

export interface Doctor {
  id: string;
  name: string;
  photo?: string;
  image?: string;
  specialization: string;
  qualification: string;
  experience: string;
  registrationNumber: string;
  description: string;
  availability: string;
  isConfirmed: boolean;
  isActive: boolean;
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Specialty {
  id: string;
  name: string;
  title?: string;
  slug: string;
  iconName: string;
  shortDescription: string;
  fullDescription: string;
  imageUrl?: string;
  isConfirmed: boolean;
  isActive: boolean;
  displayOrder: number;
  features?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface HospitalService {
  id: string;
  title: string;
  name?: string;
  slug?: string;
  description: string;
  shortDescription?: string;
  fullDescription?: string;
  iconName?: string;
  icon?: string;
  imageUrl?: string;
  status: 'Active' | 'Inactive';
  isActive: boolean;
  isConfirmed: boolean;
  displayOrder: number;
  features?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Appointment {
  id: string;
  referenceCode: string;
  fullName: string;
  mobileNumber: string;
  email?: string;
  department: string;
  preferredDate: string;
  preferredTime: string;
  message?: string;
  status: AppointmentStatus;
  createdAt: string;
  adminNotes?: string;
}

export type EnquiryStatus = 'Pending' | 'Handled';

export interface ContactEnquiry {
  id: string;
  name: string;
  mobile: string;
  email?: string;
  message: string;
  status: EnquiryStatus;
  createdAt: string;
}

export type GalleryCategory = 'Hospital' | 'Doctors' | 'Facilities' | 'Treatment / Care' | 'Other';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  thumbnailUrl?: string;
  altText: string;
  isDemoPlaceholder: boolean;
  isActive: boolean;
  displayOrder: number;
  uploadedAt: string;
  createdAt?: string;
}

export interface Testimonial {
  id: string;
  patientName: string;
  name?: string;
  review: string;
  rating: number;
  date: string;
  status: 'Published' | 'Draft';
  isPublished: boolean;
  source: string;
  isDemoPlaceholder: boolean;
  createdAt?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  displayOrder: number;
  published: boolean;
  isPublished: boolean;
  isConfirmed: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'staff';
}

export interface DashboardStats {
  totalAppointments: number;
  pendingAppointments: number;
  confirmedAppointments: number;
  completedAppointments: number;
  totalEnquiries: number;
  pendingEnquiries: number;
  totalDoctors: number;
  totalServices: number;
  totalGalleryImages: number;
  totalFaqs: number;
  googleRating: number;
  googleReviews: number;
}
