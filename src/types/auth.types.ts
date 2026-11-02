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
