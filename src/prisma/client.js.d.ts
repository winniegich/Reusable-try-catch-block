declare module "../prisma/client.js" {
  import { PrismaClient } from "@prisma/client";
  const client: PrismaClient;
  export default client;
}
