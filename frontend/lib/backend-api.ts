import { createCab } from "@/src/api/cabApi";

export async function postToBackend<TPayload, TResponse = unknown>(
  path: string,
  payload: TPayload
) {
  if (path === "/cabs") {
    return createCab<TPayload, TResponse>(payload);
  }

  throw new Error(`No centralized API helper is available for ${path}`);
}
