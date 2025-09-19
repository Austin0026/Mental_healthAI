import { ResourceDirectory } from '@/components/resource-directory';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookText } from 'lucide-react';

export default function ResourcesPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mx-auto max-w-4xl">
        <CardHeader className="text-center">
          <div className="mx-auto bg-primary/20 p-3 rounded-full w-fit">
            <BookText className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl mt-4">Mental Health Resources</CardTitle>
          <CardDescription>
            A list of organizations providing support, information, and resources for mental health.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResourceDirectory />
        </CardContent>
      </Card>
    </div>
  );
}
