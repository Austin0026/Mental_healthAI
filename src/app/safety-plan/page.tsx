import { SafetyPlanForm } from '@/components/safety-plan-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';

export default function SafetyPlanPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit">
            <ShieldCheck className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl mt-4">Create Your Safety Plan</CardTitle>
          <CardDescription>
            A safety plan is a personalized guide to help you through moments of crisis. Fill out the fields below to create yours.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SafetyPlanForm />
        </CardContent>
      </Card>
    </div>
  );
}
