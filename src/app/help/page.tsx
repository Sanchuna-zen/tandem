'use client';

import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function HelpPage() {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8">Help & Support</h1>

      <div className="w-full max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
            <CardDescription>Find answers to common questions about our application.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger>How do I reset my password?</AccordionTrigger>
                <AccordionContent>
                  You can reset your password by navigating to the login page and clicking on the "Forgot Password" link. Follow the instructions sent to your registered email address.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>How can I update my profile information?</AccordionTrigger>
                <AccordionContent>
                  To update your profile, go to the "Settings" page and select the "Profile" tab. You can edit your details there and save the changes.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>Where can I find my usage analytics?</AccordionTrigger>
                <AccordionContent>
                  Your usage analytics are available on the "Dashboard" under the "Performance" section. You can customize the date range for the reports.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Support</CardTitle>
            <CardDescription>Still need help? Reach out to our support team.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">If you can't find the answer you're looking for, please don't hesitate to contact our support team:</p>
            <ul className="list-disc list-inside space-y-2">
              <li>Email: <a href="mailto:support@example.com" className="text-blue-600 hover:underline">support@example.com</a></li>
              <li>Phone: <a href="tel:+1234567890" className="text-blue-600 hover:underline">+1 (234) 567-890</a> (Mon-Fri, 9 AM - 5 PM EST)</li>
              <li>Live Chat: Available during business hours on our website.</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
