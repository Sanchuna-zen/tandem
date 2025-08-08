'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import ContextualTooltip from '@/components/common/ContextualTooltip';

export default function AdvancedFeaturesPage() {
  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-8 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8">Advanced Features</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-4xl">
        <Card className="flex flex-col items-center text-center p-4">
          <CardHeader>
            <ContextualTooltip
              tooltipId="feature_1_tip"
              content="This feature helps you automate repetitive tasks. Click to learn more!"
              triggerOn="manual"
              initialOpen={true}
              showDismissButton={true}
            >
              <CardTitle className="mb-2">Automated Workflows</CardTitle>
            </ContextualTooltip>
            <CardDescription>Streamline your daily operations.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Configure Workflow</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col items-center text-center p-4">
          <CardHeader>
            <ContextualTooltip
              tooltipId="feature_2_tip"
              content="Get deep insights into your data with our advanced analytics. Try filtering by date!"
              triggerOn="hover"
            >
              <CardTitle className="mb-2">Advanced Analytics</CardTitle>
            </ContextualTooltip>
            <CardDescription>Uncover hidden patterns in your data.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>View Analytics</Button>
          </CardContent>
        </Card>

        <Card className="flex flex-col items-center text-center p-4">
          <CardHeader>
            <ContextualTooltip
              tooltipId="feature_3_tip"
              content="Collaborate seamlessly with your team in real-time. Invite a new member now!"
              triggerOn="click"
            >
              <CardTitle className="mb-2">Team Collaboration</CardTitle>
            </ContextualTooltip>
            <CardDescription>Work together, effortlessly.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button>Manage Team</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
