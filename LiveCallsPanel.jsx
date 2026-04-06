import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Phone, Bot, User, ArrowRightLeft, Mic, Volume2, Smile, Meh, Frown, MessageCircle, PhoneForwarded } from "lucide-react";
import { toast } from "sonner";

const WaveformBar = ({ active }) => (
  <div className="flex items-center gap-[2px] h-6">
    {Array.from({ length: 12 }).map((_, i) => (
      <div
        key={i}
        className={`w-[3px] rounded-full transition-all ${active ? "bg-primary" : "bg-muted-foreground/20"}`}
        style={{ height: active ? `${Math.random() * 60 + 40}%` : "20%", animationDelay: `${i * 0.05}s` }}
      />
    ))}
  </div>
);

const SentimentBadge = ({ sentiment }) => {
  const config = {
    positive: { icon: Smile, label: "Positive", className: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" },
    neutral: { icon: Meh, label: "Neutral", className: "bg-muted text-muted-foreground border-border" },
    negative: { icon: Frown, label: "Negative", className: "bg-red-500/10 text-red-500 border-red-500/20" },
  }[sentiment] || { icon: Meh, label: "Unknown", className: "bg-muted text-muted-foreground border-border" };
  const Icon = config.icon;
  return (
    <Badge variant="outline" className={`gap-1 text-[10px] ${config.className}`}>
      <Icon className="w-3 h-3" />{config.label}
    </Badge>
  );
};

export const LiveCallsPanel = ({ demoLiveCalls }) => {
  const [elapsed, setElapsed] = useState({});
  const [waveKey, setWaveKey] = useState(0);

  useEffect(() => {
    const init = {};
    (demoLiveCalls || []).forEach((c) => { init[c.id] = c.started_seconds_ago; });
    setElapsed(init);
    const interval = setInterval(() => {
      setElapsed((prev) => {
        const next = { ...prev };
        Object.keys(next).forEach((k) => { next[k] += 1; });
        return next;
      });
      setWaveKey((k) => k + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [demoLiveCalls]);

  const formatTime = (s) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-emerald-500" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Live Calls</h3>
            <p className="text-xs text-muted-foreground">{(demoLiveCalls || []).length} active conversations right now</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {(demoLiveCalls || []).map((call) => (
          <Card key={call.id} className="bg-card/50 border-border relative overflow-hidden group hover:border-primary/30 transition-all">
            <div className={`absolute top-0 left-0 right-0 h-0.5 ${
              call.sentiment === "positive" ? "bg-emerald-500" : call.sentiment === "negative" ? "bg-red-500" : "bg-primary"
            }`} />
            <CardContent className="p-5 space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-xs font-bold text-primary border border-primary/20">
                    {call.guest_name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-foreground">{call.guest_name}</p>
                    <p className="text-xs text-muted-foreground">{call.guest_phone}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-mono font-bold text-primary tabular-nums">{formatTime(elapsed[call.id] || 0)}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="text-[10px] text-muted-foreground bg-muted/30 border-border">{call.classification}</Badge>
                  {call.room_number && <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/20">R{call.room_number}</Badge>}
                  {call.transfers > 0 && (
                    <Badge variant="outline" className="text-[10px] bg-amber-500/10 text-amber-500 border-amber-500/20 gap-1">
                      <PhoneForwarded className="w-2.5 h-2.5" />{call.transfers}x
                    </Badge>
                  )}
                </div>
                <SentimentBadge sentiment={call.sentiment} />
              </div>

              <div className="flex items-center gap-3 p-2.5 rounded-lg bg-muted/20 border border-border">
                <Volume2 className="w-4 h-4 text-primary shrink-0" />
                <WaveformBar key={waveKey} active={true} />
              </div>

              <p className="text-xs text-muted-foreground italic line-clamp-1">"{call.lastTranscript}"</p>

              <div className="flex items-center justify-between pt-1 border-t border-border/50">
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  {call.handler === "ai" ? <Bot className="w-3.5 h-3.5 text-primary" /> : <User className="w-3.5 h-3.5 text-amber-500" />}
                  {call.handler === "ai" ? "AI Voice Agent" : call.agent_name}
                </span>
                <div className="flex gap-1">
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-7 w-7 hover:bg-primary/10" onClick={() => toast.success("Transfer initiated")}><ArrowRightLeft className="w-3.5 h-3.5" /></Button>
                      </TooltipTrigger>
                      <TooltipContent>Transfer</TooltipContent>
                    </Tooltip>
                    {call.canConvertWhatsApp && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button size="icon" variant="ghost" className="h-7 w-7 hover:bg-emerald-500/10 text-emerald-500" onClick={() => toast.success("Conversation moved to WhatsApp")}><MessageCircle className="w-3.5 h-3.5" /></Button>
                        </TooltipTrigger>
                        <TooltipContent>Move to WhatsApp</TooltipContent>
                      </Tooltip>
                    )}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-7 w-7 hover:bg-primary/10"><Mic className="w-3.5 h-3.5" /></Button>
                      </TooltipTrigger>
                      <TooltipContent>Listen In</TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button size="icon" variant="ghost" className="h-7 w-7 hover:bg-destructive/10 hover:text-destructive"><Phone className="w-3.5 h-3.5" /></Button>
                      </TooltipTrigger>
                      <TooltipContent>End Call</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
