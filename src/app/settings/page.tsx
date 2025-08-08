'use client';

import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SettingsPage() {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8">Settings</h1>

      <div className="grid grid-cols-1 gap-6 w-full max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle>Onboarding</CardTitle>
            <CardDescription>Revisit the onboarding process or see your progress.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/onboarding" passHref>
              <Button className="w-full">Go to Onboarding</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Help & Support</CardTitle>
            <CardDescription>Find answers to your questions or contact support.</CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/help" passHref>
              <Button className="w-full">Get Help</Button>
            </Link>
          </CardContent>
        </Card>

        {/* Add more settings sections as needed */}

      </div>
    </div>
  );
}
