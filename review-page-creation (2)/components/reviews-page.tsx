'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Lock, Unlock, ArrowLeft, Star } from 'lucide-react';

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

interface ReviewsPageProps {
  onClose: () => void;
}

const ReviewsPage: React.FC<ReviewsPageProps> = ({ onClose }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [reviews, setReviews] = useState<ReviewData[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      const storedReviews = localStorage.getItem('shree-reviews');
      if (storedReviews) {
        setReviews(JSON.parse(storedReviews));
      }
    }
  }, [isAuthenticated]);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'shree2580') {
      setIsAuthenticated(true);
      setError('');
      setPassword('');
    } else {
      setError('Invalid code. Please try again.');
      setPassword('');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4">
        <Card className="w-full max-w-md p-6 sm:p-8 border-0 shadow-2xl">
          <button
            onClick={onClose}
            className="mb-4 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          <div className="flex justify-center mb-6">
            <Lock size={40} className="text-primary" />
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-center text-foreground mb-2">
            Access Reviews
          </h2>
          <p className="text-center text-muted-foreground mb-6 text-sm sm:text-base">
            Enter the security code to view all reviews
          </p>
          <form onSubmit={handlePasswordSubmit} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="password" className="font-semibold text-sm">
                Security Code
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter code"
                className="h-11 text-sm sm:text-base border-2 border-input focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            {error && <p className="text-red-500 text-xs sm:text-sm font-medium">{error}</p>}
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-11 text-sm sm:text-base"
            >
              Unlock Reviews
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3 sm:p-4 overflow-y-auto">
      <Card className="w-full max-w-4xl border-0 shadow-2xl my-4 sm:my-8">
        <div className="bg-gradient-to-r from-cyan-500 to-red-500 px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between rounded-t-lg gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Unlock size={24} className="text-white flex-shrink-0" />
            <h2 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white truncate">
              All Reviews
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white/20 p-1.5 rounded-full transition-colors flex-shrink-0"
          >
            ✕
          </button>
        </div>

        <div className="p-4 sm:p-6 lg:p-8">
          {reviews.length === 0 ? (
            <div className="text-center py-8 sm:py-12">
              <p className="text-base sm:text-lg text-muted-foreground">No reviews yet</p>
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              {reviews.map((review, index) => (
                <Card key={index} className="p-4 sm:p-6 border border-input hover:shadow-lg transition-shadow">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-4 pb-4 border-b border-input">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm text-muted-foreground">Patient Name</p>
                      <p className="text-sm sm:text-lg font-bold text-foreground truncate">{review.name}</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm text-muted-foreground">Phone Number</p>
                      <p className="text-sm sm:text-lg font-bold text-foreground truncate">{review.phone}</p>
                    </div>
                    <div className="col-span-1 min-w-0">
                      <p className="text-xs sm:text-sm text-muted-foreground">Service Availed</p>
                      <p className="text-sm sm:text-lg font-semibold text-primary truncate">{review.service}</p>
                    </div>
                  </div>

                  <div className="space-y-3 sm:space-y-4">
                    <div>
                      <p className="text-xs sm:text-sm font-semibold text-foreground mb-2 sm:mb-3">Ratings</p>
                      <div className="grid grid-cols-1 gap-2 sm:gap-3">
                        <RatingRow label="Cleanliness" value={review.cleanliness} />
                        <RatingRow label="Staff Behaviour" value={review.staffBehaviour} />
                        <RatingRow label="Doctor Behaviour" value={review.doctorBehaviour} />
                        <RatingRow label="Parking Facility" value={review.parkingFacility} />
                        <RatingRow label="Equipment Quality" value={review.equipmentQuality} />
                      </div>
                    </div>

                    {review.overallExperience && (
                      <div>
                        <p className="text-xs sm:text-sm font-semibold text-foreground mb-2">Feedback</p>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {review.overallExperience}
                        </p>
                      </div>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

const RatingRow = ({ label, value }: { label: string; value: number }) => (
  <div className="flex items-center justify-between gap-2">
    <span className="text-xs sm:text-sm text-muted-foreground flex-shrink-0">{label}</span>
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={`sm:w-4 sm:h-4 flex-shrink-0 ${
            i < value ? 'fill-primary text-primary' : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  </div>
);

export default ReviewsPage;
