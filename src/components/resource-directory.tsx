import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Globe, Phone, MessageCircle } from 'lucide-react';
import Link from 'next/link';

const resources = [
  {
    name: '988 Suicide & Crisis Lifeline',
    description: 'Free and confidential support for people in distress, prevention and crisis resources for you or your loved ones.',
    phone: '988',
    website: 'https://988lifeline.org/',
  },
  {
    name: 'Crisis Text Line',
    description: 'Connect with a volunteer Crisis Counselor for free, 24/7 support via text message.',
    text: 'Text HOME to 741741',
    website: 'https://www.crisistextline.org/',
  },
  {
    name: 'The Trevor Project',
    description: 'The leading national organization providing crisis intervention and suicide prevention services to LGBTQ young people.',
    phone: '1-866-488-7386',
    website: 'https://www.thetrevorproject.org/',
  },
  {
    name: 'National Alliance on Mental Illness (NAMI)',
    description: 'The nation’s largest grassroots mental health organization dedicated to building better lives for the millions of Americans affected by mental illness.',
    phone: '1-800-950-NAMI (6264)',
    website: 'https://www.nami.org/',
  },
    {
    name: 'Substance Abuse and Mental Health Services Administration (SAMHSA)',
    description: 'SAMHSA’s National Helpline is a free, confidential, 24/7, 365-day-a-year treatment referral and information service.',
    phone: '1-800-662-HELP (4357)',
    website: 'https://www.samhsa.gov/find-help/national-helpline',
  },
];

export function ResourceDirectory() {
  return (
    <div className="space-y-6">
      <Alert variant="default">
        <Globe className="h-4 w-4" />
        <AlertTitle>Local Resources</AlertTitle>
        <AlertDescription>
          For local resources, please search online for "mental health services near me" or contact your local health department. The resources below are national or international.
        </AlertDescription>
      </Alert>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {resources.map((resource) => (
          <Card key={resource.name} className="flex flex-col">
            <CardHeader>
              <CardTitle>{resource.name}</CardTitle>
              <CardDescription>{resource.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-2 text-sm">
              {resource.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-primary" />
                  <span className="font-medium">Phone:</span>
                  <Link href={`tel:${resource.phone}`} className="text-primary hover:underline">{resource.phone}</Link>
                </div>
              )}
              {resource.text && (
                <div className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-primary" />
                  <span className="font-medium">Text:</span>
                  <span>{resource.text}</span>
                </div>
              )}
              {resource.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <span className="font-medium">Website:</span>
                  <Link href={resource.website} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline truncate">
                    {resource.website.replace('https://www.', '').replace('http://www.', '').replace('/', '')}
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
