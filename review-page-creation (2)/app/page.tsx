import ReviewForm from '@/components/review-form';
import ShreeHeader from '@/components/shree-header';

export const metadata = {
  title: 'Patient Review - Shree Imaging & Diagnostics',
  description: 'Share your feedback and rate your experience at Shree Imaging & Diagnostics',
};

export default function Page() {
  return (
    <div>
      <ShreeHeader />
      <ReviewForm />
    </div>
  );
}
