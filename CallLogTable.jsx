import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  Phone, PhoneIncoming, PhoneOutgoing, Bot, User, Search, ChevronRight,
  ArrowRightLeft, MessageCircle, ExternalLink,
  PhoneForwarded, Clock
} from "lucide-react";
import type { CallRecord } from "@/types/calls";
import { CALL_STATUS_CONFIG, CALL_CLASSIFICATION_LABELS, CALL_OUTCOME_CONFIG } from "@/types/calls";

export const CallLogTable = ({ onCallSelect, demoCallLog }) => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState("all");
  const [classFilter, setClassFilter] = useState("all");
  const [outcomeFilter, setOutcomeFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = (demoCallLog || []).filter((c) => {
    if (statusFilter !== "all" && c.status !== statusFilter) return false;
    if (classFilter !== "all" && c.classification !== classFilter) return false;
    if (outcomeFilter !== "all" && c.outcome !== outcomeFilter) return false;
    if (searchQuery && !c.guest_name.toLowerCase().includes(searchQuery.toLowerCase()) && !c.guest_phone.includes(searchQuery)) return false;
    return true;
  });

  const formatDuration = (s) => {
    if (s === 0) return "—";
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  const formatTime = (iso) => {
    const d = new Date(iso);
    const now = new Date();
    const diffH = Math.floor((now.getTime() - d.getTime()) / 3600000);
    if (diffH < 1) return "Just now";
    if (diffH < 24) return `${diffH}h ago`;
    return d.toLocaleString("en-IN", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  };

  const handleConversionClick = (e, call) => {
    e.stopPropagation();
    if (call.conversion?.type === "whatsapp") {
      navigate("/chats");
    } else if (call.conversion?.type === "lead") {
      navigate("/inquiries-leads");
    }
  };

  const totalCalls = (demoCallLog || []).length;
  const transferred = (demoCallLog || []).filter((c) => c.transfer).length;
  const whatsappConverted = (demoCallLog || []).filter((c) => c.conversion?.type === "whatsapp").length;
  const leadsCreated = (demoCallLog || []).filter((c) => c.conversion?.type === "lead").length;
  const callbacksPending = (demoCallLog || []).filter((c) => c.outcome === "callback_scheduled").length;

  return (
    <div className="space-y-4">
      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
        {[
          { label: "Total Calls", value: totalCalls, icon: Phone, color: "text-primary" },
          { label: "Transferred", value: transferred, icon: PhoneForwarded, color: "text-amber-500" },
          { label: "→ WhatsApp", value: whatsappConverted, icon: MessageCircle, color: "text-emerald-500" },
          { label: "Leads Created", value: leadsCreated, icon: ExternalLink, color: "text-purple-500" },
          { label: "Callbacks Due", value: callbacksPending, icon: Clock, color: "text-blue-500" },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/10 border border-border">
              <Icon className={`w-3.5 h-3.5 ${stat.color}`} />
              <span className="text-sm font-bold">{stat.value}</span>
              <span className="text-[10px] text-muted-foreground">{stat.label}</span>
            </div>
          );
        })}
      </div>

      <Card className="bg-card/50 border-border overflow-hidden">
        <CardHeader className="pb-3 border-b border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <CardTitle className="text-lg">Call Log</CardTitle>
              <p className="text-xs text-muted-foreground mt-0.5">{filtered.length} calls · Last 3 days</p>
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search guest..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-8 w-44 h-9" />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-28 h-9"><SelectValue placeholder="Status" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="missed">Missed</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                  <SelectItem value="voicemail">Voicemail</SelectItem>
                </SelectContent>
              </Select>
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger className="w-36 h-9"><SelectValue placeholder="Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="booking_inquiry">Booking Inquiry</SelectItem>
                  <SelectItem value="complaint">Complaint</SelectItem>
                  <SelectItem value="room_service">Room Service</SelectItem>
                  <SelectItem value="checkout">Checkout</SelectItem>
                  <SelectItem value="general">General</SelectItem>
                  <SelectItem value="emergency">Emergency</SelectItem>
                </SelectContent>
              </Select>
              <Select value={outcomeFilter} onValueChange={setOutcomeFilter}>
                <SelectTrigger className="w-36 h-9"><SelectValue placeholder="Outcome" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Outcomes</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="escalated">Escalated</SelectItem>
                  <SelectItem value="whatsapp_converted">→ WhatsApp</SelectItem>
                  <SelectItem value="lead_created">Lead Created</SelectItem>
                  <SelectItem value="callback_scheduled">Callback</SelectItem>
                  <SelectItem value="no_action">No Action</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/10 text-muted-foreground">
                  <th className="text-left px-4 py-2.5 font-medium text-xs uppercase tracking-wider">Guest</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Dir</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Duration</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Status</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Reason</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Handler</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Outcome</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Conversion</th>
                  <th className="text-left px-3 py-2.5 font-medium text-xs uppercase tracking-wider">Time</th>
                  <th className="w-8"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {filtered.map((call) => {
                  const statusConf = CALL_STATUS_CONFIG[call.status] || { label: call.status, className: "bg-muted" };
                  const outcomeConf = call.outcome ? (CALL_OUTCOME_CONFIG[call.outcome] || { label: call.outcome, className: "bg-muted" }) : null;
                  return (
                    <tr key={call.id} onClick={() => onCallSelect(call)} className="hover:bg-muted/20 cursor-pointer transition-colors group">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-muted/30 flex items-center justify-center text-xs font-bold text-muted-foreground shrink-0">
                            {call.guest_name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium leading-tight text-foreground truncate">{call.guest_name}</p>
                            <p className="text-[11px] text-muted-foreground truncate">
                              {call.guest_phone}
                              {call.room_number && <span className="ml-1 text-primary font-medium">· R{call.room_number}</span>}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-3">
                        {call.direction === "inbound" ? (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded"><PhoneIncoming className="w-3 h-3" />In</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-blue-500 bg-blue-500/10 px-1.5 py-0.5 rounded"><PhoneOutgoing className="w-3 h-3" />Out</span>
                        )}
                      </td>
                      <td className="px-3 py-3 font-mono text-xs text-muted-foreground">{formatDuration(call.duration_seconds)}</td>
                      <td className="px-3 py-3"><Badge variant="outline" className={`text-[10px] ${statusConf.className}`}>{statusConf.label}</Badge></td>
                      <td className="px-3 py-3"><span className="text-xs text-muted-foreground">{CALL_CLASSIFICATION_LABELS[call.classification] || call.classification}</span></td>
                      <td className="px-3 py-3">
                        <span className="inline-flex items-center gap-1 text-xs">
                          {call.handler === "ai" ? <Bot className="w-3.5 h-3.5 text-primary" /> : call.transfer ? <ArrowRightLeft className="w-3.5 h-3.5 text-amber-500" /> : <User className="w-3.5 h-3.5 text-amber-500" />}
                          <span className="text-muted-foreground truncate max-w-[80px]">
                            {call.handler === "ai" ? "AI" : call.handler === "transferred" ? `→ ${call.agent_name}` : call.agent_name}
                          </span>
                        </span>
                      </td>
                      <td className="px-3 py-3">
                        {outcomeConf && <Badge variant="outline" className={`text-[10px] ${outcomeConf.className}`}>{outcomeConf.label}</Badge>}
                      </td>
                      <td className="px-3 py-3">
                        {call.conversion ? (
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-6 px-2 text-[10px] gap-1 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-500/10"
                            onClick={(e) => handleConversionClick(e, call)}
                          >
                            {call.conversion.type === "whatsapp" && <MessageCircle className="w-3 h-3" />}
                            {call.conversion.type === "lead" && <ExternalLink className="w-3 h-3" />}
                            {call.conversion.label.length > 20 ? call.conversion.label.slice(0, 18) + "…" : call.conversion.label}
                          </Button>
                        ) : (
                          <span className="text-[10px] text-muted-foreground/40">—</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-xs text-muted-foreground whitespace-nowrap">{formatTime(call.created_at)}</td>
                      <td className="px-2 py-3">
                        <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <div className="text-center py-12 text-muted-foreground">
                <Phone className="w-8 h-8 mx-auto mb-2 opacity-20" />
                No calls match your filters
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
