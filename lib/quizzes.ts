export interface EpisodeQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EPISODE_QUIZZES: Record<string, EpisodeQuiz> = {
  "git-github-part-01-intro": {
    question: "Git এবং GitHub-এর মধ্যে মূল পার্থক্য কোনটি?",
    options: [
      "দুটোই একই সফটওয়্যার, শুধু নাম আলাদা",
      "Git হলো লোকাল ভার্শন কন্ট্রোল টুল, আর GitHub হলো অনলাইন হোস্টিং প্ল্যাটফর্ম",
      "GitHub শুধু অফলাইনে কাজ করে আর Git শুধু ব্রাউজারে চলে",
      "Git দিয়ে শুধু HTML ফাইল সেভ করা যায়",
    ],
    correctIndex: 1,
    explanation:
      "Git তোমার নিজের কম্পিউটারে পরিবর্তনের হিস্ট্রি ট্র্যাক করে, আর GitHub সেই রিপোজিটরি ক্লাউডে হোস্ট ও শেয়ার করতে সাহায্য করে।",
  },
  "git-github-part-02-install-first-repo": {
    question:
      "একটি সাধারণ ফোল্ডারকে নতুন Git রিপোজিটরিতে রূপান্তর করতে কোন কমান্ড ব্যবহার করা হয়?",
    options: ["git start", "git create", "git init", "git clone"],
    correctIndex: 2,
    explanation:
      "`git init` কমান্ডটি ফোল্ডারের ভেতরে একটি .git ডিরেক্টরি তৈরি করে রিপোজিটরি শুরু করে।",
  },
  "git-github-part-03-github-ssh-remote": {
    question:
      "GitHub-এ SSH Key কানেকশন সঠিকভাবে কাজ করছে কি না যাচাই করতে কোন কমান্ড চালানো হয়?",
    options: [
      "ssh -T git@github.com",
      "git check ssh",
      "git remote verify",
      "ssh-keygen --test",
    ],
    correctIndex: 0,
    explanation:
      "`ssh -T git@github.com` চালালে GitHub থেকে সফল অথেনটিকেশন মেসেজ পাওয়া যায়।",
  },
  "git-github-part-04-branching-merging": {
    question:
      "নতুন একটি ব্রাঞ্চ তৈরি করে সাথে সাথে সেই ব্রাঞ্চে সুইচ করার আধুনিক কমান্ড কোনটি?",
    options: [
      "git branch move",
      "git switch -c feat/new-ui",
      "git merge --new",
      "git push -b feat/new-ui",
    ],
    correctIndex: 1,
    explanation:
      "`git switch -c <branch-name>` দিয়ে একবারেই নতুন ব্রাঞ্চ তৈরি ও সুইচ করা যায়।",
  },
  "git-github-part-05-merge-conflict-history": {
    question:
      "টিমের শেয়ার করা ব্রাঞ্চে কোনো ভুল commit-এর প্রভাব নিরাপদে বাতিল করতে কোন কমান্ড ব্যবহার করা উচিত?",
    options: ["git reset --hard", "git delete", "git revert", "git clean -f"],
    correctIndex: 2,
    explanation:
      "`git revert` পুরোনো হিস্ট্রি না মুছে উল্টো পরিবর্তনের একটি নতুন নিরাপদ commit তৈরি করে।",
  },
  "git-github-part-06-open-source-pr-review": {
    question:
      "অন্যের Open Source রিপোজিটরিতে কন্ট্রিবিউট করার প্রথম ধাপ হিসেবে নিজের অ্যাকাউন্টে কপি নেওয়াকে কী বলে?",
    options: ["Fork", "Merge", "Stash", "Rebase"],
    correctIndex: 0,
    explanation:
      "মূল রিপোজিটরি থেকে নিজের GitHub অ্যাকাউন্টে একটি স্বাধীন কপি তৈরি করাকে Fork বলে।",
  },
  "git-github-part-07-gitignore-readme-pages": {
    question:
      "প্রজেক্টের `node_modules/` এবং `.env` ফাইল GitHub-এ push হওয়া থেকে আটকাতে কোন ফাইল ব্যবহার করা হয়?",
    options: [".gitkeep", ".gitignore", "README.md", "package.json"],
    correctIndex: 1,
    explanation:
      "`.gitignore` ফাইলে যে ফোল্ডার বা ফাইলের নাম লেখা থাকে, Git সেগুলোকে ট্র্যাক করে না।",
  },
};
