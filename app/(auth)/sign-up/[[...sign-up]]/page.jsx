
import React from 'react';
import { SignUp } from '@clerk/nextjs';
import Image from 'next/image';

const Page = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left: Branding/Info */}
      <div className="hidden md:flex flex-col justify-center items-center w-1/2 bg-gradient-to-br from-primary to-secondary text-white p-12">
        <Image src="/logo.png" alt="AI InterviewTaker Logo" width={120} height={120} className="mb-6" />
        <h1 className="text-4xl font-bold mb-4 text-center">Welcome to AIed Interview</h1>
        <p className="text-lg text-center mb-8 max-w-md">Your AI-powered platform for mastering interviews, building resumes, and landing your dream job.</p>
        <ul className="space-y-2 text-base">
          <li>🚀 Practice real interview questions</li>
          <li>📄 Build professional resumes & cover letters</li>
          <li>💡 Get industry insights and feedback</li>
        </ul>
      </div>
      {/* Right: SignUp Form */}
      <div className="flex flex-1 flex-col justify-center items-center bg-background p-6">
        <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold mb-6 text-center">Create your account</h2>
          <SignUp
            appearance={{
              elements: {
                formButtonPrimary: "bg-primary text-white hover:bg-primary/90",
                card: "shadow-none p-0",
                headerTitle: "text-primary",
                headerSubtitle: "text-muted-foreground",
              },
              variables: {
                colorPrimary: '#6366f1',
                colorText: '#18181b',
                colorBackground: '#fff',
                colorInputBackground: '#f4f4f5',
                colorInputText: '#18181b',
                colorAlphaShade: '#6366f1',
              },
            }}
            signInUrl="/sign-in"
            afterSignUpUrl="/onboarding"
          />
        </div>
        <p className="mt-6 text-sm text-muted-foreground text-center">
          Already have an account?{' '}
          <a href="/sign-in" className="text-primary hover:underline">Sign in</a>
        </p>
      </div>
    </div>
  );
};

export default Page;