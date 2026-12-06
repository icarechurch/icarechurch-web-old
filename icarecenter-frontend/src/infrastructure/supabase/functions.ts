import { supabase } from "./client";

export type FunctionRequest = {
  resource: string;
  operation: string;
  input?: unknown;
};

type FunctionResponse<T> = {
  data: T;
};

export async function invokeFunction<T>(
  functionName: string,
  request: FunctionRequest,
): Promise<T> {
  const { data, error } = await supabase.functions.invoke<FunctionResponse<T>>(
    functionName,
    { body: request },
  );

  if (error) {
    throw error;
  }

  const payload: unknown = data;
  if (!payload || typeof payload !== "object") {
    throw new Error("Invalid Edge Function response");
  }

  if (!("data" in payload)) {
    if (!("error" in payload) && Object.keys(payload).length === 0) {
      return null as T;
    }

    throw new Error("Invalid Edge Function response");
  }

  return (payload as FunctionResponse<T>).data;
}
