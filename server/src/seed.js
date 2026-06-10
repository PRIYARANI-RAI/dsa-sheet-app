require('dotenv').config();
const mongoose = require('mongoose');
const Chapter = require('./models/Chapter');

const chapters = [
  {
    title: 'Arrays & Hashing',
    description: 'Fundamental array manipulation and hash map techniques',
    order: 1,
    problems: [
      {
        title: 'Contains Duplicate',
        youtubeLink: 'https://www.youtube.com/watch?v=3OamzN90kPg',
        leetcodeLink: 'https://leetcode.com/problems/contains-duplicate/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Valid Anagram',
        youtubeLink: 'https://www.youtube.com/watch?v=9UtInBqnCgY',
        leetcodeLink: 'https://leetcode.com/problems/valid-anagram/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 2,
      },
      {
        title: 'Two Sum',
        youtubeLink: 'https://www.youtube.com/watch?v=KLlXCFG5TnA',
        leetcodeLink: 'https://leetcode.com/problems/two-sum/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 3,
      },
      {
        title: 'Group Anagrams',
        youtubeLink: 'https://www.youtube.com/watch?v=vzdNOK2jbB0',
        leetcodeLink: 'https://leetcode.com/problems/group-anagrams/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 4,
      },
      {
        title: 'Top K Frequent Elements',
        youtubeLink: 'https://www.youtube.com/watch?v=YPTqKIgVk-k',
        leetcodeLink: 'https://leetcode.com/problems/top-k-frequent-elements/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 5,
      },
    ],
  },
  {
    title: 'Two Pointers',
    description: 'Efficient array traversal using two pointer technique',
    order: 2,
    problems: [
      {
        title: 'Valid Palindrome',
        youtubeLink: 'https://www.youtube.com/watch?v=jJXJ8knr-QM',
        leetcodeLink: 'https://leetcode.com/problems/valid-palindrome/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Two Sum II',
        youtubeLink: 'https://www.youtube.com/watch?v=cQ1Oz4ckceM',
        leetcodeLink: 'https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 2,
      },
      {
        title: '3Sum',
        youtubeLink: 'https://www.youtube.com/watch?v=TeoS8lKq4E8',
        leetcodeLink: 'https://leetcode.com/problems/3sum/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Container With Most Water',
        youtubeLink: 'https://www.youtube.com/watch?v=Uui10BwEG-k',
        leetcodeLink: 'https://leetcode.com/problems/container-with-most-water/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 4,
      },
    ],
  },
  {
    title: 'Sliding Window',
    description: 'Optimize subarray/substring problems with sliding window',
    order: 3,
    problems: [
      {
        title: 'Best Time to Buy and Sell Stock',
        youtubeLink: 'https://www.youtube.com/watch?v=1pkOgXD63yU',
        leetcodeLink: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Longest Substring Without Repeating Characters',
        youtubeLink: 'https://www.youtube.com/watch?v=wiGpQwNHdRk',
        leetcodeLink: 'https://leetcode.com/problems/longest-substring-without-repeating-characters/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 2,
      },
      {
        title: 'Longest Repeating Character Replacement',
        youtubeLink: 'https://www.youtube.com/watch?v=gqXOh1Hi6ak',
        leetcodeLink: 'https://leetcode.com/problems/longest-repeating-character-replacement/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Minimum Window Substring',
        youtubeLink: 'https://www.youtube.com/watch?v=HAA8mgxlov8',
        leetcodeLink: 'https://leetcode.com/problems/minimum-window-substring/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
  {
    title: 'Stack',
    description: 'LIFO data structure for parsing and monotonic problems',
    order: 4,
    problems: [
      {
        title: 'Valid Parentheses',
        youtubeLink: 'https://www.youtube.com/watch?v=WTzjTskDFMg',
        leetcodeLink: 'https://leetcode.com/problems/valid-parentheses/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Min Stack',
        youtubeLink: 'https://www.youtube.com/watch?v=qkLl7nAwDPo',
        leetcodeLink: 'https://leetcode.com/problems/min-stack/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 2,
      },
      {
        title: 'Evaluate Reverse Polish Notation',
        youtubeLink: 'https://www.youtube.com/watch?v=iuo_CHHfQso',
        leetcodeLink: 'https://leetcode.com/problems/evaluate-reverse-polish-notation/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Largest Rectangle in Histogram',
        youtubeLink: 'https://www.youtube.com/watch?v=zx5Sw9130L0',
        leetcodeLink: 'https://leetcode.com/problems/largest-rectangle-in-histogram/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
  {
    title: 'Binary Search',
    description: 'Divide and conquer search on sorted data',
    order: 5,
    problems: [
      {
        title: 'Binary Search',
        youtubeLink: 'https://www.youtube.com/watch?v=s4DPM8ct1pU',
        leetcodeLink: 'https://leetcode.com/problems/binary-search/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Search a 2D Matrix',
        youtubeLink: 'https://www.youtube.com/watch?v=Ber2pi2C0j0',
        leetcodeLink: 'https://leetcode.com/problems/search-a-2d-matrix/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 2,
      },
      {
        title: 'Koko Eating Bananas',
        youtubeLink: 'https://www.youtube.com/watch?v=U05MwCtEj74',
        leetcodeLink: 'https://leetcode.com/problems/koko-eating-bananas/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Median of Two Sorted Arrays',
        youtubeLink: 'https://www.youtube.com/watch?v=q6IEA26hvXc',
        leetcodeLink: 'https://leetcode.com/problems/median-of-two-sorted-arrays/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
  {
    title: 'Linked List',
    description: 'Pointer manipulation and list traversal patterns',
    order: 6,
    problems: [
      {
        title: 'Reverse Linked List',
        youtubeLink: 'https://www.youtube.com/watch?v=G0_I-ZF0S78',
        leetcodeLink: 'https://leetcode.com/problems/reverse-linked-list/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Merge Two Sorted Lists',
        youtubeLink: 'https://www.youtube.com/watch?v=XIdigk956u0',
        leetcodeLink: 'https://leetcode.com/problems/merge-two-sorted-lists/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 2,
      },
      {
        title: 'Reorder List',
        youtubeLink: 'https://www.youtube.com/watch?v=S5bfdUTrTl0',
        leetcodeLink: 'https://leetcode.com/problems/reorder-list/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Merge K Sorted Lists',
        youtubeLink: 'https://www.youtube.com/watch?v=q5a5OiGbT6Q',
        leetcodeLink: 'https://leetcode.com/problems/merge-k-sorted-lists/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
  {
    title: 'Trees',
    description: 'Binary trees, BST, and tree traversals',
    order: 7,
    problems: [
      {
        title: 'Invert Binary Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=OnSn2XEQ4Pk',
        leetcodeLink: 'https://leetcode.com/problems/invert-binary-tree/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'Maximum Depth of Binary Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=hTM3khIaycQ',
        leetcodeLink: 'https://leetcode.com/problems/maximum-depth-of-binary-tree/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 2,
      },
      {
        title: 'Validate Binary Search Tree',
        youtubeLink: 'https://www.youtube.com/watch?v=s6ATEbzHzCs',
        leetcodeLink: 'https://leetcode.com/problems/validate-binary-search-tree/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Binary Tree Maximum Path Sum',
        youtubeLink: 'https://www.youtube.com/watch?v=Hr5c-yda_QI',
        leetcodeLink: 'https://leetcode.com/problems/binary-tree-maximum-path-sum/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
  {
    title: 'Graphs',
    description: 'BFS, DFS, and graph traversal algorithms',
    order: 8,
    problems: [
      {
        title: 'Number of Islands',
        youtubeLink: 'https://www.youtube.com/watch?v=pV2kpY7ryyw',
        leetcodeLink: 'https://leetcode.com/problems/number-of-islands/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 1,
      },
      {
        title: 'Clone Graph',
        youtubeLink: 'https://www.youtube.com/watch?v=5H-NFOMm3Cs',
        leetcodeLink: 'https://leetcode.com/problems/clone-graph/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 2,
      },
      {
        title: 'Pacific Atlantic Water Flow',
        youtubeLink: 'https://www.youtube.com/watch?v=s-VkcjHqkGI',
        leetcodeLink: 'https://leetcode.com/problems/pacific-atlantic-water-flow/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Word Ladder',
        youtubeLink: 'https://www.youtube.com/watch?v=h9iTnU3b43Q',
        leetcodeLink: 'https://leetcode.com/problems/word-ladder/',
        codeforcesLink: 'https://codeforces.com/problemset/problem/474/D',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
  {
    title: 'Dynamic Programming',
    description: 'Optimal substructure and memoization techniques',
    order: 9,
    problems: [
      {
        title: 'Climbing Stairs',
        youtubeLink: 'https://www.youtube.com/watch?v=Y0lTfbGuqYo',
        leetcodeLink: 'https://leetcode.com/problems/climbing-stairs/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Easy',
        order: 1,
      },
      {
        title: 'House Robber',
        youtubeLink: 'https://www.youtube.com/watch?v=73r3KWiEvyk',
        leetcodeLink: 'https://leetcode.com/problems/house-robber/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 2,
      },
      {
        title: 'Longest Increasing Subsequence',
        youtubeLink: 'https://www.youtube.com/watch?v=cjWnEN0wdok',
        leetcodeLink: 'https://leetcode.com/problems/longest-increasing-subsequence/',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Medium',
        order: 3,
      },
      {
        title: 'Edit Distance',
        youtubeLink: 'https://www.youtube.com/watch?v=XYi2-LBzmOY',
        leetcodeLink: 'https://leetcode.com/problems/edit-distance/',
        codeforcesLink: 'https://codeforces.com/problemset/problem/670/D2',
        articleLink: 'https://neetcode.io/roadmap',
        level: 'Tough',
        order: 4,
      },
    ],
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await Chapter.deleteMany({});
    await Chapter.insertMany(chapters);
    console.log(`Seeded ${chapters.length} chapters with DSA problems`);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
