
import React from 'react';
import { SignIn } from '@clerk/nextjs';

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg flex flex-col items-center">
        <h1 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Welcome Back!</h1>
        <p className="mb-6 text-gray-600 dark:text-gray-300 text-center">Sign in to your account to continue your mock interview journey.</p>
        <SignIn signUpUrl="/sign-up"/>
      </div>
    </div>
  );
};

export default Page;