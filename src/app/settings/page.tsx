'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { Bell, Volume2, Save } from 'lucide-react';

export default function SettingsPage() {
  const { toast } = useToast();
  const [notifications, setNotifications] = useState(true);
  const [volume, setVolume] = useState([50]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const savedNotifications = localStorage.getItem('settings-notifications');
      const savedVolume = localStorage.getItem('settings-volume');
      if (savedNotifications !== null) setNotifications(JSON.parse(savedNotifications));
      if (savedVolume !== null) setVolume([parseInt(savedVolume, 10)]);
    } catch (error) {
        console.error("Failed to load settings from localStorage", error);
    }
  }, []);

  const handleSave = () => {
    try {
        localStorage.setItem('settings-notifications', JSON.stringify(notifications));
        localStorage.setItem('settings-volume', volume[0].toString());
        toast({
            title: 'Settings Saved',
            description: 'Your preferences have been updated.',
        });
    } catch (error) {
        console.error("Failed to save settings to localStorage", error);
        toast({
            variant: "destructive",
            title: 'Save Failed',
            description: 'Could not save your settings.',
        });
    }
  };

  if (!isMounted) {
      return null; // or a loading skeleton
  }

  return (
    <div className="container mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Settings</CardTitle>
          <CardDescription>
            Manage your application preferences and settings.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="flex items-center justify-between space-x-4 rounded-md border p-4">
            <div className="flex items-center space-x-3">
              <Bell className="h-5 w-5 text-primary" />
              <Label htmlFor="notifications" className="text-base">
                Enable Notifications
              </Label>
            </div>
            <Switch
              id="notifications"
              checked={notifications}
              onCheckedChange={setNotifications}
              aria-label="Enable notifications"
            />
          </div>

          <div className="space-y-4 rounded-md border p-4">
            <div className="flex items-center space-x-3">
              <Volume2 className="h-5 w-5 text-primary" />
              <Label htmlFor="volume" className="text-base">
                Master Volume
              </Label>
            </div>
            <div className="flex items-center space-x-4">
              <Slider
                id="volume"
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                aria-label="Master volume"
              />
              <span className="w-12 text-center text-sm text-muted-foreground">{volume[0]}%</span>
            </div>
          </div>
          <Button onClick={handleSave}>
            <Save className="mr-2 h-4 w-4" />
            Save Settings
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
