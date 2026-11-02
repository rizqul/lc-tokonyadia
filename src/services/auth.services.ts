import type {
  LoginPayload,
  LoginResponse,
  RegisterPayload,
  RegisterResponse,
} from "../types/auth.types";
import api from "./api";

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const res = await api.post("/auth/login", payload);

  return res.data;
}

export async function register(
  payload: RegisterPayload,
): Promise<RegisterResponse> {
  const res = await api.post("/auth/register", payload);

  return res.data;
}
