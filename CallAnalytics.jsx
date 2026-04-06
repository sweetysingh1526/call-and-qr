import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Phone, Clock, Bot, PhoneMissed, TrendingUp, ArrowUpRight,
  PhoneForwarded, MessageCircle, Smile, Frown, Meh, ExternalLink
} from "lucide-react";

const kpis = [
  { title: "Total Calls", value: "34", change: "+8%", icon: Phone, accent: "text-primary" },
  { title: "Avg Duration", value: "3:24", change: "-12%", icon: Clock, accent: "text-purple-500" },
  { title: "AI Resolution", value: "82%", change: "+5%", icon: Bot, accent: "text-primary" },
  { title: "Missed Calls", value: "4", change: "-25%", icon: PhoneMissed, accent: "text-red-500" },
  { title: "Transferred", value: "3", change: "-10%", icon: PhoneForwarded, accent: "text-amber-500" },
  { title: "→ WhatsApp", value: "5", change: "+40%", icon: MessageCircle, accent: "text-emerald-500" },
  { title: "Leads Created", value: "3", change: "+15%", icon: ExternalLink, accent: "text-purple-500" },
  { title: "Call→Booking", value: "18%", change: "+3%", icon: TrendingUp, accent: "text-emerald-500" },
];

const hourlyData = [
  { hour: "6AM", calls: 2 }, { hour: "7AM", calls: 5 }, { hour: "8AM", calls: 8 },
  { hour: "9AM", calls: 12 }, { hour: "10AM", calls: 10 }, { hour: "11AM", calls: 7 },
  { hour: "12PM", calls: 6 }, { hour: "1PM", calls: 9 }, { hour: "2PM", calls: 11 },
  { hour: "3PM", calls: 8 }, { hour: "4PM", calls: 6 }, { hour: "5PM", calls: 4 },
  { hour: "6PM", calls: 7 }, { hour: "7PM", calls: 5 }, { hour: "8PM", calls: 3 },
];

const classificationBreakdown = [
  { label: "Booking Inquiry", count: 12, pct: 35, color: "bg-primary" },
  { label: "Room Service", count: 8, pct: 24, color: "bg-blue-500" },
  { label: "General", count: 6, pct: 18, color: "bg-purple-500" },
  { label: "Complaint", count: 4, pct: 12, color: "bg-red-500" },
  { label: "Checkout", count: 3, pct: 9, color: "bg-amber-500" },
  { label: "Emergency", count: 1, pct: 3, color: "bg-destructive" },
];

const sentimentData = [
  { label: "Positive", pct: 62, icon: Smile, color: "text-emerald-500", bg: "bg-emerald-500" },
  { label: "Neutral", pct: 26, icon: Meh, color: "text-muted-foreground", bg: "bg-muted-foreground" },
  { label: "Negative", pct: 12, icon: Frown, color: "text-red-500", bg: "bg-red-500" },
];

const conversionFunnel = [
  { label: "Total Calls", value: 34, pct: 100 },
  { label: "AI Resolved", value: 28, pct: 82 },
  { label: "Transferred", value: 3, pct: 9 },
  { label: "→ WhatsApp", value: 5, pct: 15 },
  { label: "Lead Created", value: 3, pct: 9 },
  { label: "Booking Converted", value: 2, pct: 6 },
];

const handlerSplit = { ai: 28, human: 4, transferred: 2 };

export const CallAnalytics = () => {
  const maxCalls = Math.max(...hourlyData.map(h => h.calls));

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          const isPositive = kpi.change.startsWith("+");
          return (
            <Card key={i} className="bg-card/50 border-border hover:border-primary/20 transition-all">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-2 rounded-lg bg-muted/30">
                    <Icon className={`w-4 h-4 ${kpi.accent}`} />
                  </div>
                  <Badge variant="outline" className={`text-[10px] ${isPositive ? "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" : "text-red-500 bg-red-500/10 border-red-500/20"}`}>
                    <ArrowUpRight className={`w-3 h-3 mr-0.5 ${!isPositive ? "rotate-90" : ""}`} />{kpi.change}
                  </Badge>
                </div>
                <p className="text-2xl font-bold">{kpi.value}</p>
                <p className="text-[11px] text-muted-foreground mt-0.5">{kpi.title}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Distribution */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Calls by Hour</CardTitle>
            <CardDescription className="text-xs">Today's call volume distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-1 h-44 pt-4">
              {hourlyData.map((h, i) => {
                const pct = (h.calls / maxCalls) * 100;
                const isPeak = h.calls === maxCalls;
                return (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5 group">
                    <span className="text-[9px] text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity font-mono">{h.calls}</span>
                    <div className="w-full relative rounded-t-sm overflow-hidden" style={{ height: `${pct}%` }}>
                      <div className={`absolute inset-0 rounded-t-sm transition-all ${isPeak ? "bg-primary" : "bg-primary/40 group-hover:bg-primary/70"}`} />
                    </div>
                    <span className="text-[9px] text-muted-foreground">{h.hour.replace("AM", "a").replace("PM", "p")}</span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Conversion Funnel */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Call Conversion Funnel</CardTitle>
            <CardDescription className="text-xs">From call to booking journey</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {conversionFunnel.map((step, i) => (
              <div key={i} className="group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">{step.label}</span>
                  <span className="text-xs text-muted-foreground font-mono">{step.value} <span className="text-muted-foreground/50">({step.pct}%)</span></span>
                </div>
                <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                  <div className={`h-full rounded-full transition-all group-hover:opacity-80 ${
                    i === 0 ? "bg-primary" : i <= 2 ? "bg-primary/60" : "bg-emerald-500"
                  }`} style={{ width: `${step.pct}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Classification */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Call Classification</CardTitle>
            <CardDescription className="text-xs">Breakdown by call reason</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {classificationBreakdown.map((item, i) => (
              <div key={i} className="group">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm">{item.label}</span>
                  <span className="text-xs text-muted-foreground font-mono">{item.count} <span className="text-muted-foreground/50">({item.pct}%)</span></span>
                </div>
                <div className="w-full bg-muted/20 rounded-full h-2 overflow-hidden">
                  <div className={`h-full rounded-full ${item.color} transition-all group-hover:opacity-80`} style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Sentiment */}
        <Card className="bg-card/50 border-border">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Sentiment & Handling</CardTitle>
            <CardDescription className="text-xs">Guest sentiment and resolution split</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Sentiment bar */}
            <div>
              <div className="flex items-center gap-2 mb-2 h-3 rounded-full overflow-hidden">
                {sentimentData.map((s, i) => (
                  <div key={i} className={`h-full ${s.bg} first:rounded-l-full last:rounded-r-full`} style={{ width: `${s.pct}%` }} />
                ))}
              </div>
              <div className="grid grid-cols-3 gap-4">
                {sentimentData.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <div key={i} className="text-center p-2 rounded-lg bg-muted/10">
                      <Icon className={`w-4 h-4 mx-auto mb-0.5 ${s.color}`} />
                      <p className="text-sm font-bold">{s.pct}%</p>
                      <p className="text-[10px] text-muted-foreground">{s.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            {/* Resolution rates */}
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">AI Resolution Rate</span>
                  <span className="font-medium text-primary">82%</span>
                </div>
                <Progress value={82} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground">First-Call Resolution</span>
                  <span className="font-medium text-primary">74%</span>
                </div>
                <Progress value={74} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
