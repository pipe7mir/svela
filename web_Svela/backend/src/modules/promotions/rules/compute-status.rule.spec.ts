import { computeStatus } from './compute-status.rule';

describe('computeStatus', () => {
  const now = new Date('2026-06-15T12:00:00.000Z');
  const past = new Date('2026-06-01T00:00:00.000Z');
  const future = new Date('2026-06-30T23:59:59.000Z');
  const farFuture = new Date('2026-07-15T00:00:00.000Z');

  it('returns draft when status is draft regardless of dates', () => {
    expect(computeStatus({ status: 'draft', startsAt: past, endsAt: future }, now)).toBe('draft');
  });

  it('returns scheduled when startsAt is in the future', () => {
    expect(computeStatus({ status: 'active', startsAt: future, endsAt: farFuture }, now)).toBe(
      'scheduled',
    );
  });

  it('returns expired when endsAt is equal to now', () => {
    expect(computeStatus({ status: 'active', startsAt: past, endsAt: now }, now)).toBe('expired');
  });

  it('returns expired when endsAt is in the past', () => {
    expect(computeStatus({ status: 'active', startsAt: past, endsAt: past }, now)).toBe('expired');
  });

  it('returns expired when maxUses is reached', () => {
    expect(
      computeStatus(
        { status: 'active', startsAt: past, endsAt: future, maxUses: 10, currentUses: 10 },
        now,
      ),
    ).toBe('expired');
  });

  it('returns paused when status is paused and window is valid', () => {
    expect(computeStatus({ status: 'paused', startsAt: past, endsAt: future }, now)).toBe('paused');
  });

  it('returns active when within window, not paused, and uses remain', () => {
    expect(
      computeStatus(
        { status: 'active', startsAt: past, endsAt: future, maxUses: 10, currentUses: 3 },
        now,
      ),
    ).toBe('active');
  });
});
