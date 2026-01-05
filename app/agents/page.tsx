/**
 * Agents page - View and manage all AI agents
 * Route: /agents
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bot, Plus, MessageSquare, Clock, MoreHorizontal } from "lucide-react";
import { mockAgents, Agent } from "@/data/mockData";
import Link from "next/link";

export default function AgentsPage() {
  // Get badge styling based on agent status
  const getStatusStyle = (status: Agent["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500/10 text-green-600 border-0";
      case "training":
        return "bg-amber-500/10 text-amber-600 border-0";
      case "inactive":
        return "bg-muted text-muted-foreground border-0";
      default:
        return "";
    }
  };

  // Get icon for agent type (currently all use Bot icon)
  const getTypeIcon = (type: Agent["type"]) => {
    return Bot;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold text-foreground">AI Agents</h1>
          <p className="text-muted-foreground">
            Manage and monitor your deployed AI agents.
          </p>
        </div>
        <Button asChild>
          <Link href="/deploy">
            <Plus className="w-4 h-4 mr-2" />
            Deploy Agent
          </Link>
        </Button>
      </div>

      {/* Agents Grid - Display all agents as cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockAgents.map((agent) => {
          const TypeIcon = getTypeIcon(agent.type);
          return (
            <Card
              key={agent.id}
              className="border-border/50 shadow-soft hover:shadow-glow transition-shadow duration-300 group"
            >
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-accent group-hover:bg-primary/10 transition-colors">
                      <TypeIcon className="w-5 h-5 text-accent-foreground group-hover:text-primary transition-colors" />
                    </div>
                    <div>
                      <CardTitle className="text-base font-medium">
                        {agent.name}
                      </CardTitle>
                      <Badge
                        variant="secondary"
                        className={`mt-1 text-xs ${getStatusStyle(agent.status)}`}
                      >
                        {agent.status}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {agent.description}
                </p>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <MessageSquare className="w-4 h-4" />
                    <span>{agent.usageCount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{agent.lastUsed}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

