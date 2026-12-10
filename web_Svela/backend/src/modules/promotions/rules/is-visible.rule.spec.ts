import { isVisible } from './is-visible.rule';

describe('isVisible', () => {
  const now = new Date('2026-06-15T12:00:00.000Z');
  const past = new Date('2026-06-01T00:00:00.000Z');
  const future = new Date('2026-06-30T23:59:59.000Z');

  it('returns true for active promotion matching placement', () => {
    expect(
      isVisible(
        { status: 'active', startsAt: past, endsAt: future, placements: ['hero', 'topbar'] },
        now,
        'hero',
      ),
    ).toBe(true);
  });

  it('returns false when placement does not match', () => {
    expect(
      isVisible(
        { status: 'active', startsAt: past, endsAt: future, placements: ['topbar'] },
        now,
        'popup',
      ),
    ).toBe(false);
  });

  it('returns false when promotion is expired', () => {
    expect(
      isVisible(
        { status: 'active', startsAt: past, endsAt: past, placements: ['hero'] },
        now,
        'hero',
      ),
    ).toBe(false);
  });
});
