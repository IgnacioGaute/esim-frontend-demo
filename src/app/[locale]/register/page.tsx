'use client';
import React from 'react';
import RegisterAccount from '~/components/RegisterAccountForm';

const Page: React.FC<any> = ({ params: { locale } }) => {
  return <RegisterAccount />;
};

export default Page;
