'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { generateSafetyPlanAction } from '@/lib/actions';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { CheckCircle, Info, Loader2, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './ui/card';

const initialState = {
  message: '',
  plan: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        'Generate Safety Plan'
      )}
    </Button>
  );
}

export function SafetyPlanForm() {
  const [state, formAction] = useFormState(generateSafetyPlanAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  const handleCopy = () => {
    if (state.plan) {
      navigator.clipboard.writeText(state.plan);
      toast({
        title: 'Copied!',
        description: 'Your safety plan has been copied to the clipboard.',
      });
    }
  };

  if (state.message === 'success' && state.plan) {
    return (
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green-500" />
            <CardTitle>Your Personalized Safety Plan</CardTitle>
          </div>
          <CardDescription>Keep this plan accessible. You can copy it or take a screenshot.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="prose prose-sm max-w-none rounded-md border bg-accent/50 p-4 whitespace-pre-wrap">
            {state.plan}
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button variant="outline" onClick={() => window.location.reload()} className="w-full">
            Create a New Plan
          </Button>
          <Button onClick={handleCopy} className="w-full">
            <Copy className="mr-2 h-4 w-4" /> Copy Plan
          </Button>
        </CardFooter>
      </Card>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="copingStrategies">My Coping Strategies</Label>
        <Textarea
          id="copingStrategies"
          name="copingStrategies"
          placeholder="e.g., Listen to calming music, go for a walk, practice deep breathing..."
          rows={4}
        />
        <p className="text-sm text-muted-foreground">What can you do to distract yourself or find comfort?</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="trustedIndividuals">Trusted Individuals</Label>
        <Textarea
          id="trustedIndividuals"
          name="trustedIndividuals"
          placeholder="e.g., Mom - 555-1234, Best Friend - 555-5678..."
          rows={4}
        />
        <p className="text-sm text-muted-foreground">List people you can contact for support.</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="localResources">Professional & Local Resources</Label>
        <Textarea
          id="localResources"
          name="localResources"
          placeholder="e.g., My Therapist (Dr. Smith) - 555-8765, Local Crisis Center - 555-4321..."
          rows={4}
        />
        <p className="text-sm text-muted-foreground">Include therapists, clinics, or support groups.</p>
      </div>
      
      <Alert>
        <Info className="h-4 w-4" />
        <AlertTitle>Your Privacy Matters</AlertTitle>
        <AlertDescription>
          This information is used only to generate your plan and is not stored.
        </AlertDescription>
      </Alert>

      <SubmitButton />
    </form>
  );
}
