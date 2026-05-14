export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: number;
  name: string;
  role: string;
  isActive: boolean;
  phoneNumber: string;
  email: string;
}
export interface RegisterUser {
  name: string;
  email: string;
  password: string;
  role: string;
  phoneNumber: string;
  isActive: boolean;
}

export interface LoginResponse {
  token: string;
  user: User;
}
