import api from "./api";
import { Ticket, TicketCreate, TicketUpdate, TicketDetailed, Comment, LoginRequest, RegisterRequest, Stats } from "@/types";

export const login = async (payload: LoginRequest) => {
  const form = new URLSearchParams();
  form.append("username", payload.email);
  form.append("password", payload.password);
  const { data } = await api.post("/auth/login", form);
  return data;
};

export const register = async (payload: RegisterRequest) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const fetchTickets = async (params?: { page?: number; size?: number }) => {
  const { data } = await api.get("/tickets", { params });
  return data;
};

export const fetchTicket = async (id: number) => {
  const { data } = await api.get(`/tickets/${id}`);
  return data as TicketDetailed;
};

export const updateTicket = async (id: number, payload: TicketUpdate) => {
  const { data } = await api.patch(`/tickets/${id}`, payload);
  return data as Ticket;
};

export const createTicket = async (payload: TicketCreate) => {
  const { data } = await api.post("/tickets", payload);
  return data as Ticket;
};

export const addComment = async (ticketId: number, message: string) => {
  const { data } = await api.post(`/tickets/${ticketId}/comments`, { message });
  return data as Comment;
};

export const getComments = async (ticketId: number) => {
  const { data } = await api.get(`/tickets/${ticketId}/comments`);
  return data as Comment[];
};

export const assignTicket = async (ticketId: number, agentId: number) => {
  const { data } = await api.patch(`/tickets/${ticketId}/assign`, null, { params: { agent_id: agentId } });
  return data as Ticket;
};

export const fetchStats = async () => {
  const { data } = await api.get<Stats>("/admin/stats");
  return data;
};

export const fetchUsers = async (role?: string) => {
  const { data } = await api.get("/admin/users", { params: role ? { role } : {} });
  return data;
};
