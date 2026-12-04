export interface EpisodeQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const EPISODE_QUIZZES: Record<string, EpisodeQuiz> = {
  "blog-01-what-is-version-control-git-vs-github": {
    question: "গিট (Git) এবং গিটহাব (GitHub)-এর মধ্যে মূল পার্থক্য কোনটি?",
    options: [
      "দুটোই একই সফটওয়্যার, শুধু নাম আলাদা",
      "গিট হলো লোকাল ভার্সন কন্ট্রোল সফটওয়্যার, আর গিটহাব হলো অনলাইন ক্লাউড হোস্টিং প্ল্যাটফর্ম",
      "গিটহাব শুধু অফলাইনে কাজ করে আর গিট শুধু ব্রাউজারে চলে",
      "গিট দিয়ে শুধু HTML ফাইল সেভ করা যায়",
    ],
    correctIndex: 1,
    explanation:
      "গিট আপনার নিজের কম্পিউটারে পরিবর্তনের হিস্ট্রি ট্র্যাক করে, আর গিটহাব সেই রিপোজিটরি অনলাইনে হোস্ট ও শেয়ার করতে সাহায্য করে।",
  },
  "blog-02-git-installation-terminal-and-config": {
    question:
      "গিট সেটআপের পর পুরো কম্পিউটারের সব প্রোজেক্টের জন্য নাম ও ইমেইল একবারে সেট করতে কোন ফ্ল্যাগ ব্যবহার করা হয়?",
    options: ["--local", "--global", "--system", "--init"],
    correctIndex: 1,
    explanation:
      "`git config --global user.name` এবং `user.email` ব্যবহার করলে সব প্রোজেক্টের জন্য একবারেই পরিচয় সেট হয়ে যায়।",
  },
  "blog-03-git-architecture-staging-and-commit": {
    question:
      "ভুল করে `git add` দিয়ে কোনো ফাইল স্টেজিং এরিয়ায় পাঠালে, কোড না মুছে সেটি স্টেজ থেকে নামানোর কমান্ড কোনটি?",
    options: [
      "git delete --staged <file>",
      "git restore --staged <file>",
      "git reset --hard",
      "git clean -f",
    ],
    correctIndex: 1,
    explanation:
      "`git restore --staged <file>` ফাইলটিকে স্টেজিং এরিয়া থেকে নামিয়ে আনে এবং আপনার লেখা কোড অক্ষত রাখে।",
  },
  "blog-04-git-head-history-and-undo": {
    question:
      "কোড গিটহাবে পুশ করার পর টিমের শেয়ার্ড ব্রাঞ্চে কোনো ভুল কমিটের প্রভাব নিরাপদে বাতিল করতে কোন কমান্ড ব্যবহার করা উচিত?",
    options: ["git reset --hard", "git delete", "git revert", "git amend"],
    correctIndex: 2,
    explanation:
      "`git revert` পুরোনো ইতিহাস না মুছে উল্টো পরিবর্তনের একটি নতুন নিরাপদ কমিট তৈরি করে।",
  },
  "blog-05-remote-ssh-push-pull-clone-vscode": {
    question:
      "গিটহাবে SSH Key সেটআপের পর `~/.ssh/` ফোল্ডারের কোন ফাইলটি গিটহাবে (তালা হিসেবে) পেস্ট করতে হয়?",
    options: [
      "id_ed25519 (Private Key)",
      "id_ed25519.pub (Public Key)",
      "known_hosts",
      ".gitconfig",
    ],
    correctIndex: 1,
    explanation:
      "সবসময় `id_ed25519.pub` (পাবলিক কী) গিটহাবে যোগ করতে হয়; প্রাইভেট কী (`id_ed25519`) কখনো শেয়ার করতে হয় না।",
  },
  "blog-06-gitignore-markdown-and-git-aliases": {
    question:
      "প্রোজেক্টের `.env` এবং `node_modules/` ফোল্ডার গিটহাবে পুশ হওয়া থেকে আটকাতে কোন ফাইল ব্যবহার করা হয়?",
    options: [".gitkeep", ".gitignore", "README.md", "package.json"],
    correctIndex: 1,
    explanation:
      "`.gitignore` ফাইলে যে ফাইল বা ফোল্ডারের নাম লেখা থাকে, গিট সেগুলোকে ট্র্যাক করা থেকে উপেক্ষা করে।",
  },
  "blog-07-branching-merging-2way-3way": {
    question:
      "নতুন একটি ব্রাঞ্চ তৈরি করে সাথে সাথে সেই ব্রাঞ্চে সুইচ করার আধুনিক কমান্ড কোনটি?",
    options: [
      "git branch move",
      "git switch -c feature-darkmode",
      "git merge --new",
      "git push -b feature-darkmode",
    ],
    correctIndex: 1,
    explanation:
      "`git switch -c <branch-name>` দিয়ে একবারেই নতুন ব্রাঞ্চ তৈরি ও তাতে সুইচ করা যায়।",
  },
  "blog-08-merge-conflict-resolution": {
    question:
      "মার্জ কনফ্লিক্ট সমাধান করার সময় কনফ্লিক্ট বাতিল করে মার্জের আগের অবস্থায় ফিরে যাওয়ার কমান্ড কোনটি?",
    options: [
      "git merge --abort",
      "git conflict --undo",
      "git restore --all",
      "git reset --soft",
    ],
    correctIndex: 0,
    explanation:
      "`git merge --abort` চালালে মার্জ প্রক্রিয়া বাতিল হয়ে প্রোজেক্ট আগের শান্ত অবস্থায় ফিরে আসে।",
  },
  "blog-09-collaboration-pull-requests-and-issues": {
    question:
      "টিম প্রোজেক্টে আপনার আলাদা ব্রাঞ্চের কাজ কোড রিভিউয়ের জন্য `main` ব্রাঞ্চে নেওয়ার আবেদনকে গিটহাবে কী বলে?",
    options: [
      "Git Clone",
      "Pull Request (PR)",
      "Git Stash",
      "Git Alias",
    ],
    correctIndex: 1,
    explanation:
      "টিমমেটদের কোড রিভিউ ও অ্যাপ্রুভালের মাধ্যমে ব্রাঞ্চ মার্জ করার আবেদনপত্রকে Pull Request (PR) বলা হয়।",
  },
  "blog-10-open-source-fork-clone-and-contribution": {
    question:
      "অন্যের পাবলিক ওপেন-সোর্স রিপোজিটরির একটি কপি সরাসরি নিজের গিটহাব অ্যাকাউন্টে নেওয়াকে কী বলে?",
    options: ["Clone", "Fork", "Merge", "Fetch"],
    correctIndex: 1,
    explanation:
      "গিটহাবে অন্যের রিপোজিটরি থেকে নিজের গিটহাব অ্যাকাউন্টে কপি নেওয়াকে Fork বলে, আর সেখান থেকে ল্যাপটপে নামানোকে Clone বলে।",
  },
  "blog-11-github-pages-free-website-hosting": {
    question:
      "গিটহাব পেজেস (GitHub Pages)-এ স্ট্যাটিক ওয়েবসাইট লাইভ করতে প্রোজেক্টের রুট ফোল্ডারে মূল HTML ফাইলটির নাম কী হতে হয়?",
    options: ["home.html", "main.html", "index.html", "app.html"],
    correctIndex: 2,
    explanation:
      "গিটহাব পেজেস সবসময় রুট ফোল্ডারে ছোট হাতের `index.html` ফাইলটিকেই মূল পেজ হিসেবে খুঁজে নেয়।",
  },
  "blog-12-complete-cheatsheet-and-uiu-seminar-lab": {
    question:
      "আপনার গিটহাব প্রোফাইলের একদম ওপরে সুন্দর বায়ো ও স্কিল ব্যাজ দেখানোর জন্য কোন নামের রিপোজিটরি তৈরি করতে হয়?",
    options: [
      "my-profile",
      "আপনার গিটহাব ইউজারনেমের হুবহু একই নামে (username/username)",
      "portfolio-readme",
      "about-me",
    ],
    correctIndex: 1,
    explanation:
      "আপনার গিটহাব ইউজারনেমের হুবহু একই নামে একটি পাবলিক রিপোজিটরি খুলে `README.md` রাখলে সেটি প্রোফাইল স্পেশাল ব্যাজ হিসেবে দেখায়।",
  },
};
