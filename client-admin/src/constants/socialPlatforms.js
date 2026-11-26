export const SOCIAL_PLATFORMS = ['Instagram', 'LinkedIn', 'GitHub', 'Facebook', 'X', 'YouTube', 'LeetCode', 'CodeChef', 'HackerRank', 'Other'];

const platformAliases = {
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  github: 'GitHub',
  facebook: 'Facebook',
  x: 'X',
  twitter: 'X',
  youtube: 'YouTube',
  leetcode: 'LeetCode',
  codechef: 'CodeChef',
  hackerrank: 'HackerRank',
  other: 'Other'
};

export function normalizeSocialLinks(links = {}) {
  return Object.fromEntries(Object.entries(links)
    .map(([platform, url]) => [platformAliases[platform.trim().toLowerCase()], String(url || '').trim()])
    .filter(([platform]) => platform));
}
