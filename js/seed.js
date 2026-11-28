export const OFFICIAL_SOURCES = Object.freeze([
  {
    id: "weibo-ding",
    group: "official",
    platform: "微博",
    label: "丁程鑫",
    note: "本人微博 · 最新动态",
    badge: "已认证",
    badgeKind: "verified",
    url: "https://m.weibo.cn/u/5781292544",
    copy: "https://m.weibo.cn/u/5781292544",
    copyKind: "url",
  },
  {
    id: "weibo-tnt",
    group: "official",
    platform: "微博",
    label: "时代少年团",
    note: "组合官方 · 团体物料",
    badge: "已认证",
    badgeKind: "verified",
    url: "https://m.weibo.cn/u/6620842908",
    copy: "https://m.weibo.cn/u/6620842908",
    copyKind: "url",
  },
  {
    id: "mango-ding",
    group: "works",
    platform: "芒果TV",
    label: "丁程鑫明星页",
    note: "简介 · 29 部作品",
    badge: "平台页",
    badgeKind: "platform",
    url: "https://so.mgtv.com/star?id=936217&lastp=so_result",
    copy: "https://so.mgtv.com/star?id=936217&lastp=so_result",
    copyKind: "url",
  },
  {
    id: "tencent-ding",
    group: "works",
    platform: "腾讯视频",
    label: "丁程鑫作品页",
    note: "搜索页 · 剧集与综艺",
    badge: "平台页",
    badgeKind: "platform",
    url: "https://v.qq.com/x/search/?q=%E4%B8%81%E7%A8%8B%E9%91%AB",
    copy: "https://v.qq.com/x/search/?q=%E4%B8%81%E7%A8%8B%E9%91%AB",
    copyKind: "url",
  },
  {
    id: "douban-ding",
    group: "works",
    platform: "豆瓣",
    label: "丁程鑫人物页",
    note: "作品年表 · 简介与相册",
    badge: "资料库",
    badgeKind: "platform",
    url: "https://m.douban.com/personage/27577171/",
    copy: "https://m.douban.com/personage/27577171/",
    copyKind: "url",
  },
  {
    id: "weibo-topic",
    group: "community",
    platform: "微博",
    label: "丁程鑫超话",
    note: "帖子 · 视频 · 签到",
    badge: "粉丝社区",
    badgeKind: "community",
    url: "https://weibo.com/p/100808856875e5774b28253fc94892335cd77c/super_index",
    copy: "https://weibo.com/p/100808856875e5774b28253fc94892335cd77c/super_index",
    copyKind: "url",
  }
]);

export const SEED = {
  version: 1,
  unlocked: false,
  introSeen: false,
  ticketCode: "0224",
  daughterName: "亲爱的女儿",
  letterTitle: "写给你的一封信",
  letterBody: "这是只为你一个人开的放映厅。\n\n你喜欢的丁程鑫，会在每一张片单里出现；你喜欢的角色，会在这里留下自己的座位。\n\n我没有办法让时间停住，但可以把你喜欢的东西，认真地收好。\n\n灯暗下来以后，慢慢看。\n\n——爸爸",
  installedAt: "2026-11-28T20:00:00+08:00",
  news: [
    {
      id: "note-welcome",
      date: "2026-11-28",
      title: "放映厅今天开张",
      summary: "这里不是资讯瀑布，而是一间只为你放映的小厅。每周导入一张片单，留下 3 到 5 条真正值得看的内容。",
      source: "放映厅说明",
      url: "",
      type: "note",
      verified: true,
      featured: true
    },
    {
      id: "note-update",
      date: "2026-11-28",
      title: "本周片单怎么更新",
      summary: "打开“今日放映”，点“导入本周片单”，选择 updates 文件夹里的 JSON 文件即可。没有值得发的资讯时，就让它休映一天。",
      source: "放映厅说明",
      url: "",
      type: "note",
      verified: true,
      featured: false
    },
    {
      id: "source-weibo",
      date: "2026-11-28",
      title: "丁程鑫本人微博",
      summary: "第一手动态的优先核对入口。只把它当作来源，不把未经证实的营销号内容放进片单。",
      source: "丁程鑫",
      url: "https://m.weibo.cn/u/5781292544",
      type: "source",
      verified: true,
      featured: false
    },
    {
      id: "source-group",
      date: "2026-11-28",
      title: "时代少年团官方微博",
      summary: "组合发布的舞台、活动和团体物料入口。个人内容仍以丁程鑫本人微博为准。",
      source: "时代少年团",
      url: "https://m.weibo.cn/u/6620842908",
      type: "source",
      verified: true,
      featured: false
    },
    {
      id: "source-douban",
      date: "2026-11-28",
      title: "豆瓣人物页",
      summary: "作品年表、简介和相册的核对入口；适合查作品，不作为官方消息来源。",
      source: "豆瓣",
      url: "https://m.douban.com/personage/27577171/",
      type: "source",
      verified: false,
      featured: false
    }
  ],
  roles: [
    {
      id: "role-chaoshaonian",
      year: 2016,
      title: "超少年密码",
      role: "249",
      tagline: "在科幻校园里，第一次被更多人看见。",
      description: "丁程鑫早期的科幻校园网剧作品。角色 249 让他在镜头前留下了最初的少年感。",
      tags: ["科幻", "校园", "早期作品"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-xuanfeng",
      year: 2016,
      title: "旋风少女第二季",
      role: "小长安",
      tagline: "少年初登场，先把每一步站稳。",
      description: "青春励志剧里的早期角色。戏份不多，但能看到他在群像里找到自己的节奏。",
      tags: ["青春", "励志", "群像"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-shaonian",
      year: 2017,
      title: "我们的少年时代",
      role: "冯程程",
      tagline: "在校园群像里，留下一个名字。",
      description: "青春校园剧中的特别出演。对丁程鑫来说，这是从练习生走向演员的一块踏脚石。",
      tags: ["校园", "青春", "特别出演"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-diersheng",
      year: 2017,
      title: "第二人生",
      role: "程以鑫 / 程以清",
      tagline: "同一张脸，两种人生。",
      description: "奇幻校园网剧里挑战双角色。程以鑫与程以清的差异，是这部作品最值得重看的表演点。",
      tags: ["奇幻", "校园", "双角色"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-niannian",
      year: 2018,
      title: "念念",
      role: "林说",
      tagline: "如果能回到那一天，会不会改写结局？",
      description: "主演的奇幻校园网剧。林说在失去弟弟后的自责与循环里，完成了很重的一段情绪戏。",
      tags: ["奇幻", "校园", "成长"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-tianmi",
      year: 2018,
      title: "甜蜜暴击",
      role: "方宙",
      tagline: "青春热血里，少年也要出拳。",
      description: "青春热血格斗剧中的方宙，是丁程鑫早期荧幕角色之一。适合放在他的成长时间线上看。",
      tags: ["青春", "格斗", "群像"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-caoyuan",
      year: 2022,
      title: "海的尽头是草原",
      role: "少年马正元",
      tagline: "第一次走上大银幕，把少年心事交给草原。",
      description: "尔冬升执导的电影，丁程鑫饰演少年马正元。对他而言，这是第一次电影表演，也是一次重要的银幕起点。",
      tags: ["电影", "年代", "亲情"],
      source: "https://m.douban.com/personage/27577171/"
    },
    {
      id: "role-xingzhe",
      year: 2025,
      title: "刺杀小说家2",
      role: "行者",
      tagline: "走进奇幻世界，成为故事里的行者。",
      description: "丁程鑫参演的电影作品，角色行者的造型与动作戏是看点。适合把舞台之外的银幕面向单独收藏。",
      tags: ["电影", "奇幻", "动作"],
      source: "https://m.douban.com/personage/27577171/"
    }
  ],
  quotes: [
    {
      id: "quote-niannian",
      text: "林说：如果能回到那一天，会不会改写结局？",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    },
    {
      id: "quote-caoyuan",
      text: "马正元：把少年心事交给草原。",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    },
    {
      id: "quote-xingzhe",
      text: "行者：走进奇幻世界，成为故事里的行者。",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    },
    {
      id: "quote-diersheng",
      text: "程以鑫 / 程以清：同一张脸，两种人生。",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    },
    {
      id: "quote-xiaochanan",
      text: "小长安：少年初登场，先把每一步站稳。",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    },
    {
      id: "quote-fengchengcheng",
      text: "冯程程：在校园群像里，留下一个名字。",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    },
    {
      id: "quote-fangzhou",
      text: "方宙：青春热血里，少年也要出拳。",
      source: "角色关键词",
      kind: "角色关键词",
      createdAt: "2026-11-28T20:00:00+08:00",
      seed: true
    }
  ],
  diary: [
    {
      id: "diary-seed",
      date: "2026-11-28",
      mood: "期待",
      title: "首映日",
      text: "今天，放映厅开张了。先看一部最喜欢的，再慢慢把这里填满。",
      photo: "",
      createdAt: "2026-11-28T20:00:00+08:00"
    }
  ],
  watched: [],
  favorites: {
    quotes: [],
    photos: [],
    videos: []
  },
  settings: {
    motion: "full"
  }
};
