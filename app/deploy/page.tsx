/**
 * Deploy Agent page - Form to configure and deploy new AI agents
 * Route: /deploy
 */
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Rocket, Bot, Sparkles } from "lucide-react";

export default function DeployPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold text-foreground flex items-center gap-3">
          <Rocket className="w-6 h-6 text-primary" />
          Deploy Agent
        </h1>
        <p className="text-muted-foreground">
          Configure and deploy a new AI agent for your institution.
        </p>
      </div>

      {/* Agent Configuration Form */}
      <Card className="border-border/50 shadow-soft">
        <CardHeader>
          <CardTitle className="text-lg font-medium flex items-center gap-2">
            <Bot className="w-5 h-5 text-muted-foreground" />
            Agent Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Agent Name Input */}
          <div className="space-y-2">
            <Label htmlFor="name">Agent Name</Label>
            <Input
              id="name"
              placeholder="e.g., Math Tutor Pro"
            />
          </div>

          {/* Description Textarea */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe what this agent does..."
              rows={3}
            />
          </div>

          {/* Agent Type Selector */}
          <div className="space-y-2">
            <Label htmlFor="type">Agent Type</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Select agent type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tutor">Tutor</SelectItem>
                <SelectItem value="assistant">Assistant</SelectItem>
                <SelectItem value="grader">Grader</SelectItem>
                <SelectItem value="counselor">Counselor</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* System Instructions - Defines agent behavior */}
          <div className="space-y-2">
            <Label htmlFor="instructions">System Instructions</Label>
            <Textarea
              id="instructions"
              placeholder="Provide specific instructions for how this agent should behave..."
              rows={5}
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex gap-3">
            <Button className="flex-1">
              <Sparkles className="w-4 h-4 mr-2" />
              Deploy Agent
            </Button>
            <Button variant="secondary">Save Draft</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

