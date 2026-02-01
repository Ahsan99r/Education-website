"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function SettingsPage() {
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Settings saved successfully");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Platform Settings</h1>
        <p className="text-muted-foreground">
          Manage your platform's global configuration and preferences.
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="payment">Payment</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        
        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>General Information</CardTitle>
              <CardDescription>
                Configure the basic details of your educational platform.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="platform-name">Platform Name</Label>
                  <Input id="platform-name" defaultValue="Acme EdTech" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="support-email">Support Email</Label>
                  <Input id="support-email" defaultValue="support@acme.com" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Meta Description</Label>
                    <Input id="description" defaultValue="The best place to learn coding online." />
                </div>
                <Button type="submit">Save Changes</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payment" className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>Payment Gateways</CardTitle>
                    <CardDescription>Manage Stripe and PayPal integrations.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                            <Label className="text-base">Stripe Integration</Label>
                            <p className="text-sm text-muted-foreground">Receive payments via credit card.</p>
                        </div>
                        <Button variant="outline">Configure</Button>
                    </div>
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="space-y-0.5">
                            <Label className="text-base">PayPal Integration</Label>
                            <p className="text-sm text-muted-foreground">Receive payments via PayPal.</p>
                        </div>
                        <Button variant="outline">Configure</Button>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
             <Card>
                <CardHeader>
                    <CardTitle>Email Notifications</CardTitle>
                    <CardDescription>Control what emails are sent to users.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between">
                        <Label className="flex flex-col space-y-1">
                            <span>Welcome Email</span>
                            <span className="font-normal text-xs text-muted-foreground">Sent when a new user registers.</span>
                        </Label>
                        <Button variant="secondary" size="sm">Enabled</Button>
                    </div>
                    <Separator />
                    <div className="flex items-center justify-between">
                        <Label className="flex flex-col space-y-1">
                            <span>Course Completion</span>
                            <span className="font-normal text-xs text-muted-foreground">Sent when a user completes a course.</span>
                        </Label>
                        <Button variant="secondary" size="sm">Enabled</Button>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
