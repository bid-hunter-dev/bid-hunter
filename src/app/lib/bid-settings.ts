import { cookies } from "next/headers";

export const pageSizes = [10, 20, 50];
export const defaultPageSize = 20;
export const pageSizeCookie = "bid-hunter-page-size";

export function parsePageSize(value: unknown) {
  return pageSizes.find((size) => String(size) === value);
}

export async function getPageSize() {
  const cookieStore = await cookies();
  return parsePageSize(cookieStore.get(pageSizeCookie)?.value) ?? defaultPageSize;
}
