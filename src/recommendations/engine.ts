export type Answers = Record<string, string[]>;
export type Topic = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  weights: Record<string, number>;
  seconds: number;
  group: string;
};
export const topics: Topic[] = [
  {
    id: 'lenses',
    title: 'Find your viewing zones',
    description: 'Explore how lens designs make room for different distances.',
    tags: ['Lens explorer', 'Interactive'],
    weights: {
      Reading: 3,
      'Multifocal glasses': 4,
      'Reading glasses': 3,
      'Understanding options': 3,
    },
    seconds: 55,
    group: 'design',
  },
  {
    id: 'lifestyle',
    title: 'A lens for your everyday',
    description: 'Connect your daily activities with useful questions about eyewear.',
    tags: ['Everyday life', 'Explore'],
    weights: {
      'Computer work': 4,
      Driving: 3,
      Outdoors: 3,
      'Hands-on work': 3,
      Convenience: 2,
    },
    seconds: 45,
    group: 'activities',
  },
  {
    id: 'purchase',
    title: 'More than a pair of lenses',
    description: 'Understand what goes into choosing, fitting and caring for glasses.',
    tags: ['Your purchase', 'Compare'],
    weights: { Budget: 4, Comfort: 3, 'No glasses': 2 },
    seconds: 40,
    group: 'value',
  },
];
export interface Ranker {
  rank(
    topics: Topic[],
    answers: Answers,
  ): { topic: Topic; score: number; reasons: string[] }[];
}
export const baseline: Ranker = {
  rank: (items, answers) => {
    const values = Object.values(answers).flat();
    return items
      .map((topic) => ({
        topic,
        score: values.reduce((s, v) => s + (topic.weights[v] || 0), 0),
        reasons: values.filter((v) => topic.weights[v] > 0),
      }))
      .sort((a, b) => b.score - a.score || a.topic.id.localeCompare(b.topic.id));
  },
};
export function recommend(
  answers: Answers,
  budget = 150,
  enabled = topics.map((t) => t.id),
  ranker: Ranker = baseline,
) {
  let remaining = budget;
  const groups = new Set<string>();
  return ranker
    .rank(
      topics.filter((t) => enabled.includes(t.id)),
      answers,
    )
    .filter(({ topic }) => {
      if (groups.has(topic.group) || topic.seconds > remaining) return false;
      remaining -= topic.seconds;
      groups.add(topic.group);
      return true;
    })
    .slice(0, 3);
}

export type Recommendation = ReturnType<typeof baseline.rank>[number];
