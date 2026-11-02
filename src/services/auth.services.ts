import type { LoginPayload, LoginResponse } from "../types/auth.types";
import api from "./api";

export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const res = await api.post("/auth/login", payload);

  console.log(res);

  return res.data;
}
