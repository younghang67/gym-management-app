export enum Status {
  active = "ACTIVE",
  expired = "EXPIRED",
  cancelled = "CANCELLED",
  completed = "COMPLETED",
  failed = "FAILED",
}

export interface Membership {
  name: string;
  price: number;
  durationDays: number;
  description?: string;
}
export interface AssignMembership {
  userId: number;
  membershipId: number;
  startDate: string;
  status: Status;
}

export interface UserLookup {
  id: number;
  name: string;
}

export interface AllMemberships {
  id: number;
  name: string;
  price: number;
  durationDays: number;
  description: string;
  createdAt: string;
  updatedAt: string;
}
