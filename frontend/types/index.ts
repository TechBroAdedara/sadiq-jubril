export type Role = "user" | "agent" | "admin";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
}

export type TicketStatus = "OPEN" | "IN_PROGRESS" | "RESOLVED" | "CLOSED";

export interface Ticket {
  id: number;
  title: string;
  description: string;
  status: TicketStatus;
  priority: string;
  user_id: number;
  assigned_agent_id?: number;
  created_at: string;
  updated_at: string;
}

export interface TicketDetailed extends Ticket {
  user?: UserPublic;
  assigned_agent?: UserPublic;
}

export interface UserPublic {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface TicketCreate {
  title: string;
  description: string;
  priority?: string;
  category_id?: number;
}

export interface TicketUpdate {
  title?: string;
  description?: string;
  priority?: string;
  status?: TicketStatus;
  category_id?: number;
}

export interface Comment {
  id: number;
  ticket_id: number;
  user_id: number;
  message: string;
  created_at: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest extends LoginRequest {
  name: string;
  role?: Role;
}

export interface Stats {
  total_tickets: number;
  open: number;
  in_progress: number;
  resolved: number;
  closed: number;
  agents: number;
}
