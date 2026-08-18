import React from 'react';
import { SEOHead } from '../components/layout/SEOHead';
import { Hero } from '../components/home/Hero';
import { QuickInfo } from '../components/home/QuickInfo';
import { AboutPreview } from '../components/home/AboutPreview';
import { SpecialtiesPreview } from '../components/home/SpecialtiesPreview';
import { DoctorsPreview } from '../components/home/DoctorsPreview';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { ReviewsPreview } from '../components/home/ReviewsPreview';
import { FAQPreview } from '../components/home/FAQPreview';
import { CTASection } from '../components/home/CTASection';

export const Home: React.FC = () => {
  return (
    <>
      <SEOHead
        title="Compassionate Multi Speciality Healthcare in Santosh Nagar"
        description="Sridhar Multi Speciality Hospital in Santosh Nagar, Hyderabad offers Orthopedics, Gynecology, 24x7 listed availability, and dedicated patient care."
        canonicalPath="/"
      />
      <main id="main-content">
        <Hero />
        <QuickInfo />
        <AboutPreview />
        <SpecialtiesPreview />
        <DoctorsPreview />
        <WhyChooseUs />
        <ReviewsPreview />
        <FAQPreview />
        <CTASection />
      </main>
    </>
  );
};
