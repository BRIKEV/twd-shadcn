export const ROLES = ["admin", "member", "viewer"] as const;

/** Roles you can give to someone. The owner is set when the team is created. */
export type AssignableRole = (typeof ROLES)[number];
export type Role = "owner" | AssignableRole;

export const roleLabel = (role: Role) => role[0].toUpperCase() + role.slice(1);

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: "active" | "invited";
}

export interface Invite {
  name: string;
  email: string;
  role: AssignableRole;
}

async function request<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(error?.message ?? "Something went wrong. Try again.");
  }
  return response.status === 204 ? (undefined as T) : response.json();
}

export const getMembers = () => request<Member[]>("/members");
export const inviteMember = (invite: Invite) => request<Member>("/members", "POST", invite);
export const updateRole = (id: string, role: AssignableRole) =>
  request<Member>(`/members/${id}`, "PATCH", { role });
export const removeMember = (id: string) => request<void>(`/members/${id}`, "DELETE");
