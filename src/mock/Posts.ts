// ExpenseFlow Explore mock feed (development/testing only).
// Photos: https://picsum.photos/ (Unsplash image license: https://unsplash.com/license).
// Avatars: DiceBear Open Peeps, CC0; public API is for non-commercial use.
// https://www.dicebear.com/licenses/ | https://www.dicebear.com/integrations/http-api
// All names and posts are fictional. Seeded placeholder photos are not caption-specific.
// If you already have a Post type, replace this interface with the appropriate import.

export interface Post {
  id: string;
  user: {
    name: string;
    avatarUrl: string;
  };
  createdAt: string;
  imageUrl: string;
  caption: string;
}

export const mockPosts: Post[] = [
  {
    id: "post-001",
    user: {
      name: "Rahul Sharma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rahul%20Sharma&size=150"
    },
    createdAt: "2026-12-05T07:15:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-001/800/800.webp",
    caption: "Starting the day with a fresh perspective and a little gratitude."
  },
  {
    id: "post-002",
    user: {
      name: "Priya Verma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Priya%20Verma&size=150"
    },
    createdAt: "2026-12-05T04:22:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-002/800/800.webp",
    caption: "Small savings today, bigger possibilities tomorrow."
  },
  {
    id: "post-003",
    user: {
      name: "Arjun Mehta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Arjun%20Mehta&size=150"
    },
    createdAt: "2026-12-05T01:29:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-003/800/800.webp",
    caption: "A little progress is still progress."
  },
  {
    id: "post-004",
    user: {
      name: "Sneha Kapoor",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Sneha%20Kapoor&size=150"
    },
    createdAt: "2026-12-04T22:36:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-004/800/800.webp",
    caption: "Making room in my budget for the things that matter."
  },
  {
    id: "post-005",
    user: {
      name: "Rohan Das",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rohan%20Das&size=150"
    },
    createdAt: "2026-12-04T19:43:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-005/800/800.webp",
    caption: "Some moments are worth slowing down for."
  },
  {
    id: "post-006",
    user: {
      name: "Ananya Roy",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Ananya%20Roy&size=150"
    },
    createdAt: "2026-12-04T16:50:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-006/800/800.webp",
    caption: "Learning to enjoy more without spending more."
  },
  {
    id: "post-007",
    user: {
      name: "Vikram Singh",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Vikram%20Singh&size=150"
    },
    createdAt: "2026-12-04T13:57:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-007/800/800.webp",
    caption: "Another day, another reason to be grateful."
  },
  {
    id: "post-008",
    user: {
      name: "Ishita Sen",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Ishita%20Sen&size=150"
    },
    createdAt: "2026-12-04T11:04:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-008/800/800.webp",
    caption: "Taking a break from the usual routine."
  },
  {
    id: "post-009",
    user: {
      name: "Karan Patel",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Karan%20Patel&size=150"
    },
    createdAt: "2026-12-04T08:11:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-009/800/800.webp",
    caption: "My reminder to choose experiences over things."
  },
  {
    id: "post-010",
    user: {
      name: "Neha Gupta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Neha%20Gupta&size=150"
    },
    createdAt: "2026-12-04T05:18:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-010/800/800.webp",
    caption: "Keeping life simple, one day at a time."
  },
  {
    id: "post-011",
    user: {
      name: "Aditya Rao",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Aditya%20Rao&size=150"
    },
    createdAt: "2026-12-04T02:25:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-011/800/800.webp",
    caption: "This week is all about mindful spending."
  },
  {
    id: "post-012",
    user: {
      name: "Meera Joshi",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Meera%20Joshi&size=150"
    },
    createdAt: "2026-12-03T23:32:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-012/800/800.webp",
    caption: "Collecting memories instead of unnecessary purchases."
  },
  {
    id: "post-013",
    user: {
      name: "Aman Thapa",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Aman%20Thapa&size=150"
    },
    createdAt: "2026-12-03T20:39:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-013/800/800.webp",
    caption: "Finding balance between saving and living."
  },
  {
    id: "post-014",
    user: {
      name: "Diya Shah",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Diya%20Shah&size=150"
    },
    createdAt: "2026-12-03T17:46:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-014/800/800.webp",
    caption: "A small reminder that happiness does not need a big budget."
  },
  {
    id: "post-015",
    user: {
      name: "Siddharth Bose",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Siddharth%20Bose&size=150"
    },
    createdAt: "2026-12-03T14:53:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-015/800/800.webp",
    caption: "Good moments deserve a little space in the day."
  },
  {
    id: "post-016",
    user: {
      name: "Rahul Sharma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rahul%20Sharma&size=150"
    },
    createdAt: "2026-12-03T12:00:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-016/800/800.webp",
    caption: "Checking in with my goals and celebrating the small wins."
  },
  {
    id: "post-017",
    user: {
      name: "Priya Verma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Priya%20Verma&size=150"
    },
    createdAt: "2026-12-03T09:07:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-017/800/800.webp",
    caption: "Less impulse spending, more intentional choices."
  },
  {
    id: "post-018",
    user: {
      name: "Arjun Mehta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Arjun%20Mehta&size=150"
    },
    createdAt: "2026-12-03T06:14:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-018/800/800.webp",
    caption: "Every day is a chance to start again."
  },
  {
    id: "post-019",
    user: {
      name: "Sneha Kapoor",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Sneha%20Kapoor&size=150"
    },
    createdAt: "2026-12-03T03:21:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-019/800/800.webp",
    caption: "Enjoying the little things without overthinking."
  },
  {
    id: "post-020",
    user: {
      name: "Rohan Das",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rohan%20Das&size=150"
    },
    createdAt: "2026-12-03T00:28:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-020/800/800.webp",
    caption: "One step closer to my savings goal."
  },
  {
    id: "post-021",
    user: {
      name: "Ananya Roy",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Ananya%20Roy&size=150"
    },
    createdAt: "2026-12-02T21:35:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-021/800/800.webp",
    caption: "Weekend mood: keeping things simple."
  },
  {
    id: "post-022",
    user: {
      name: "Vikram Singh",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Vikram%20Singh&size=150"
    },
    createdAt: "2026-12-02T18:42:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-022/800/800.webp",
    caption: "Trying to make better habits stick."
  },
  {
    id: "post-023",
    user: {
      name: "Ishita Sen",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Ishita%20Sen&size=150"
    },
    createdAt: "2026-12-02T15:49:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-023/800/800.webp",
    caption: "A moment to pause and appreciate the journey."
  },
  {
    id: "post-024",
    user: {
      name: "Karan Patel",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Karan%20Patel&size=150"
    },
    createdAt: "2026-12-02T12:56:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-024/800/800.webp",
    caption: "Budgeting is helping me make time for what I enjoy."
  },
  {
    id: "post-025",
    user: {
      name: "Neha Gupta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Neha%20Gupta&size=150"
    },
    createdAt: "2026-12-02T10:03:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-025/800/800.webp",
    caption: "Making the most of what I already have."
  },
  {
    id: "post-026",
    user: {
      name: "Aditya Rao",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Aditya%20Rao&size=150"
    },
    createdAt: "2026-12-02T07:10:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-026/800/800.webp",
    caption: "Learning that enough can be a beautiful thing."
  },
  {
    id: "post-027",
    user: {
      name: "Meera Joshi",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Meera%20Joshi&size=150"
    },
    createdAt: "2026-12-02T04:17:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-027/800/800.webp",
    caption: "Not every good day needs an expensive plan."
  },
  {
    id: "post-028",
    user: {
      name: "Aman Thapa",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Aman%20Thapa&size=150"
    },
    createdAt: "2026-12-02T01:24:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-028/800/800.webp",
    caption: "Slow progress is better than standing still."
  },
  {
    id: "post-029",
    user: {
      name: "Diya Shah",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Diya%20Shah&size=150"
    },
    createdAt: "2026-12-01T22:31:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-029/800/800.webp",
    caption: "A reminder to take care of myself and my finances."
  },
  {
    id: "post-030",
    user: {
      name: "Siddharth Bose",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Siddharth%20Bose&size=150"
    },
    createdAt: "2026-12-01T19:38:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-030/800/800.webp",
    caption: "Finding inspiration in everyday moments."
  },
  {
    id: "post-031",
    user: {
      name: "Rahul Sharma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rahul%20Sharma&size=150"
    },
    createdAt: "2026-12-01T16:45:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-031/800/800.webp",
    caption: "Sticking to my budget feels easier with practice."
  },
  {
    id: "post-032",
    user: {
      name: "Priya Verma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Priya%20Verma&size=150"
    },
    createdAt: "2026-12-01T13:52:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-032/800/800.webp",
    caption: "Good habits are built one day at a time."
  },
  {
    id: "post-033",
    user: {
      name: "Arjun Mehta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Arjun%20Mehta&size=150"
    },
    createdAt: "2026-12-01T10:59:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-033/800/800.webp",
    caption: "Planning ahead so I can enjoy the present."
  },
  {
    id: "post-034",
    user: {
      name: "Sneha Kapoor",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Sneha%20Kapoor&size=150"
    },
    createdAt: "2026-12-01T08:06:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-034/800/800.webp",
    caption: "Giving myself permission to enjoy the little things."
  },
  {
    id: "post-035",
    user: {
      name: "Rohan Das",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rohan%20Das&size=150"
    },
    createdAt: "2026-12-01T05:13:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-035/800/800.webp",
    caption: "A fresh start and a clear mind."
  },
  {
    id: "post-036",
    user: {
      name: "Ananya Roy",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Ananya%20Roy&size=150"
    },
    createdAt: "2026-12-01T02:20:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-036/800/800.webp",
    caption: "More meaningful experiences, fewer unnecessary expenses."
  },
  {
    id: "post-037",
    user: {
      name: "Vikram Singh",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Vikram%20Singh&size=150"
    },
    createdAt: "2026-11-30T23:27:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-037/800/800.webp",
    caption: "Keeping track of my spending and my blessings."
  },
  {
    id: "post-038",
    user: {
      name: "Ishita Sen",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Ishita%20Sen&size=150"
    },
    createdAt: "2026-11-30T20:34:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-038/800/800.webp",
    caption: "Enjoying a quiet moment in a busy week."
  },
  {
    id: "post-039",
    user: {
      name: "Karan Patel",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Karan%20Patel&size=150"
    },
    createdAt: "2026-11-30T17:41:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-039/800/800.webp",
    caption: "Saving a little extra for my next adventure."
  },
  {
    id: "post-040",
    user: {
      name: "Neha Gupta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Neha%20Gupta&size=150"
    },
    createdAt: "2026-11-30T14:48:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-040/800/800.webp",
    caption: "The best part of today was simply being present."
  },
  {
    id: "post-041",
    user: {
      name: "Aditya Rao",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Aditya%20Rao&size=150"
    },
    createdAt: "2026-11-30T11:55:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-041/800/800.webp",
    caption: "Building a life I do not need a vacation from."
  },
  {
    id: "post-042",
    user: {
      name: "Meera Joshi",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Meera%20Joshi&size=150"
    },
    createdAt: "2026-11-30T09:02:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-042/800/800.webp",
    caption: "Some days are about rest, not productivity."
  },
  {
    id: "post-043",
    user: {
      name: "Aman Thapa",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Aman%20Thapa&size=150"
    },
    createdAt: "2026-11-30T06:09:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-043/800/800.webp",
    caption: "Taking my financial goals one step at a time."
  },
  {
    id: "post-044",
    user: {
      name: "Diya Shah",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Diya%20Shah&size=150"
    },
    createdAt: "2026-11-30T03:16:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-044/800/800.webp",
    caption: "A little consistency goes a long way."
  },
  {
    id: "post-045",
    user: {
      name: "Siddharth Bose",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Siddharth%20Bose&size=150"
    },
    createdAt: "2026-11-30T00:23:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-045/800/800.webp",
    caption: "Making memories without breaking the bank."
  },
  {
    id: "post-046",
    user: {
      name: "Rahul Sharma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rahul%20Sharma&size=150"
    },
    createdAt: "2026-11-29T21:30:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-046/800/800.webp",
    caption: "Every small decision adds up over time."
  },
  {
    id: "post-047",
    user: {
      name: "Priya Verma",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Priya%20Verma&size=150"
    },
    createdAt: "2026-11-29T18:37:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-047/800/800.webp",
    caption: "Today is a good day to reset and refocus."
  },
  {
    id: "post-048",
    user: {
      name: "Arjun Mehta",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Arjun%20Mehta&size=150"
    },
    createdAt: "2026-11-29T15:44:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-048/800/800.webp",
    caption: "Grateful for the simple joys of everyday life."
  },
  {
    id: "post-049",
    user: {
      name: "Sneha Kapoor",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Sneha%20Kapoor&size=150"
    },
    createdAt: "2026-11-29T12:51:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-049/800/800.webp",
    caption: "Keeping my priorities clear and my spending intentional."
  },
  {
    id: "post-050",
    user: {
      name: "Rohan Das",
      avatarUrl: "https://api.dicebear.com/9.x/open-peeps/png?seed=Rohan%20Das&size=150"
    },
    createdAt: "2026-11-29T09:58:00Z",
    imageUrl: "https://picsum.photos/seed/expenseflow-post-050/800/800.webp",
    caption: "Ending the week with a reminder to celebrate progress."
  }
];
