'use client';

import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export default function ProfilePage() {
  const router = useRouter();
  
  const handleLogout = () => {
    // In a real app, you'd handle Firebase sign out here.
    router.push('/login');
  };

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-12rem)]">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Avatar className="w-24 h-24 mb-4">
            <AvatarImage src="https://picsum.photos/200" alt="User" data-ai-hint="person" />
            <AvatarFallback>U</AvatarFallback>
          </Avatar>
          <CardTitle className="font-headline text-2xl">User Profile</CardTitle>
          <CardDescription>
            user@example.com
          </CardDescription>
        </CardHeader>
        <CardContent>
            <p className="text-center text-sm text-muted-foreground">
                This is your profile page. More details and options will be available in a future update.
            </p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full" onClick={handleLogout}>
            Log Out
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
