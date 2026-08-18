import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  addDoc,
  query,
  orderBy,
  onSnapshot,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';
import {
  HospitalInfo,
  Doctor,
  Specialty,
  HospitalService,
  Appointment,
  ContactEnquiry,
  GalleryItem,
  Testimonial,
  FAQItem,
  DashboardStats,
  AppointmentStatus,
  EnquiryStatus,
  HomepageContent,
} from '../types';
import {
  initialHospitalInfo,
  initialHomepageContent,
  initialDoctors,
  initialSpecialties,
  initialServices,
  initialGallery,
  initialFAQs,
  initialTestimonials,
} from '../data/initialHospitalData';

const STORAGE_KEYS = {
  INFO: 'sridhar_hospital_info_v2',
  HOMEPAGE: 'sridhar_homepage_cms_v2',
  APPOINTMENTS: 'sridhar_appointments_v2',
  ENQUIRIES: 'sridhar_enquiries_v2',
  DOCTORS: 'sridhar_doctors_v2',
  SPECIALTIES: 'sridhar_specialties_v2',
  SERVICES: 'sridhar_services_v2',
  GALLERY: 'sridhar_gallery_v2',
  FAQS: 'sridhar_faqs_v2',
  TESTIMONIALS: 'sridhar_testimonials_v2',
};

const initialAppointments: Appointment[] = [
  {
    id: 'apt-101',
    referenceCode: 'SMH-2026-8801',
    fullName: 'Ramesh Kumar (Demo Request)',
    mobileNumber: '9876543210',
    email: 'ramesh.sample@example.com',
    department: 'Orthopedics',
    preferredDate: '2026-08-20',
    preferredTime: 'Morning (10:00 AM - 01:00 PM)',
    message: 'Requesting consultation for knee joint pain.',
    status: 'Pending',
    createdAt: '2026-08-17T10:15:00Z',
  },
  {
    id: 'apt-102',
    referenceCode: 'SMH-2026-8802',
    fullName: 'Sunita Reddy (Demo Request)',
    mobileNumber: '9123456780',
    email: 'sunita.sample@example.com',
    department: 'Gynecology',
    preferredDate: '2026-08-21',
    preferredTime: 'Afternoon (01:00 PM - 04:00 PM)',
    message: 'General wellness checkup request.',
    status: 'Confirmed',
    createdAt: '2026-08-17T11:45:00Z',
  },
];

const initialEnquiries: ContactEnquiry[] = [
  {
    id: 'enq-201',
    name: 'Vijay Varma (Demo Enquiry)',
    mobile: '9848012345',
    email: 'vijay.demo@example.com',
    message: 'Query regarding outpatient consultation hours.',
    status: 'Pending',
    createdAt: '2026-08-17T12:00:00Z',
  },
];

function getStored<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch {
    return defaultValue;
  }
}

function setStored<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('sridhar_data_changed'));
    }
  } catch (error) {
    console.warn('Error saving to localStorage:', error);
  }
}

export const DataService = {
  // === Hospital Info ===
  async getHospitalInfo(): Promise<HospitalInfo> {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'clinic_info', 'main');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return { ...initialHospitalInfo, ...(docSnap.data() as HospitalInfo) };
        }
      } catch (e) {
        console.warn('Firestore getHospitalInfo fallback', e);
      }
    }
    return getStored<HospitalInfo>(STORAGE_KEYS.INFO, initialHospitalInfo);
  },

  async updateHospitalInfo(info: HospitalInfo): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'clinic_info', 'main'), info);
      } catch (e) {
        console.warn('Firestore updateHospitalInfo fallback', e);
      }
    }
    setStored(STORAGE_KEYS.INFO, info);
  },

  // === Homepage CMS ===
  async getHomepageContent(): Promise<HomepageContent> {
    if (isFirebaseConfigured && db) {
      try {
        const docRef = doc(db, 'homepage', 'main');
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          return { ...initialHomepageContent, ...(docSnap.data() as HomepageContent) };
        }
      } catch (e) {
        console.warn('Firestore getHomepageContent fallback', e);
      }
    }
    return getStored<HomepageContent>(STORAGE_KEYS.HOMEPAGE, initialHomepageContent);
  },

  async updateHomepageContent(content: HomepageContent): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'homepage', 'main'), content);
      } catch (e) {
        console.warn('Firestore updateHomepageContent fallback', e);
      }
    }
    setStored(STORAGE_KEYS.HOMEPAGE, content);
  },

  // === Appointments ===
  async getAppointments(): Promise<Appointment[]> {
    if (isFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'appointments'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const list: Appointment[] = [];
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<Appointment, 'id'>) });
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.warn('Firestore getAppointments fallback', e);
      }
    }
    return getStored<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
  },

  async createAppointment(appointment: Omit<Appointment, 'id' | 'createdAt' | 'referenceCode' | 'status'>): Promise<Appointment> {
    const referenceCode = `SMH-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newAppointment: Appointment = {
      ...appointment,
      id: 'apt-' + Date.now(),
      referenceCode,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    if (isFirebaseConfigured && db) {
      try {
        const docRef = await addDoc(collection(db, 'appointments'), newAppointment);
        newAppointment.id = docRef.id;
      } catch (e) {
        console.warn('Firestore createAppointment fallback', e);
      }
    }

    const current = getStored<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
    setStored(STORAGE_KEYS.APPOINTMENTS, [newAppointment, ...current]);
    return newAppointment;
  },

  async updateAppointmentStatus(id: string, status: AppointmentStatus, adminNotes?: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'appointments', id), { status, adminNotes: adminNotes || '' });
      } catch (e) {
        console.warn('Firestore updateAppointmentStatus fallback', e);
      }
    }
    const current = getStored<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
    const updated = current.map((a) => (a.id === id ? { ...a, status, adminNotes: adminNotes ?? a.adminNotes } : a));
    setStored(STORAGE_KEYS.APPOINTMENTS, updated);
  },

  async deleteAppointment(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'appointments', id));
      } catch (e) {
        console.warn('Firestore deleteAppointment fallback', e);
      }
    }
    const current = getStored<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, initialAppointments);
    setStored(STORAGE_KEYS.APPOINTMENTS, current.filter((a) => a.id !== id));
  },

  // === Contact Enquiries ===
  async getEnquiries(): Promise<ContactEnquiry[]> {
    if (isFirebaseConfigured && db) {
      try {
        const q = query(collection(db, 'contact_enquiry'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const list: ContactEnquiry[] = [];
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<ContactEnquiry, 'id'>) });
        });
        if (list.length > 0) return list;
      } catch (e) {
        console.warn('Firestore getEnquiries fallback', e);
      }
    }
    return getStored<ContactEnquiry[]>(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
  },

  async createEnquiry(enquiry: Omit<ContactEnquiry, 'id' | 'createdAt' | 'status'>): Promise<ContactEnquiry> {
    const newEnquiry: ContactEnquiry = {
      ...enquiry,
      id: 'enq-' + Date.now(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    if (isFirebaseConfigured && db) {
      try {
        const docRef = await addDoc(collection(db, 'contact_enquiry'), newEnquiry);
        newEnquiry.id = docRef.id;
      } catch (e) {
        console.warn('Firestore createEnquiry fallback', e);
      }
    }

    const current = getStored<ContactEnquiry[]>(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    setStored(STORAGE_KEYS.ENQUIRIES, [newEnquiry, ...current]);
    return newEnquiry;
  },

  async updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, 'contact_enquiry', id), { status });
      } catch (e) {
        console.warn('Firestore updateEnquiryStatus fallback', e);
      }
    }
    const current = getStored<ContactEnquiry[]>(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    setStored(
      STORAGE_KEYS.ENQUIRIES,
      current.map((e) => (e.id === id ? { ...e, status } : e))
    );
  },

  async deleteEnquiry(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'contact_enquiry', id));
      } catch (e) {
        console.warn('Firestore deleteEnquiry fallback', e);
      }
    }
    const current = getStored<ContactEnquiry[]>(STORAGE_KEYS.ENQUIRIES, initialEnquiries);
    setStored(STORAGE_KEYS.ENQUIRIES, current.filter((e) => e.id !== id));
  },

  // === Doctors ===
  async getDoctors(onlyActive = false): Promise<Doctor[]> {
    let list: Doctor[] = [];
    if (isFirebaseConfigured && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'doctor_profile'));
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<Doctor, 'id'>) });
        });
      } catch (e) {
        console.warn('Firestore getDoctors fallback', e);
      }
    }

    if (list.length === 0) {
      list = getStored<Doctor[]>(STORAGE_KEYS.DOCTORS, initialDoctors);
    }

    // Fix any broken sample URLs in cached data
    list = list.map((d) => {
      if (d.photo?.includes('photo-1594824813576') || d.image?.includes('photo-1594824813576')) {
        const fixedUrl = 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80';
        return { ...d, photo: fixedUrl, image: fixedUrl };
      }
      return d;
    });

    if (onlyActive) {
      list = list.filter((d) => d.isActive !== false);
    }

    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async saveDoctor(doctor: Doctor): Promise<Doctor> {
    const list = getStored<Doctor[]>(STORAGE_KEYS.DOCTORS, initialDoctors);
    const existingIndex = list.findIndex((d) => d.id === doctor.id);
    const updatedDoctor: Doctor = {
      ...doctor,
      isActive: doctor.isActive !== false,
      displayOrder: Number(doctor.displayOrder) || 1,
      photo: doctor.photo || doctor.image,
      image: doctor.image || doctor.photo,
      updatedAt: new Date().toISOString(),
      createdAt: doctor.createdAt || new Date().toISOString(),
    };

    let updated: Doctor[];
    if (existingIndex >= 0) {
      updated = [...list];
      updated[existingIndex] = updatedDoctor;
    } else {
      updated = [...list, updatedDoctor];
    }

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'doctor_profile', updatedDoctor.id), updatedDoctor);
      } catch (e) {
        console.warn('Firestore saveDoctor fallback', e);
      }
    }

    setStored(STORAGE_KEYS.DOCTORS, updated);
    return updatedDoctor;
  },

  async deleteDoctor(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'doctor_profile', id));
      } catch (e) {
        console.warn('Firestore deleteDoctor fallback', e);
      }
    }
    const list = getStored<Doctor[]>(STORAGE_KEYS.DOCTORS, initialDoctors);
    setStored(STORAGE_KEYS.DOCTORS, list.filter((d) => d.id !== id));
  },

  // === Specialties / Services ===
  async getSpecialties(onlyActive = false): Promise<Specialty[]> {
    let list = getStored<Specialty[]>(STORAGE_KEYS.SPECIALTIES, initialSpecialties);
    if (onlyActive) {
      list = list.filter((s) => s.isActive !== false);
    }
    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async saveSpecialty(spec: Specialty): Promise<Specialty> {
    const list = getStored<Specialty[]>(STORAGE_KEYS.SPECIALTIES, initialSpecialties);
    const existingIndex = list.findIndex((s) => s.id === spec.id);
    const updatedSpec: Specialty = {
      ...spec,
      isActive: spec.isActive !== false,
      displayOrder: Number(spec.displayOrder) || 1,
      updatedAt: new Date().toISOString(),
      createdAt: spec.createdAt || new Date().toISOString(),
    };

    let updated: Specialty[];
    if (existingIndex >= 0) {
      updated = [...list];
      updated[existingIndex] = updatedSpec;
    } else {
      updated = [...list, updatedSpec];
    }

    setStored(STORAGE_KEYS.SPECIALTIES, updated);
    return updatedSpec;
  },

  async getServices(onlyActive = false): Promise<HospitalService[]> {
    let list: HospitalService[] = [];
    if (isFirebaseConfigured && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'services'));
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<HospitalService, 'id'>) });
        });
      } catch (e) {
        console.warn('Firestore getServices fallback', e);
      }
    }

    if (list.length === 0) {
      list = getStored<HospitalService[]>(STORAGE_KEYS.SERVICES, initialServices);
    }

    if (onlyActive) {
      list = list.filter((s) => s.status === 'Active' || s.isActive !== false);
    }

    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async saveService(service: HospitalService): Promise<HospitalService> {
    const list = getStored<HospitalService[]>(STORAGE_KEYS.SERVICES, initialServices);
    const existingIndex = list.findIndex((s) => s.id === service.id);
    const updatedService: HospitalService = {
      ...service,
      slug: service.slug || service.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      isActive: service.status === 'Active' && service.isActive !== false,
      displayOrder: Number(service.displayOrder) || 1,
      updatedAt: new Date().toISOString(),
      createdAt: service.createdAt || new Date().toISOString(),
    };

    let updated: HospitalService[];
    if (existingIndex >= 0) {
      updated = [...list];
      updated[existingIndex] = updatedService;
    } else {
      updated = [...list, updatedService];
    }

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'services', updatedService.id), updatedService);
      } catch (e) {
        console.warn('Firestore saveService fallback', e);
      }
    }

    setStored(STORAGE_KEYS.SERVICES, updated);
    return updatedService;
  },

  async deleteService(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'services', id));
      } catch (e) {
        console.warn('Firestore deleteService fallback', e);
      }
    }
    const list = getStored<HospitalService[]>(STORAGE_KEYS.SERVICES, initialServices);
    setStored(STORAGE_KEYS.SERVICES, list.filter((s) => s.id !== id));
  },

  // === Gallery ===
  async getGallery(onlyActive = false): Promise<GalleryItem[]> {
    let list: GalleryItem[] = [];
    if (isFirebaseConfigured && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'gallery'));
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) });
        });
      } catch (e) {
        console.warn('Firestore getGallery fallback', e);
      }
    }

    if (list.length === 0) {
      list = getStored<GalleryItem[]>(STORAGE_KEYS.GALLERY, initialGallery);
    }

    if (onlyActive) {
      list = list.filter((g) => g.isActive !== false);
    }

    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async addGalleryItem(item: Omit<GalleryItem, 'id' | 'uploadedAt'>): Promise<GalleryItem> {
    const newItem: GalleryItem = {
      ...item,
      id: 'g-' + Date.now(),
      isActive: item.isActive !== false,
      displayOrder: Number(item.displayOrder) || 1,
      uploadedAt: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString(),
    };

    if (isFirebaseConfigured && db) {
      try {
        const docRef = await addDoc(collection(db, 'gallery'), newItem);
        newItem.id = docRef.id;
      } catch (e) {
        console.warn('Firestore addGalleryItem fallback', e);
      }
    }

    const current = getStored<GalleryItem[]>(STORAGE_KEYS.GALLERY, initialGallery);
    setStored(STORAGE_KEYS.GALLERY, [newItem, ...current]);
    return newItem;
  },

  async saveGalleryItem(item: GalleryItem): Promise<GalleryItem> {
    const current = getStored<GalleryItem[]>(STORAGE_KEYS.GALLERY, initialGallery);
    const existingIndex = current.findIndex((g) => g.id === item.id);
    let updated: GalleryItem[];
    if (existingIndex >= 0) {
      updated = [...current];
      updated[existingIndex] = item;
    } else {
      updated = [item, ...current];
    }

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'gallery', item.id), item);
      } catch (e) {
        console.warn('Firestore saveGalleryItem fallback', e);
      }
    }

    setStored(STORAGE_KEYS.GALLERY, updated);
    return item;
  },

  async deleteGalleryItem(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'gallery', id));
      } catch (e) {
        console.warn('Firestore deleteGalleryItem fallback', e);
      }
    }
    const current = getStored<GalleryItem[]>(STORAGE_KEYS.GALLERY, initialGallery);
    setStored(STORAGE_KEYS.GALLERY, current.filter((g) => g.id !== id));
  },

  // === FAQs ===
  async getFAQs(onlyPublished = false): Promise<FAQItem[]> {
    let list: FAQItem[] = [];
    if (isFirebaseConfigured && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'faq'));
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<FAQItem, 'id'>) });
        });
      } catch (e) {
        console.warn('Firestore getFAQs fallback', e);
      }
    }

    if (list.length === 0) {
      list = getStored<FAQItem[]>(STORAGE_KEYS.FAQS, initialFAQs);
    }

    if (onlyPublished) {
      list = list.filter((f) => f.published !== false && f.isPublished !== false);
    }

    return list.sort((a, b) => (a.displayOrder ?? 99) - (b.displayOrder ?? 99));
  },

  async saveFAQ(faq: FAQItem): Promise<FAQItem> {
    const list = getStored<FAQItem[]>(STORAGE_KEYS.FAQS, initialFAQs);
    const existingIndex = list.findIndex((f) => f.id === faq.id);
    const updatedFAQ: FAQItem = {
      ...faq,
      published: faq.isPublished !== false,
      isPublished: faq.isPublished !== false,
      displayOrder: Number(faq.displayOrder) || 1,
      updatedAt: new Date().toISOString(),
      createdAt: faq.createdAt || new Date().toISOString(),
    };

    let updated: FAQItem[];
    if (existingIndex >= 0) {
      updated = [...list];
      updated[existingIndex] = updatedFAQ;
    } else {
      updated = [...list, updatedFAQ];
    }

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'faq', updatedFAQ.id), updatedFAQ);
      } catch (e) {
        console.warn('Firestore saveFAQ fallback', e);
      }
    }

    setStored(STORAGE_KEYS.FAQS, updated);
    return updatedFAQ;
  },

  async deleteFAQ(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'faq', id));
      } catch (e) {
        console.warn('Firestore deleteFAQ fallback', e);
      }
    }
    const list = getStored<FAQItem[]>(STORAGE_KEYS.FAQS, initialFAQs);
    setStored(STORAGE_KEYS.FAQS, list.filter((f) => f.id !== id));
  },

  // === Testimonials / Reviews ===
  async getTestimonials(onlyPublished = false): Promise<Testimonial[]> {
    let list: Testimonial[] = [];
    if (isFirebaseConfigured && db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'testimonials'));
        querySnapshot.forEach((d) => {
          list.push({ id: d.id, ...(d.data() as Omit<Testimonial, 'id'>) });
        });
      } catch (e) {
        console.warn('Firestore getTestimonials fallback', e);
      }
    }

    if (list.length === 0) {
      list = getStored<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
    }

    if (onlyPublished) {
      list = list.filter((t) => t.status === 'Published' || t.isPublished !== false);
    }

    return list;
  },

  async saveTestimonial(testimonial: Testimonial): Promise<Testimonial> {
    const list = getStored<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
    const existingIndex = list.findIndex((t) => t.id === testimonial.id);
    const updatedTestimonial: Testimonial = {
      ...testimonial,
      isPublished: testimonial.status === 'Published' && testimonial.isPublished !== false,
      patientName: testimonial.patientName || testimonial.name || 'Patient',
      createdAt: testimonial.createdAt || new Date().toISOString(),
    };

    let updated: Testimonial[];
    if (existingIndex >= 0) {
      updated = [...list];
      updated[existingIndex] = updatedTestimonial;
    } else {
      updated = [...list, updatedTestimonial];
    }

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, 'testimonials', updatedTestimonial.id), updatedTestimonial);
      } catch (e) {
        console.warn('Firestore saveTestimonial fallback', e);
      }
    }

    setStored(STORAGE_KEYS.TESTIMONIALS, updated);
    return updatedTestimonial;
  },

  async deleteTestimonial(id: string): Promise<void> {
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, 'testimonials', id));
      } catch (e) {
        console.warn('Firestore deleteTestimonial fallback', e);
      }
    }
    const list = getStored<Testimonial[]>(STORAGE_KEYS.TESTIMONIALS, initialTestimonials);
    setStored(STORAGE_KEYS.TESTIMONIALS, list.filter((t) => t.id !== id));
  },

  // === Dashboard Stats Aggregator ===
  async getDashboardStats(): Promise<DashboardStats> {
    const [appointments, enquiries, doctors, services, gallery, faqs, info] = await Promise.all([
      this.getAppointments(),
      this.getEnquiries(),
      this.getDoctors(false),
      this.getServices(false),
      this.getGallery(false),
      this.getFAQs(false),
      this.getHospitalInfo(),
    ]);

    return {
      totalAppointments: appointments.length,
      pendingAppointments: appointments.filter((a) => a.status === 'Pending').length,
      confirmedAppointments: appointments.filter((a) => a.status === 'Confirmed').length,
      completedAppointments: appointments.filter((a) => a.status === 'Completed').length,
      totalEnquiries: enquiries.length,
      pendingEnquiries: enquiries.filter((e) => e.status === 'Pending').length,
      totalDoctors: doctors.length,
      totalServices: services.length,
      totalGalleryImages: gallery.length,
      totalFaqs: faqs.length,
      googleRating: info.googleRating,
      googleReviews: info.googleReviewCount,
    };
  },
};
