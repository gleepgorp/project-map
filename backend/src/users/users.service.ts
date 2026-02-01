import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { DRIZZLE } from '../database/database.module';
import type { DrizzleDB } from '../database/connection';
import { users } from '../database/schema';

@Injectable()
export class UsersService {
  constructor(@Inject(DRIZZLE) private db: DrizzleDB) {}

  async findAll() {
    return this.db.select().from(users);
  }

  async findOne(id: number) {
    const result = await this.db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);

    return result[0];
  }

  async findByEmail(email: string) {
    const result = await this.db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    return result[0];
  }

  async create(data: { email: string; name?: string }) {
    const result = await this.db
      .insert(users)
      .values({
        email: data.email,
        name: data.name,
      })
      .returning();

    return result[0];
  }

  async update(id: number, data: { email?: string; name?: string }) {
    const result = await this.db
      .update(users)
      .set({
        ...data,
        updatedAt: new Date(),
      })
      .where(eq(users.id, id))
      .returning();

    return result[0];
  }

  async remove(id: number) {
    await this.db.delete(users).where(eq(users.id, id));
    return { deleted: true };
  }
}
