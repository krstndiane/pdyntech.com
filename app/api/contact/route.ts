import { handleContactRequest } from "@/lib/server/contact";

export async function POST(request: Request) {
  return handleContactRequest(request);
}
