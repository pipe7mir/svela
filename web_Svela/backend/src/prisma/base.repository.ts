import { DEFAULT_LIMIT, DEFAULT_PAGE } from '@sandravela/contracts';

import type { PaginationMeta, PaginationQuery } from '@sandravela/contracts';

export interface PrismaModelDelegate<TModel, TCreate, TUpdate> {
  findMany(args: Record<string, unknown>): Promise<TModel[]>;
  findFirst(args: Record<string, unknown>): Promise<TModel | null>;
  count(args: Record<string, unknown>): Promise<number>;
  create(args: { data: TCreate }): Promise<TModel>;
  update(args: { where: { id: string }; data: TUpdate | { deletedAt: Date } }): Promise<TModel>;
}

export interface FindManyPaginatedParams {
  query?: Partial<PaginationQuery>;
  where?: Record<string, unknown>;
  orderBy?: Record<string, unknown> | Record<string, unknown>[];
}

export interface PaginatedResult<TModel> {
  items: TModel[];
  meta: PaginationMeta;
}

export abstract class BaseRepository<TModel, TCreate, TUpdate> {
  protected constructor(
    protected readonly model: PrismaModelDelegate<TModel, TCreate, TUpdate>,
  ) {}

  public async findManyPaginated(
    params: FindManyPaginatedParams = {},
  ): Promise<PaginatedResult<TModel>> {
    const page = params.query?.page ?? DEFAULT_PAGE;
    const limit = params.query?.limit ?? DEFAULT_LIMIT;
    const where = { deletedAt: null, ...(params.where ?? {}) };
    const [items, total] = await Promise.all([
      this.model.findMany({
        where,
        orderBy: params.orderBy ?? { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      this.model.count({ where }),
    ]);
    return {
      items,
      meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }

  public async findById(id: string): Promise<TModel | null> {
    return this.model.findFirst({ where: { id, deletedAt: null } });
  }

  public async create(data: TCreate): Promise<TModel> {
    return this.model.create({ data });
  }

  public async update(id: string, data: TUpdate): Promise<TModel> {
    return this.model.update({ where: { id }, data });
  }

  public async softDelete(id: string): Promise<TModel> {
    return this.model.update({ where: { id }, data: { deletedAt: new Date() } });
  }
}
