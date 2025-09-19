import { BreathingExercise } from '@/components/breathing-exercise';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Wind } from 'lucide-react';

export default function BreathingExercisesPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
            <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit">
              <Wind className="h-8 w-8 text-primary" />
            </div>
          <CardTitle className="font-headline text-2xl mt-4">Box Breathing Exercise</CardTitle>
          <CardDescription>
            A simple technique to calm your nervous system and reduce stress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BreathingExercise />
        </CardContent>
      </Card>
    </div>
  );
}
