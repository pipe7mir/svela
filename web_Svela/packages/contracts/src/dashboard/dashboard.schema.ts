import { z } from 'zod';

export const VisitDeviceSchema = z.enum(['mobile', 'tablet', 'desktop']);

export const RecordVisitSchema = z.object({
  path: z.string().min(1).max(300),
});

export const BreakdownItemSchema = z.object({
  label: z.string(),
  count: z.number().int().nonnegative(),
});

export const DashboardStatsSchema = z.object({
  totalVisits: z.number().int().nonnegative(),
  visitsByDevice: z.array(BreakdownItemSchema),
  visitsByCountry: z.array(BreakdownItemSchema),
  promotionViews: z.number().int().nonnegative(),
  promotionClicks: z.number().int().nonnegative(),
  leadsThisMonth: z.number().int().nonnegative(),
  topPromotion: z
    .object({
      id: z.string().uuid(),
      title: z.string(),
      usesCount: z.number().int().nonnegative(),
    })
    .nullable(),
});

export type VisitDevice = z.infer<typeof VisitDeviceSchema>;
export type RecordVisit = z.infer<typeof RecordVisitSchema>;
export type BreakdownItem = z.infer<typeof BreakdownItemSchema>;
export type DashboardStats = z.infer<typeof DashboardStatsSchema>;
