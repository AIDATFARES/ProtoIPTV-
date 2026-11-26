/**
 * Channel catalog.
 *
 * `isSample: true` means the entries below are ILLUSTRATIVE PLACEHOLDERS that
 * demonstrate the catalog interface. They are not real broadcaster names and
 * do not describe the live ProtoIPTV line-up. The page shows a clear notice
 * while this flag is true.
 *
 * To publish the real catalog: replace `channels` with the channels ProtoIPTV
 * is authorised to distribute, then set `isSample` to false.
 * Shape: { id, name, category, region, tags?: string[] }
 */

export const channelCategories = [
  { id: 'all', label: 'All channels' },
  { id: 'sports', label: 'Sports' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'news', label: 'News' },
  { id: 'movies', label: 'Movies' },
  { id: 'documentary', label: 'Documentary' },
  { id: 'kids', label: 'Kids & family' },
  { id: 'music', label: 'Music' },
  { id: 'international', label: 'International' },
];

const sampleRegions = ['Region A', 'Region B', 'Region C', 'Region D'];

const samplePlan = [
  ['sports', 'Sports', 8],
  ['entertainment', 'Entertainment', 6],
  ['news', 'News', 5],
  ['movies', 'Movies', 6],
  ['documentary', 'Documentary', 4],
  ['kids', 'Kids', 4],
  ['music', 'Music', 3],
  ['international', 'International', 6],
];

const sampleChannels = samplePlan.flatMap(([category, label, count]) =>
  Array.from({ length: count }, (_, i) => {
    const n = String(i + 1).padStart(2, '0');
    return {
      id: `${category}-${n}`,
      name: `${label} Sample ${n}`,
      category,
      region: sampleRegions[i % sampleRegions.length],
    };
  }),
);

export const channelCatalog = {
  isSample: true,
  channels: sampleChannels,
};
