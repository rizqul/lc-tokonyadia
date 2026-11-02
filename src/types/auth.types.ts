export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  customer: {
    address: string;
    birthdate: string;
    email: string;
    fullname: string;
    id: string;
    phoneNumber: string;
    role: string;
  };
  token: string;
}

export interface RegisterPayload {
  address: string;
  birthdate: string;
  email: string;
  fullname: string;
  password: string;
  phoneNumber: string;
  role?: string;
}

export interface RegisterResponse {
  address: string;
  birthdate: string;
  email: string;
  fullname: string;
  id: string;
  password: string;
  phoneNumber: string;
  role: string;
}
