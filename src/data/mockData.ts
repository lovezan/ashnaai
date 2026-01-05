/**
 * Mock Data for Ashna AI Admin Dashboard
 * 
 * This file contains sample data structures and mock data used for development and testing.
 * In production, this would be replaced with API calls to fetch real data.
 */

// User interface - represents a user in the system
export interface User {
  id: string;
  name: string;
  email: string;
  role: "student" | "teacher" | "staff";
  status: "active" | "inactive";
  avatar?: string;
  lastActive: string;
  createdAt: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  type: "tutor" | "assistant" | "grader" | "counselor";
  status: "active" | "inactive" | "training";
  usageCount: number;
  lastUsed: string;
  createdAt: string;
}

export interface DashboardStats {
  totalUsers: number;
  activeAgents: number;
  totalInteractions: number;
  avgResponseTime: string;
}

export const mockUsers: User[] = [
  {
    id: "1",
    name: "Emma Thompson",
    email: "emma.t@lincoln.edu",
    role: "student",
    status: "active",
    lastActive: "2 hours ago",
    createdAt: "2024-09-15",
  },
  {
    id: "2",
    name: "James Wilson",
    email: "j.wilson@lincoln.edu",
    role: "teacher",
    status: "active",
    lastActive: "30 minutes ago",
    createdAt: "2024-08-01",
  },
  {
    id: "3",
    name: "Sarah Chen",
    email: "s.chen@lincoln.edu",
    role: "student",
    status: "active",
    lastActive: "1 hour ago",
    createdAt: "2024-09-20",
  },
  {
    id: "4",
    name: "Michael Brown",
    email: "m.brown@lincoln.edu",
    role: "staff",
    status: "active",
    lastActive: "5 hours ago",
    createdAt: "2024-07-10",
  },
  {
    id: "5",
    name: "Lisa Park",
    email: "l.park@lincoln.edu",
    role: "teacher",
    status: "inactive",
    lastActive: "2 days ago",
    createdAt: "2024-06-15",
  },
  {
    id: "6",
    name: "David Kim",
    email: "d.kim@lincoln.edu",
    role: "student",
    status: "active",
    lastActive: "45 minutes ago",
    createdAt: "2024-10-01",
  },
];

export const mockAgents: Agent[] = [
  {
    id: "1",
    name: "Math Tutor Pro",
    description: "Advanced mathematics tutoring agent for algebra, calculus, and statistics",
    type: "tutor",
    status: "active",
    usageCount: 1247,
    lastUsed: "10 minutes ago",
    createdAt: "2024-08-01",
  },
  {
    id: "2",
    name: "Essay Grader",
    description: "AI-powered essay grading with detailed feedback and suggestions",
    type: "grader",
    status: "active",
    usageCount: 892,
    lastUsed: "1 hour ago",
    createdAt: "2024-08-15",
  },
  {
    id: "3",
    name: "Study Buddy",
    description: "General learning assistant for homework help and study planning",
    type: "assistant",
    status: "active",
    usageCount: 2103,
    lastUsed: "5 minutes ago",
    createdAt: "2024-07-20",
  },
  {
    id: "4",
    name: "Career Guide",
    description: "Academic counseling and career path recommendations",
    type: "counselor",
    status: "training",
    usageCount: 156,
    lastUsed: "3 days ago",
    createdAt: "2024-10-01",
  },
  {
    id: "5",
    name: "Science Lab Assistant",
    description: "Lab procedure guidance and scientific concept explanations",
    type: "tutor",
    status: "active",
    usageCount: 634,
    lastUsed: "2 hours ago",
    createdAt: "2024-09-01",
  },
];

export const mockDashboardStats: DashboardStats = {
  totalUsers: 1247,
  activeAgents: 5,
  totalInteractions: 45678,
  avgResponseTime: "1.2s",
};
