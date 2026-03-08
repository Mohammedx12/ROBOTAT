import { demoRequests, type DemoRequest, type InsertDemoRequest } from "@shared/schema";
import { db } from "./db";

export interface IStorage {
  createDemoRequest(request: InsertDemoRequest): Promise<DemoRequest>;
}

export class DatabaseStorage implements IStorage {
  async createDemoRequest(insertRequest: InsertDemoRequest): Promise<DemoRequest> {
    const [request] = await db
      .insert(demoRequests)
      .values(insertRequest)
      .returning();
    return request;
  }
}

export const storage = new DatabaseStorage();
