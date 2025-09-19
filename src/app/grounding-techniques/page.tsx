import { GroundingTechnique } from '@/components/grounding-technique';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LocateFixed } from 'lucide-react';

export default function GroundingTechniquesPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit">
            <LocateFixed className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl mt-4">5-4-3-2-1 Grounding Technique</CardTitle>
          <CardDescription>
            A simple method to ground yourself in the present moment using your five senses.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GroundingTechnique />
        </CardContent>
      </Card>
    </div>
  );
}
