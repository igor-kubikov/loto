import getTicket from "@/services/getTicket"

export async function GET() {
  const ticket = getTicket();
  return Response.json({ ticket });
}