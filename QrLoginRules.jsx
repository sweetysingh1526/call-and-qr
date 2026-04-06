import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { QrCode, ShieldCheck, Key, Clock, Smartphone, Save } from "lucide-react";
import { toast } from "sonner";

export const QrLoginRules = () => {
  const [authMethod, setAuthMethod] = useState("room_name");

  const saveConfig = () => {
    toast.success("QR Login configuration saved successfully!");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">QR Login & Rules</h2>
          <p className="text-muted-foreground text-sm mt-1">Configure how guests authenticate when they scan physical QR codes.</p>
        </div>
        <Button onClick={saveConfig} className="gap-2 bg-primary text-primary-foreground shadow-sm">
          <Save className="w-4 h-4" /> Save Configuration
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-border bg-card/60">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-primary" /> Authentication Method</CardTitle>
              <CardDescription>Require details from guests before they can access the hotel concierge via QR.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { value: "none", label: "Open Access", desc: "No auth required.", icon: Globe },
                  { value: "room_name", label: "Room + Name", desc: "Match PMS data.", icon: Key },
                  { value: "otp", label: "Phone OTP", desc: "SMS verification.", icon: Smartphone }
                ].map((method) => {
                  const Icon = method.icon;
                  const isSelected = authMethod === method.value;
                  return (
                    <div
                      key={method.value}
                      onClick={() => setAuthMethod(method.value)}
                      className={`cursor-pointer p-4 rounded-xl border transition-all ${isSelected ? 'border-primary bg-primary/5 ring-1 ring-primary/20' : 'border-border bg-muted/20 hover:border-border/80'}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                        <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? 'border-primary' : 'border-muted-foreground'}`}>
                          {isSelected && <div className="w-2.5 h-2.5 bg-primary rounded-full" />}
                        </div>
                      </div>
                      <p className="font-semibold text-sm">{method.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{method.desc}</p>
                    </div>
                  )
                })}
              </div>

              {authMethod === "room_name" && (
                <div className="p-4 rounded-xl bg-orange-500/5 border border-orange-500/20">
                  <p className="text-sm font-medium text-orange-600 mb-1">PMS Integration Required</p>
                  <p className="text-xs text-muted-foreground">To validate Room and Last Name, ensure your Property Management System (PMS) integration is active and syncing.</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border-border bg-card/60">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><Clock className="w-5 h-5 text-blue-500" /> Session Rules</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label className="text-sm">Session Timeout</Label>
                  <Select defaultValue="24h">
                    <SelectTrigger className="w-full h-9 bg-background/50"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1h">1 Hour</SelectItem>
                      <SelectItem value="12h">12 Hours</SelectItem>
                      <SelectItem value="24h">24 Hours (Recommended)</SelectItem>
                      <SelectItem value="till_checkout">Until Checkout</SelectItem>
                    </SelectContent>
                  </Select>
                  <p className="text-[11px] text-muted-foreground">How long a guest stays logged in after scanning.</p>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm">Auto-logout on Checkout</Label>
                  <div className="flex items-center justify-between border border-border rounded-md p-2 h-9 bg-background/50">
                    <span className="text-sm text-foreground">Revoke access at checkout</span>
                    <Switch defaultChecked={true} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border bg-card/60">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2"><QrCode className="w-5 h-5 text-emerald-500" /> Preview Landing URL</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/30 rounded-xl border border-border flex flex-col items-center justify-center space-y-3">
                <div className="p-3 bg-white rounded-lg shadow-sm">
                  <QrCode className="w-24 h-24 text-black" />
                </div>
                <div className="w-full">
                  <Label className="text-xs mb-1">Redirect URL</Label>
                  <Input readOnly value="https://app.staychat.ai/qr/demo" className="text-xs h-8 bg-background/50" />
                </div>
              </div>
              <Button variant="outline" className="w-full h-8 text-xs">Copy QR Link</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Simple global mock for the missing icon:
const Globe = ({ className }) => <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
