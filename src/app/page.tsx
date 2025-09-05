import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-12rem)]">
      <div style={{ perspective: '1000px' }}>
        <Card className="w-full max-w-2xl shadow-xl transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 transform-gpu hover:rotate-x-1">
          <CardHeader>
            <CardTitle className="font-headline text-4xl tracking-tight lg:text-5xl">
              Welcome to Spectacle Shell
            </CardTitle>
            <CardDescription className="text-lg">
              The foundation for your next generation of XR applications.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-6">
              This shell provides the core modules you need to get started,
              including authentication, settings, payments, and more. Explore the
              features using the navigation above.
            </p>
            <Button asChild>
              <Link href="/settings">
                Get Started <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
