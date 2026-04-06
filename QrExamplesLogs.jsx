import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { QrCode, Smartphone, MapPin, Eye, Search, Filter, History, Download } from "lucide-react";

export const QrExamplesLogs = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const mockLogs = [
    { id: "L001", room: "105", guest: "Rahul Singh", method: "Room + Name", loc: "In-Room Standee", status: "Success", time: "10 mins ago" },
    { id: "L002", room: "302", guest: "Anita Desai", method: "Open Access", loc: "Lobby Reception", status: "Success", time: "25 mins ago" },
    { id: "L003", room: "401", guest: "John Doe", method: "Room + Name", loc: "In-Room Standee", status: "Failed", time: "1 hour ago", reason: "Name Mismatch" },
    { id: "L004", room: "112", guest: "Priya V.", method: "OTP", loc: "Restaurant Menu", status: "Success", time: "2 hours ago" },
    { id: "L005", room: "205", guest: "Amit K.", method: "Room + Name", loc: "In-Room Standee", status: "Success", time: "4 hours ago" },
  ];

  const examples = [
    { name: "In-Room Standee", type: "Dynamic URL", active: 45, scans: 1240 },
    { name: "Lobby Reception", type: "Static URL", active: 2, scans: 890 },
    { name: "Restaurant Menu", type: "Dynamic URL", active: 15, scans: 2150 },
    { name: "Poolside Flyer", type: "Static URL", active: 4, scans: 345 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">QR Examples & Logs</h2>
          <p className="text-muted-foreground text-sm mt-1">View active QR codes and monitor guest scan activities.</p>
        </div>
        <Button variant="outline" className="gap-2 bg-background shadow-sm border-border">
          <Download className="w-4 h-4" /> Export CSV
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Col: Examples */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-semibold text-sm flex items-center gap-2"><QrCode className="w-4 h-4" /> Active Placements</h3>
          {examples.map((ex, i) => (
            <Card key={i} className="border-border bg-card/60 hover:border-primary/30 transition-colors cursor-pointer">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="bg-muted p-2 rounded-lg">
                    <QrCode className="w-5 h-5 text-foreground" />
                  </div>
                  <Badge variant="outline" className="text-[10px] bg-background">{ex.type}</Badge>
                </div>
                <div>
                  <p className="font-semibold text-sm">{ex.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{ex.active} locations • {ex.scans} scans</p>
                </div>
              </CardContent>
            </Card>
          ))}
          <Button variant="ghost" className="w-full text-xs border border-dashed border-border text-muted-foreground">+ Add New Placement</Button>
        </div>

        {/* Right Col: Logs Table */}
        <div className="lg:col-span-3">
          <Card className="border-border bg-card/60 overflow-hidden h-full">
            <CardHeader className="pb-3 border-b flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-primary" />
                <CardTitle className="text-base font-semibold">Recent Scan Logs</CardTitle>
              </div>
              <div className="flex items-center gap-2">
                <div className="relative w-48">
                  <Search className="w-4 h-4 absolute left-2.5 top-2.5 text-muted-foreground" />
                  <Input placeholder="Search room or guest..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-8 h-9 text-xs" />
                </div>
                <Button variant="outline" size="icon" className="h-9 w-9"><Filter className="w-4 h-4" /></Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border bg-muted/10 text-muted-foreground">
                      <th className="text-left px-4 py-3 font-medium text-xs uppercase">Guest / Room</th>
                      <th className="text-left px-3 py-3 font-medium text-xs uppercase">Placement</th>
                      <th className="text-left px-3 py-3 font-medium text-xs uppercase">Auth Method</th>
                      <th className="text-left px-3 py-3 font-medium text-xs uppercase">Status</th>
                      <th className="text-left px-3 py-3 font-medium text-xs uppercase">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {mockLogs.filter(L => L.room.includes(searchQuery) || L.guest.toLowerCase().includes(searchQuery.toLowerCase())).map((log) => (
                      <tr key={log.id} className="hover:bg-muted/10 transition-colors">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-foreground text-sm">{log.guest}</p>
                          <p className="text-xs text-muted-foreground">Room {log.room}</p>
                        </td>
                        <td className="px-3 py-3">
                          <span className="flex items-center gap-1.5 text-xs text-muted-foreground"><MapPin className="w-3 h-3" /> {log.loc}</span>
                        </td>
                        <td className="px-3 py-3 text-xs text-muted-foreground">{log.method}</td>
                        <td className="px-3 py-3">
                          {log.status === "Success" ? (
                            <Badge variant="outline" className="bg-emerald-500/10 text-emerald-500 border-emerald-500/20 text-[10px]">Success</Badge>
                          ) : (
                            <div className="flex flex-col items-start gap-1">
                              <Badge variant="outline" className="bg-red-500/10 text-red-500 border-red-500/20 text-[10px]">Failed</Badge>
                              <span className="text-[10px] text-red-400">{log.reason}</span>
                            </div>
                          )}
                        </td>
                        <td className="px-3 py-3 whitespace-nowrap text-xs text-muted-foreground">{log.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
