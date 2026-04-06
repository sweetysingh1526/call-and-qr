import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { MessageSquare, Zap, Bot, Users, Globe, Smartphone, Settings, Search, PlusCircle, MoreHorizontal } from "lucide-react";

export const AutomationChats = () => {
  const [rules, setRules] = useState([
    { id: 1, name: "Welcome Flow", trigger: "Guest starts chat", status: true, channel: "WhatsApp", type: "AI Replier" },
    { id: 2, name: "FAQ Handling", trigger: "Keywords match", status: true, channel: "Omnichannel", type: "AI Replier" },
    { id: 3, name: "Late Checkout Request", trigger: "Intent 'Late Checkout'", status: true, channel: "Web Widget", type: "Workflow" },
    { id: 4, name: "Complaint Escalation", trigger: "Sentiment Negative", status: false, channel: "Omnichannel", type: "Routing" },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Chat Automation</h2>
          <p className="text-muted-foreground text-sm mt-1">Configure automated replies, welcome flows, and intent-based routing.</p>
        </div>
        <Button className="gap-2 bg-primary text-primary-foreground shadow-sm">
          <PlusCircle className="w-4 h-4" /> Create Chat Rule
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { icon: Bot, label: "AI Resolution Rate", value: "88.4%", color: "text-primary" },
          { icon: MessageSquare, label: "Automated Replies", value: "1,240", color: "text-blue-500" },
          { icon: Zap, label: "Active Rules", value: "12", color: "text-amber-500" },
          { icon: Users, label: "Handoffs", value: "28", color: "text-emerald-500" },
        ].map((stat, i) => (
          <Card key={i} className="bg-card/50 border-border">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`p-3 rounded-xl bg-muted/40 ${stat.color}`}><stat.icon className="w-5 h-5" /></div>
              <div>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground font-medium uppercase">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <Card className="border-border bg-card/60">
            <CardHeader className="pb-3 border-b flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-base font-semibold">Active Automations</CardTitle>
                <CardDescription className="text-xs">Manage active chat workflows</CardDescription>
              </div>
              <div className="relative w-48">
                <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-muted-foreground" />
                <Input placeholder="Search rules..." className="pl-8 h-9 text-xs" />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {rules.map((rule) => (
                  <div key={rule.id} className="p-4 flex items-center justify-between hover:bg-muted/10">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-muted/40 border rounded">
                        {rule.channel === "WhatsApp" ? <Smartphone className="w-4 h-4 text-emerald-500" /> : <Globe className="w-4 h-4 text-blue-500" />}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{rule.name}</p>
                        <p className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5">
                          <Zap className="w-3 h-3 text-amber-500" /> {rule.trigger}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className="text-xs">{rule.type}</Badge>
                      <Switch defaultChecked={rule.status} onCheckedChange={(s) => setRules(rules.map(r => r.id === rule.id ? {...r, status: s} : r))} />
                      <Button variant="ghost" size="icon" className="h-8 w-8"><MoreHorizontal className="w-4 h-4" /></Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="border-border">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2"><Settings className="w-4 h-4" /> Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">AI Auto-Responses</p>
                  <p className="text-xs text-muted-foreground">Answer queries globally</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">Human Handoff</p>
                  <p className="text-xs text-muted-foreground">Fallback to staff</p>
                </div>
                <Switch defaultChecked={true} />
              </div>
            </CardContent>
          </Card>

          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-5 flex gap-4">
              <Bot className="w-8 h-8 text-primary shadow-sm rounded-lg p-1.5 bg-primary/10" />
              <div>
                <p className="font-semibold text-sm">AI Training</p>
                <p className="text-xs text-muted-foreground mt-1 mb-3">Upload your property manuals and FAQs.</p>
                <Button size="sm" variant="outline" className="border-primary/20 text-primary w-full shadow-sm text-xs h-8">
                  Manage Knowledge Base
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
