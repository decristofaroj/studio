'use client';

import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Rocket, Gem, Sparkles } from 'lucide-react';

export default function PremiumPage() {
  const { toast } = useToast();

  const handleOneTimePurchase = () => {
    toast({
      title: 'Processing Purchase',
      description: 'Attempting to unlock Spectacle Pro...',
    });
    // Placeholder for actual billing flow
    setTimeout(() => {
        toast({
            title: 'Purchase Successful!',
            description: 'You now have access to all Pro features.',
        });
    }, 1500);
  };

  const handleSubscription = () => {
    toast({
      title: 'Processing Subscription',
      description: 'Starting your Spectacle Pro subscription...',
    });
    // Placeholder for actual billing flow
    setTimeout(() => {
        toast({
            title: 'Subscription Active!',
            description: 'Welcome to Spectacle Pro. Your subscription is now active.',
        });
    }, 1500);
  };

  return (
    <div className="container mx-auto max-w-4xl">
      <div className="flex flex-col items-center text-center mb-8">
        <Sparkles className="h-12 w-12 text-accent mb-4" />
        <h1 className="font-headline text-4xl font-bold tracking-tight">
          Unlock Spectacle Pro
        </h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Elevate your XR experience with our premium features.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="flex flex-col">
          <CardHeader>
            <Gem className="h-8 w-8 text-primary mb-2" />
            <CardTitle className="font-headline text-2xl">
              Pro - One-Time
            </CardTitle>
            <CardDescription>
              A single payment to unlock all pro features forever.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center">✓ Advanced spatial mapping</li>
              <li className="flex items-center">✓ Custom UI themes</li>
              <li className="flex items-center">✓ Priority support</li>
            </ul>
          </CardContent>
          <div className="p-6 pt-0">
            <Button className="w-full" onClick={handleOneTimePurchase}>
              Unlock Pro for $19.99
            </Button>
          </div>
        </Card>
        <Card className="flex flex-col border-accent ring-2 ring-accent">
          <CardHeader>
            <Rocket className="h-8 w-8 text-accent mb-2" />
            <CardTitle className="font-headline text-2xl">
              Pro - Subscription
            </CardTitle>
            <CardDescription>
              Get all pro features and continuous updates.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-center">✓ All one-time purchase features</li>
                <li className="flex items-center font-semibold text-foreground">✓ Exclusive access to new beta features</li>
                <li className="flex items-center font-semibold text-foreground">✓ Cloud storage for your projects</li>
            </ul>
          </CardContent>
          <div className="p-6 pt-0">
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleSubscription}>
              Subscribe for $2.99/mo
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
