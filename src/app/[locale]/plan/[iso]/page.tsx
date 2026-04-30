'use client';
import React from 'react';
import PlanDetail from '~/components/PlanDetail';

const PlanDetailPage: React.FC<any> = ({ params: { locale } }) => {
  return (
    <div>
      <PlanDetail />
    </div>
  );
};

export default PlanDetailPage;
