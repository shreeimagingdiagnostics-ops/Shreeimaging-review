'use client';

import React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Star, CheckCircle, Eye } from 'lucide-react';
import ReviewsPage from './reviews-page';

interface ReviewData {
  name: string;
  phone: string;
  service: string;
  cleanliness: number;
  staffBehaviour: number;
  doctorBehaviour: number;
  parkingFacility: number;
  equipmentQuality: number;
  overallExperience: string;
}

const ReviewForm = () => {
  const [formData, setFormData] = useState<ReviewData>({
    name: '',
    phone: '',
    service: '',
    cleanliness: 0,
    staffBehaviour: 0,
    doctorBehaviour: 0,
    parkingFacility: 0,
    equipmentQuality: 0,
    overallExperience: '',
  });

  const services = [
    '2D Echo',
    '4 Times Follicular Monitoring Study',
    'Ascitic Fluid Examination',
    'Ascitic Fluid Examination With USG with Pathology',
    'Biopsy',
    'B/L Chest',
    'B/L Sono Mammography',
    'Both Tiffa',
    'B Scan (USG B/L Orbits)',
    'Carotid Doppler',
    'Color Doppler Scrotum',
    'Colour Doppler Abdomen',
    'Colour Doppler Lower Limb (U/L)',
    'Doppler B/L Lower Limb',
    'Doppler Lower Limb Arterial and Venous',
    'Doppler Portal Vein / IVC / HV',
    'Doppler Upper Extremity',
    'Doppler Upper & Lower Both Limb Arterial & Vascular',
    'Doppler Upper & Lower Limb Single Arterial & Vascular',
    'Early Obs',
    'FANC USG Guided',
    'Fetal Doppler',
    'Fetal Doppler Twins',
    'Fetal Doppler With Biophysical Profile',
    'Fluid Aspiration (Diagnostic Only)',
    'Fluid Aspiration (Therapeutic)',
    'Fluid Aspiration With R/M Test',
    'FNAC Non USG Guided',
    'FWB Late',
    'FWB Twins',
    'HR USG Abdomen',
    'HR USG Inguino Scrotum Region',
    'HR USG Male Breast',
    'HR USG Neck',
    'HR USG R/Knee',
    'HR USG Shoulder',
    'HR USG Whole Abdomen with Appendix',
    'Inguino-Scrotal Region and Testis',
    'K.U.B. Female',
    'K.U.B. Male',
    'KUB + Pelvis',
    'KUB With Inguino Scrotum',
    'Late Obs with Biophysical Profile',
    'Late USG Obs',
    'Left Hand Colour Doppler',
    'Left Lower Limb',
    'Lower Abdomen',
    'NT - NB Scan',
    'NT NB Scan With UTA Doppler',
    'NT NB Twin Fetus Scan',
    'NT-NB with UTA Doppler (Twin)',
    'Obs',
    'PHT Doppler',
    'Pleural Fluid Aspiration Only',
    'Renal Doppler',
    'Spleen Shunt Doppler',
    'Thigh Soft Tissue',
    'Tiffa',
    'Tiffa Scan',
    'TVS for Extended Follicular Study',
    'Twins Fetal Echo',
    'Twins Tiffa Scan',
    'U/L Sono Mammography',
    'Upper Extremity Colour Doppler Single',
    'USG 2D Fetal Echo',
    'USG 4D Fetal Scan',
    'USG B/L Breast',
    'USG Breast',
    'USG Chest For Fluid',
    'USG Cranial',
    'USG Fetal Echo',
    'USG Guided Fluid Aspiration Therapeutic',
    'USG Guided FNAC Only',
    'USG Inguino Scrotum',
    'USG KUB',
    'USG Neck',
    'USG Obs Color Doppler With Biophysical Profile',
    'USG Obs Late',
    'USG Obs Late Twin',
    'USG Obs Mid Trimester',
    'USG Obs Twin (Mid Trimester)',
    'USG Pelvis',
    'USG Scalp',
    'USG Scrotum Region',
    'USG Soft Tissue',
    'USG Soft Tissue (MSK)',
    'USG Thorax',
    'USG TVS',
    'USG TVS 3D',
    'USG Upper Abdomen',
    'USG W/A & HR USG Soft Tissue',
    'USG W/A With Renal Doppler',
    'Uterine Doppler',
    'Whole Abdomen',
    'Whole Abdomen + Pelvis',
    'Whole Abdomen With Inguino-Scrotal Region',
    'Whole Abdomen With TVS',
    'Other',
  ];

  const [submitted, setSubmitted] = useState(false);
  const [showReviews, setShowReviews] = useState(false);

  const categories = [
    { key: 'cleanliness', label: 'Cleanliness' },
    { key: 'staffBehaviour', label: 'Staff Behaviour' },
    { key: 'doctorBehaviour', label: 'Doctor Behaviour' },
    { key: 'parkingFacility', label: 'Parking Facility' },
    { key: 'equipmentQuality', label: 'Equipment Quality' },
  ];

  const handleRatingChange = (category: string, rating: number) => {
    setFormData((prev) => ({
      ...prev,
      [category]: rating,
    }));
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Save review to localStorage
    const existingReviews = localStorage.getItem('shree-reviews');
    const reviews = existingReviews ? JSON.parse(existingReviews) : [];
    reviews.push(formData);
    localStorage.setItem('shree-reviews', JSON.stringify(reviews));

    console.log('Review submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        phone: '',
        service: '',
        cleanliness: 0,
        staffBehaviour: 0,
        doctorBehaviour: 0,
        parkingFacility: 0,
        equipmentQuality: 0,
        overallExperience: '',
      });
    }, 3000);
  };

  const RatingStars = ({ category, value }: { category: string; value: number }) => (
    <div className="flex gap-0.5 sm:gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onClick={() => handleRatingChange(category, star)}
          className="transition-all duration-200 hover:scale-110 focus:outline-none p-0.5"
          aria-label={`Rate ${star} stars`}
        >
          <Star
            size={24}
            className={`sm:w-8 sm:h-8 ${
              star <= value
                ? 'fill-primary text-primary'
                : 'text-muted-foreground/30 stroke-1'
            } transition-all duration-200`}
          />
        </button>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <>
        <div className="min-h-screen flex items-center justify-center bg-background p-4">
          <Card className="w-full max-w-md p-10 text-center border-0 shadow-2xl">
            <div className="flex justify-center mb-6">
              <CheckCircle size={72} className="text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-primary mb-3">
              Thank You!
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Your feedback has been submitted successfully. We appreciate your valuable insights and commitment to helping us improve.
            </p>
          </Card>
        </div>
        {showReviews && <ReviewsPage onClose={() => setShowReviews(false)} />}
      </>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-background">
        {/* Header Section with gradient background */}
        <div className="bg-gradient-to-r from-background via-background to-white/50">
          <div className="max-w-5xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-16 lg:py-24">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-3 text-balance text-primary">
                Patient Reviews
              </h1>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground font-light max-w-2xl mx-auto leading-relaxed px-2 text-pretty">
                Help us improve by sharing your experience. Your feedback is invaluable to our commitment to excellence in patient care.
              </p>
            </div>
          </div>
        </div>

        {/* Form Section */}
        <div className="max-w-4xl mx-auto px-3 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <Card className="border-0 shadow-xl p-6 sm:p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-10">
              {/* Contact Information Section */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-1">
                    Contact Information
                  </h2>
                  <div className="h-1 w-12 bg-primary rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <Label htmlFor="name" className="text-foreground font-semibold text-base">
                      Full Name <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      required
                      className="h-12 text-base border-2 border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="phone" className="text-foreground font-semibold text-base">
                      Phone Number <span className="text-primary">*</span>
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 XXXXX XXXXX"
                      required
                      className="h-12 text-base border-2 border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="service" className="text-foreground font-semibold text-base">
                    Service Availed <span className="text-primary">*</span>
                  </Label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    required
                    className="h-12 w-full text-base border-2 border-input rounded-md px-4 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all bg-white"
                  >
                    <option value="">Select a service</option>
                    {services.map((svc) => (
                      <option key={svc} value={svc}>
                        {svc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Rating Section */}
              <div className="space-y-8 border-t-2 border-input pt-10">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-1">
                    Rate Your Experience
                  </h2>
                  <div className="h-1 w-12 bg-primary rounded-full"></div>
                </div>
                <p className="text-muted-foreground text-base leading-relaxed">
                  Please rate the following aspects of our service on a scale of 1 to 5 stars
                </p>

                <div className="space-y-6">
                  {categories.map((category, index) => (
                    <div
                      key={category.key}
                      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-6 pb-6 ${
                        index !== categories.length - 1 ? 'border-b border-input' : ''
                      }`}
                    >
                      <Label className="font-semibold text-foreground text-sm sm:text-base min-w-full sm:min-w-[180px]">
                        {category.label}
                      </Label>
                      <RatingStars
                        category={category.key}
                        value={formData[category.key as keyof ReviewData] as number}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Overall Experience Section */}
              <div className="space-y-4 border-t-2 border-input pt-10">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-1">
                    Additional Comments
                  </h2>
                  <div className="h-1 w-12 bg-primary rounded-full"></div>
                </div>
                <Label htmlFor="feedback" className="text-foreground font-semibold text-base block">
                  Share your detailed feedback <span className="text-muted-foreground font-normal">(optional)</span>
                </Label>
                <Textarea
                  id="feedback"
                  name="overallExperience"
                  value={formData.overallExperience}
                  onChange={handleInputChange}
                  placeholder="Please share your experience, what we did well, and areas for improvement..."
                  rows={6}
                  className="text-base border-2 border-input focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none p-4"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-6 space-y-4">
                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 text-lg rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
                >
                  Submit Your Review
                </Button>
                <Button
                  type="button"
                  onClick={() => setShowReviews(true)}
                  variant="outline"
                  size="lg"
                  className="w-full border-2 border-primary text-primary hover:bg-primary/10 font-bold py-4 px-6 text-lg rounded-lg transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <Eye size={20} />
                  View All Reviews
                </Button>
                <p className="text-sm text-muted-foreground text-center">
                  Your feedback helps us maintain our commitment to excellence in patient care
                </p>
              </div>
            </form>
          </Card>
        </div>
      </div>
      {showReviews && <ReviewsPage onClose={() => setShowReviews(false)} />}
    </>
  );
};

export default ReviewForm;
