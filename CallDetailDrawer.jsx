import { useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Bot, User, PhoneIncoming, PhoneOutgoing, Clock, MessageSquare, AlertTriangle,
  Volume2, Copy, Smile, Meh, Frown, ExternalLink, ArrowRightLeft,
  MessageCircle, PhoneForwarded, Tag, Calendar
} from "lucide-react";
import type { CallRecord } from "@/types/calls";
import { CALL_STATUS_CONFIG, CALL_CLASSIFICATION_LABELS, CALL_OUTCOME_CONFIG } from "@/types/calls";
import { toast } from "sonner";

interface CallDetailDrawerProps {
  call: CallRecord | null;
  open: boolean;
  onClose: () => void;
}

export const CallDetailDrawer = ({ call, open, onClose }: CallDetailDrawerProps) => {
  const navigate = useNavigate();

  if (!call) return null;

  const statusConf = CALL_STATUS_CONFIG[call.status] || { label: call.status, className: "bg-muted" };
  const outcomeConf = call.outcome ? (CALL_OUTCOME_CONFIG[call.outcome] || { label: call.outcome, className: "bg-muted" }) : null;

  const formatDuration = (s: number) => {
    if (s === 0) return "—";
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}m ${sec}s`;
  };

  const sentimentConfig = {
    positive: { icon: Smile, label: "Positive", pct: 82, color: "text-emerald-500", barColor: "bg-emerald-500" },
    neutral: { icon: Meh, label: "Neutral", pct: 55, color: "text-muted-foreground", barColor: "bg-muted-foreground" },
    negative: { icon: Frown, label: "Negative", pct: 28, color: "text-red-500", barColor: "bg-red-500" },
  };
  const sentConf = call.sentiment ? sentimentConfig[call.sentiment] : null;

  const copyTranscript = () => {
    if (call.transcript) {
      const text = call.transcript.map(e => `[${e.timestamp}] ${e.speaker}: ${e.text}`).join("\n");
      navigator.clipboard.writeText(text);
      toast.success("Transcript copied to clipboard");
    }
  };

  const handleViewConversion = () => {
    if (call.conversion?.type === "whatsapp") {
      navigate("/chats");
    } else if (call.conversion?.type === "lead") {
      navigate("/inquiries-leads");
    }
    onClose();
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-lg overflow-y-auto p-0 border-border bg-background">
        {/* Header */}
        <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b border-border px-6 py-4">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2.5 text-base">
              {call.direction === "inbound" ? (
                <div className="p-1.5 rounded-lg bg-emerald-500/10"><PhoneIncoming className="w-4 h-4 text-emerald-500" /></div>
              ) : (
                <div className="p-1.5 rounded-lg bg-blue-500/10"><PhoneOutgoing className="w-4 h-4 text-blue-500" /></div>
              )}
              Call Details
              <Badge variant="outline" className={`ml-auto text-[10px] ${statusConf.className}`}>{statusConf.label}</Badge>
            </SheetTitle>
          </SheetHeader>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Guest Card */}
          <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/10 border border-border">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-sm font-bold text-primary border border-primary/20">
              {call.guest_name.split(" ").map(n => n[0]).join("").slice(0, 2)}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground">{call.guest_name}</h3>
              <p className="text-xs text-muted-foreground">{call.guest_phone}</p>
            </div>
            {call.room_number && (
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">Room {call.room_number}</Badge>
            )}
          </div>

          {/* Tags */}
          {call.tags && call.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <Tag className="w-3 h-3 text-muted-foreground" />
              {call.tags.map((tag, i) => (
                <Badge key={i} variant="outline" className="text-[10px] bg-muted/20 text-muted-foreground border-border">{tag}</Badge>
              ))}
            </div>
          )}

          {/* Meta Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            <Card className="p-3 bg-muted/5 border-border space-y-1 block">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Classification</p>
              <p className="text-sm font-medium text-foreground">{CALL_CLASSIFICATION_LABELS[call.classification] || call.classification}</p>
            </Card>
            <Card className="p-3 bg-muted/5 border-border space-y-1 block">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Duration</p>
              <p className="text-sm font-medium text-foreground flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-muted-foreground" />{formatDuration(call.duration_seconds)}</p>
            </Card>
            <Card className="p-3 bg-muted/5 border-border space-y-1 block">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Handler</p>
              <p className="text-sm font-medium text-foreground flex items-center gap-1.5">
                {call.handler === "ai" ? <Bot className="w-3.5 h-3.5 text-primary" /> : <User className="w-3.5 h-3.5 text-amber-500" />}
                {call.handler === "ai" ? "AI Agent" : call.handler === "transferred" ? `→ ${call.agent_name}` : call.agent_name}
              </p>
            </Card>
            <Card className="p-3 bg-muted/5 border-border space-y-1 block">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Outcome</p>
              {outcomeConf ? (
                <Badge variant="outline" className={`text-[10px] ${outcomeConf.className}`}>{outcomeConf.label}</Badge>
              ) : (
                <p className="text-sm text-muted-foreground">—</p>
              )}
            </Card>
          </div>

          {/* Transfer Info */}
          {call.transfer && (
            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/15">
              <div className="flex items-center gap-2 mb-2">
                <PhoneForwarded className="w-4 h-4 text-amber-500" />
                <h4 className="text-xs font-semibold text-amber-600 uppercase tracking-wider">Call Transferred</h4>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-[10px] text-muted-foreground">From</p>
                  <p className="font-medium text-foreground">{call.transfer.from}</p>
                </div>
                <div>
                  <p className="text-[10px] text-muted-foreground">To</p>
                  <p className="font-medium text-foreground">{call.transfer.to}</p>
                </div>
              </div>
              <div className="mt-2 pt-2 border-t border-amber-500/10">
                <p className="text-[10px] text-muted-foreground">Reason</p>
                <p className="text-xs text-muted-foreground">{call.transfer.reason}</p>
              </div>
              <p className="text-[10px] text-muted-foreground/60 mt-1.5 font-mono">at {call.transfer.timestamp}</p>
            </div>
          )}

          {/* Conversion / WhatsApp */}
          {call.conversion && (
            <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/15">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {call.conversion.type === "whatsapp" ? (
                    <MessageCircle className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <ExternalLink className="w-4 h-4 text-purple-500" />
                  )}
                  <h4 className="text-xs font-semibold text-emerald-600 uppercase tracking-wider">
                    {call.conversion.type === "whatsapp" ? "Converted to WhatsApp" : "Lead Created"}
                  </h4>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs gap-1 border-emerald-500/20 text-emerald-600 hover:bg-emerald-500/10"
                  onClick={handleViewConversion}
                >
                  {call.conversion.type === "whatsapp" ? <MessageCircle className="w-3 h-3" /> : <ExternalLink className="w-3 h-3" />}
                  {call.conversion.type === "whatsapp" ? "Open Chat" : "View Lead"}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground">{call.conversion.label}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1 font-mono">
                {new Date(call.conversion.converted_at).toLocaleString("en-IN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          )}

          {/* Callback Scheduled */}
          {call.callback_at && (
            <div className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-500/5 border border-blue-500/15">
              <Calendar className="w-4 h-4 text-blue-500" />
              <div>
                <p className="text-xs font-semibold text-blue-600">Callback Scheduled</p>
                <p className="text-xs text-muted-foreground">
                  {new Date(call.callback_at).toLocaleString("en-IN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </div>
          )}

          {/* Sentiment Meter */}
          {sentConf && (
            <div className="p-4 rounded-xl bg-muted/10 border border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Sentiment</p>
                <div className="flex items-center gap-1.5">
                  <sentConf.icon className={`w-4 h-4 ${sentConf.color}`} />
                  <span className={`text-sm font-medium ${sentConf.color}`}>{sentConf.label}</span>
                </div>
              </div>
              <div className="w-full h-2 rounded-full bg-muted/30 overflow-hidden">
                <div className={`h-full rounded-full ${sentConf.barColor} transition-all`} style={{ width: `${sentConf.pct}%` }} />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[9px] text-muted-foreground">Negative</span>
                <span className="text-[9px] text-muted-foreground">Positive</span>
              </div>
            </div>
          )}

          {/* AI Summary */}
          {call.ai_summary && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Bot className="w-4 h-4 text-primary" />
                <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">AI Summary</h4>
              </div>
              <p className="text-sm text-foreground leading-relaxed p-3 rounded-lg bg-primary/5 border border-primary/10">{call.ai_summary}</p>
            </div>
          )}

          {/* Follow-up Task */}
          {call.follow_up_task && (
            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/15">
              <div className="p-1.5 rounded-lg bg-amber-500/10 mt-0.5 shrink-0">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-amber-600">Follow-up Required</p>
                <p className="text-sm text-foreground mt-0.5">{call.follow_up_task}</p>
              </div>
              <Button variant="ghost" size="sm" className="shrink-0 text-xs h-7 text-amber-600 hover:bg-amber-500/10">
                <ExternalLink className="w-3 h-3 mr-1" />Create Task
              </Button>
            </div>
          )}

          {/* Recording Placeholder */}
          <div className="p-4 rounded-xl bg-muted/5 border border-dashed border-border">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-muted/20">
                <Volume2 className="w-5 h-5 text-muted-foreground/50" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">Call Recording</p>
                <p className="text-xs text-muted-foreground/60">Available after telephony provider is connected</p>
              </div>
            </div>
            <div className="flex items-center gap-[2px] h-8 mt-3 opacity-20">
              {Array.from({ length: 60 }).map((_, i) => (
                <div key={i} className="flex-1 bg-muted-foreground rounded-full" style={{ height: `${Math.sin(i * 0.5) * 30 + 40}%` }} />
              ))}
            </div>
          </div>

          {/* Transcript */}
          {call.transcript && call.transcript.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-muted-foreground" />
                  <h4 className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Transcript</h4>
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-xs gap-1" onClick={copyTranscript}>
                  <Copy className="w-3 h-3" />Copy
                </Button>
              </div>
              <div className="space-y-2.5 relative">
                <div className="absolute left-[15px] top-4 bottom-4 w-px bg-border" />
                {call.transcript.map((entry, i) => (
                  <div key={i} className="flex gap-3 relative">
                    <div className={`w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 z-10 ${
                      entry.speaker === "guest" ? "bg-muted/30 border border-border" :
                      entry.speaker === "ai" ? "bg-primary/10 border border-primary/20" :
                      "bg-amber-500/10 border border-amber-500/20"
                    }`}>
                      {entry.speaker === "ai" ? <Bot className="w-3.5 h-3.5 text-primary" /> :
                       entry.speaker === "agent" ? <User className="w-3.5 h-3.5 text-amber-500" /> :
                       <User className="w-3.5 h-3.5 text-muted-foreground" />}
                    </div>
                    <div className="flex-1 pb-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-medium capitalize text-foreground">{entry.speaker}</span>
                        <span className="text-[10px] text-muted-foreground font-mono">{entry.timestamp}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{entry.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};
