import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Compass, BrainCircuit, Scan } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface App {
  icon: LucideIcon;
  title: string;
  description: string;
}

const moreApps: App[] = [
  {
    icon: Compass,
    title: 'Aura Navigator',
    description: 'Discover the world around you with intuitive spatial navigation and points of interest.',
  },
  {
    icon: BrainCircuit,
    title: 'MindWeaver',
    description: 'Collaborate in real-time with 3D models and whiteboards in a shared augmented space.',
  },
  {
    icon: Scan,
    title: 'SpectraLens',
    description: 'Analyze and identify objects in your environment with advanced computer vision.',
  },
];

export default function MoreAppsPage() {
  return (
    <div className="container mx-auto max-w-3xl">
      <div className="flex flex-col items-center text-center mb-8">
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Discover More Apps
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Expand your XR toolkit with our suite of applications.
        </p>
      </div>
      <div className="space-y-6">
        {moreApps.map((app) => {
          const Icon = app.icon;
          return (
            <Card key={app.title} className="hover:shadow-md transition-shadow">
              <div className="flex items-center p-6">
                <div className="mr-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="flex-grow">
                  <CardTitle className="font-headline text-xl mb-1">{app.title}</CardTitle>
                  <CardDescription>{app.description}</CardDescription>
                </div>
                <div className="ml-6">
                  <Button variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Install
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
