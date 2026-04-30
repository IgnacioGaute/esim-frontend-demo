'use client';
import React, { Suspense } from 'react';
import LoginForm from '~/components/LoginAccountForm';

const Page: React.FC<any> = () => {
  return (
    <Suspense>
      <LoginForm />;
    </Suspense>
  );
};

export default Page;
