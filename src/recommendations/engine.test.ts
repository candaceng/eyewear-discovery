import { describe, it, expect } from 'vitest';
import { recommend, baseline, topics } from './engine';
describe('ranking', () => {
  it('explains relevant results', () => {
    const r = recommend({ work: ['Computer work'] });
    expect(r[0].topic.id).toBe('lifestyle');
    expect(r[0].reasons).toContain('Computer work');
  });
  it('breaks ties deterministically and handles missing answers', () => {
    expect(recommend({}).map((r) => r.topic.id)).toEqual([
      'lenses',
      'lifestyle',
      'purchase',
    ]);
    expect(baseline.rank(topics, {}).every((r) => r.score === 0)).toBe(true);
  });
  it('respects budgets including zero', () => {
    for (const budget of [0, 39, 40, 90, 150])
      expect(
        recommend({}, budget).reduce((s, r) => s + r.topic.seconds, 0),
      ).toBeLessThanOrEqual(budget);
  });
  it('respects enabled modules', () =>
    expect(recommend({}, 150, ['purchase']).map((r) => r.topic.id)).toEqual([
      'purchase',
    ]));
});
