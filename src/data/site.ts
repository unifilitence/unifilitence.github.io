export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  repoUrl: string;
  status: string;
}

export interface FriendItem {
  name: string;
  handle: string;
  siteTitle: string;
  siteUrl: string;
  githubUrl: string;
  avatarUrl: string;
  relationTag: string;
  note: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  date: string;
  caption: string;
  /** 如要换自己的照片，放到 public/gallery/xxx.jpg 后填写 "/gallery/xxx.jpg" */
  image?: string;
  accent: 'amber' | 'slate' | 'moss' | 'night';
  motif: 'grid' | 'lamp' | 'horizon' | 'card';
}

export const SITE = {
  word: 'unifilitence',
  phonetic: '/ˌjuːnɪˈfɪlɪtəns/',
  siteTitle: '被窝观测站',
  siteSubtitle: 'Bedside Observatory · Unifilitence',
  ownerName: 'unifilitence',
  githubUrl: 'https://github.com/unifilitence',
  description:
    '一个自造词的私人观测站：记录深夜被窝里的游戏碎片、AI 模型观察、用 AI 折腾的小工具，以及一起玩的朋友。',
  lexicon: {
    entryNo: 'NO. 001',
    pos: 'n. · 自造词',
    etymology:
      '词源：多年前给游戏账号随手造的词——从 universe（宇宙）的广袤出发，隐约带着 infinite（无限）的味道，再顺手贴了个名词词尾 -ence。',
    definitions: [
      '名字听起来像浩瀚宇宙，现实里最舒服的地方却是一张暖烘烘的被窝。',
      '在被窝里打卫戍协议、追 AI 模型动态、顺手用 AI 造点小工具的私人观测站。',
    ],
  },
  now: [
    { label: '当前坐标', value: '被窝 · 暖灯模式' },
    { label: '最近上头', value: '明日方舟 · 卫戍协议' },
    { label: '持续关注', value: 'AI 模型前沿 & AI 编程' },
    { label: '经验值', value: '用 AI 写代码 3 个月+' },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'LAB-01',
    name: 'dsh-notify-say',
    tagline: '会开口说话的 DSH 桌面语音通知插件',
    description:
      '最早官方还没有桌面壳，先自己让 AI 写了桌面壳并把语音通知整合进去；后来官方桌面壳上线，为了保留这个习惯又重新做成适配插件。主要在 DSH 里配合 DeepSeek V4.1 Flash（也混用过 GLM 5.3 Flash 等）完成。',
    tags: ['DSH 插件', 'TTS / VOICEVOX', 'DeepSeek V4.1 Flash'],
    repoUrl: 'https://github.com/unifilitence/dsh-notify-say',
    status: '公开维护中',
  },
  {
    id: 'LAB-02',
    name: 'dsh-light-guard',
    tagline: '零轮询性能护航与会话冷归档',
    description:
      '最近觉得 DSH 用久了越来越卡，干脆让 AI 顺藤摸瓜排查原因后动工的小工具：零轮询负担、支持可逆会话冷归档与存储体检，刚起步还在持续迭代中。',
    tags: ['DSH 插件', '性能排查', '冷归档'],
    repoUrl: 'https://github.com/unifilitence/dsh-light-guard',
    status: '持续施工中',
  },
  {
    id: 'LAB-03',
    name: '卫戍协议 · 新六维评价',
    tagline: '明日方舟卫戍协议横向对比雷达图网页',
    description:
      '和朋友狂肝卫戍协议时，觉得官方六维只会越打越高、没法横向比较，于是做了这个纯本地截图识别的在线网页——归一化算出可对比的「新六维」雷达图，还支持好友叠图 PK。',
    tags: ['明日方舟', '卫戍协议', '在线网页'],
    repoUrl: 'https://stronghold-sixdim.pages.dev',
    status: '在线可用',
  },
];

export const FRIENDS: FriendItem[] = [
  {
    name: 'Akejyo',
    handle: '@Akejyo',
    siteTitle: 'Field — Northline',
    siteUrl: 'https://akejyo.github.io/',
    githubUrl: 'https://github.com/Akejyo',
    avatarUrl: 'https://github.com/Akejyo.png?size=160',
    relationTag: '高中同学 · 黑环老ass',
    note: '高中同学、跨时差玩伴兼“黑环老ass”一枚。一起打瓦，一起黑环，一起通关过钓鱼小游戏，这两周还一起打卫戍熬到凌晨四五点——卡西米尔胜率高达 90%，有开桂的嫌疑。他的个人站是 Field — Northline，欢迎去串门！',
  },
];

export const GALLERY: GalleryItem[] = [
  {
    id: 'ARC-01',
    title: '卫戍协议 · 新六维评估卡',
    category: '游戏碎片 · 作品联动',
    date: '2026.11',
    caption: '用自己做的「卫戍协议新六维评价」网页生成的战绩评估卡（93.4 · EX 卫戍宗师，盟约理解 101.4 ★）。点击图片可查看高清原图。',
    image: '/gallery/stronghold-sixdim-card.png',
    accent: 'amber',
    motif: 'grid',
  },
];
