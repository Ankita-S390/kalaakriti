import React from 'react';
import { SellerLayout } from '../../components/seller/SellerLayout';
import { GuidedProductUpload } from '../../components/seller/GuidedProductUpload';

export const SellerNewProductPage: React.FC = () => {
  return (
    <SellerLayout title="Guided Creation Upload">
      <div className="space-y-4">
        <p className="text-xs text-charcoal-muted">
          Our 8-step wizard will guide you through photographs, materials, techniques, storytelling, and transparent pricing.
        </p>
        <GuidedProductUpload />
      </div>
    </SellerLayout>
  );
};