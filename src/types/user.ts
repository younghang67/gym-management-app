export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  phoneNumber: string;
  isActive: boolean;
}

export interface UserInfo {
  id: number;
  name: string;
  email: string;
  role: string;
  phoneNumber: string;
  isActive: boolean;
  membershipId: number;
  membershipName: string;
  membershipStatus: string;
  startDate: string;
  endDate: string;
}

export interface UpdateUserPayload {
  name: string;
  email: string;
  role: string;
  phoneNumber: string;
  isActive: boolean;
}
