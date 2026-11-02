import type {
  PaginatedUsers,
  RawPaginatedResponse,
  User,
  UserSearchParams,
} from "../types/user.types";
import api from "./api";

export async function getAllUsers(): Promise<User[]> {
  const res = await api.get("/users");
  return res.data;
}

interface ApiEnvelope<T> {
  data: T;
}

function isPaginatedUsers(value: unknown): value is PaginatedUsers {
  if (!value || typeof value !== "object") return false;

  const response = value as { data?: unknown; paging?: unknown };
  return Array.isArray(response.data) && Boolean(response.paging);
}

export async function getAllUsersWithPage(
  params: UserSearchParams,
): Promise<PaginatedUsers> {
  const response = await api.get<RawPaginatedResponse>("/customers", {
    params,
    headers: { Authorization: `Bearer ${sessionStorage.getItem("token")}` },
  });
  console.log(response);

  const rawData = response.data;

  const currentPage = params.page ?? 1;

  const payload = {
    data: rawData.data || rawData,
    paging: {
      currentPage: rawData.page,
      totalPage: rawData.totalPages,
      size: rawData.pageSize,
      totalElements: rawData.totalItems,
      hasNext: rawData.page < rawData.totalPages,
      hasPrevious: currentPage > 1,
    },
  };

  const paginatedUsers = isPaginatedUsers(payload)
    ? payload
    : isPaginatedUsers((payload as ApiEnvelope<unknown>)?.data)
      ? (payload as ApiEnvelope<PaginatedUsers>).data
      : undefined;

  if (!paginatedUsers) {
    throw new Error(
      "The users endpoint returned an unexpected response format.",
    );
  }

  return paginatedUsers;
}

export async function getUserById(id: string) {
  const res = await api.get(`/customers/${id}`);
  return res.data;
}
