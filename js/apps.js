window.STORE_CATALOG = {
  apps: [
    {
      id: 'three-country-kill',
      name: '三国杀助手',
      tagline: '1961位全扩展武将 · 智能选将推荐 · 距离计算器',
      category: '桌游工具',
      url: 'https://zhengbovoid.github.io/three-country-kill/',
      repo: 'https://github.com/zhengbovoid/three-country-kill',
      stack: '纯静态 PWA · 离线可用',
      description: '面杀与线上便携速查神器：收录 21 个官方扩展包共 1,961 位武将与 109 种卡牌，支持按主公、身份、座位、风格与候选池智能推荐选将。',
      features: ['1,961位官方武将', '109种全扩展卡牌', '候选池选将推荐', '座位距离计算器'],
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <defs>
          <linearGradient id="sgs-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#A8241E"/><stop offset="100%" stop-color="#6B1411"/></linearGradient>
          <linearGradient id="sgs-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F2D79B"/><stop offset="100%" stop-color="#C49445"/></linearGradient>
        </defs>
        <rect width="512" height="512" fill="url(#sgs-bg)"/>
        <rect x="34" y="34" width="444" height="444" rx="84" fill="none" stroke="url(#sgs-gold)" stroke-width="12" opacity="0.88"/>
        <text x="256" y="344" text-anchor="middle" font-family="'PingFang SC','Songti SC',serif" font-size="272" font-weight="700" fill="#FBF4E4">杀</text>
      </svg>`
    },
    {
      id: 'cloud-reader',
      name: '云端书屋',
      tagline: '多人云同步阅读器 · 11部公版名著 · 支持导入TXT',
      category: '阅读与学习',
      url: 'https://zhengbovoid.github.io/cloud-reader/',
      repo: 'https://github.com/zhengbovoid/cloud-reader',
      stack: 'Supabase Postgres + Storage',
      description: '免邮箱密码、昵称即连的跨设备云端阅读器。内置《三国演义》《史记》《黄帝内经》《老老恒言》《沉思录》《平面国》等 11 部全本经典，自动同步进度、书签与夜间模式。',
      features: ['11部完整经典', '跨设备进度与书签', '支持上传 .txt 书', '素纸/护眼/夜间主题'],
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <defs>
          <linearGradient id="cr-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3A2D24"/><stop offset="100%" stop-color="#1E1712"/></linearGradient>
          <linearGradient id="cr-pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FDF8EE"/><stop offset="100%" stop-color="#EDE2CE"/></linearGradient>
        </defs>
        <rect width="512" height="512" fill="url(#cr-bg)"/>
        <path d="M126 146 C178 134, 224 146, 256 172 C288 146, 334 134, 386 146 L386 356 C334 344, 288 356, 256 382 C224 356, 178 344, 126 356 Z" fill="url(#cr-pg)"/>
        <line x1="256" y1="172" x2="256" y2="382" stroke="#C8B698" stroke-width="6"/>
        <path d="M312 142 L344 142 L344 242 L328 224 L312 242 Z" fill="#C44536"/>
      </svg>`
    },
    {
      id: 'yan-chu-fa-sui',
      name: '言出法随',
      tagline: '中文活字印章风规则解谜 · 推动文字改写世界法则',
      category: '逻辑解谜',
      url: 'https://zhengbovoid.github.io/yan-chu-fa-sui/',
      repo: 'https://github.com/zhengbovoid/yan-chu-fa-sui',
      stack: '纯静态 PWA · 离线可用',
      description: '致敬 Baba Is You 的国风规则解谜游戏。宣纸底纹、墨色活字与朱砂印章：推动「墙是阻」「石是开」「刺是浮」「石是字」「字是你」等单字块，改写世界规则以破局。内置初级 / 中级 / 高级共 32 个经求解器验证的手工关卡。',
      features: ['32关三阶难度', '活字印章国风视觉', '合成木鱼与五声音效', '支持滑动与无限撤销'],
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <rect width="512" height="512" fill="#F4EDE0"/>
        <rect x="44" y="44" width="424" height="424" rx="68" fill="#B83B2A"/>
        <rect x="68" y="68" width="376" height="376" rx="48" fill="none" stroke="#FAF4E8" stroke-width="10" stroke-opacity="0.55"/>
        <text x="256" y="346" text-anchor="middle" font-family="'Songti SC','Noto Serif SC','STSong',serif" font-size="270" font-weight="700" fill="#FAF4E8">律</text>
      </svg>`
    },
    {
      id: 'kitchen-recipes',
      name: '烟火食谱',
      tagline: '374道量化家常菜 · 冰箱食材反查 · 做饭常亮与步骤计时',
      category: '生活实用',
      url: 'https://zhengbovoid.github.io/kitchen-recipes/',
      repo: 'https://github.com/zhengbovoid/kitchen-recipes',
      stack: '纯静态 PWA · 离线可用',
      description: '零广告、专为厨房实战打造的离线菜谱本。收录 374 道严格量化的家常菜谱，支持按冰箱现有食材反查、防息屏做饭模式、步骤自动识别倒计时与本地买菜清单。',
      features: ['374道量化家常菜', '冰箱食材反查推荐', '防息屏与步骤计时器', '买菜清单与私房笔记'],
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <defs><linearGradient id="kr-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#E05A3E"/><stop offset="100%" stop-color="#B83B24"/></linearGradient></defs>
        <rect width="512" height="512" fill="url(#kr-bg)"/>
        <path d="M132 248 H380 V320 C380 374 334 404 256 404 C178 404 132 374 132 320 Z" fill="#FFF8EE"/>
        <rect x="114" y="226" width="284" height="28" rx="14" fill="#FFF8EE"/>
        <rect x="92" y="264" width="44" height="22" rx="11" fill="#FFF8EE"/>
        <rect x="376" y="264" width="44" height="22" rx="11" fill="#FFF8EE"/>
        <path d="M196 188 C196 164 214 156 214 136 M256 178 C256 150 274 142 274 118 M316 188 C316 164 334 156 334 136" stroke="#FFE6C7" stroke-width="16" stroke-linecap="round" fill="none"/>
      </svg>`
    },
    {
      id: 'pocket-piano',
      name: '指尖钢琴',
      tagline: '虚拟钢琴 · 10首经典曲谱跟弹 · 一键隐藏乐谱背弹',
      category: '音乐与创意',
      url: 'https://zhengbovoid.github.io/pocket-piano/',
      repo: 'https://github.com/zhengbovoid/pocket-piano',
      stack: 'Web Audio 合成 · 离线 PWA',
      description: '零素材实时合成的多音色虚拟钢琴（经典钢琴/电钢琴/八音盒），内置小星星、欢乐颂、茉莉花、卡农、致爱丽丝、月光奏鸣曲等 10 首经典曲谱。支持示范播放、亮键跟弹、以及熟练后一键「隐谱背弹」挑战。',
      features: ['多音色实时合成', '10首经典曲谱与示范', '跟弹引导与隐谱背弹', '支持触屏与电脑键盘'],
      iconSvg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
        <rect width="512" height="512" fill="#1A1B20"/>
        <rect x="64" y="120" width="384" height="272" rx="22" fill="#F8F5EE"/>
        <line x1="160" y1="120" x2="160" y2="392" stroke="#D5CFC4" stroke-width="6"/>
        <line x1="256" y1="120" x2="256" y2="392" stroke="#D5CFC4" stroke-width="6"/>
        <line x1="352" y1="120" x2="352" y2="392" stroke="#D5CFC4" stroke-width="6"/>
        <rect x="130" y="120" width="56" height="168" rx="10" fill="#1E1F24"/>
        <rect x="228" y="120" width="56" height="168" rx="10" fill="#1E1F24"/>
        <rect x="326" y="120" width="56" height="168" rx="10" fill="#1E1F24"/>
        <circle cx="208" cy="340" r="18" fill="#E2B45A"/>
      </svg>`
    }
  ],
  upcoming: [
    {
      emoji: '🎰',
      name: '聚会电子筹码机',
      desc: '德扑/麻将/棋牌免实体筹码，多人扫码实时同步底池与筹码。'
    },
    {
      emoji: '🗓️',
      name: '群约时间神器',
      desc: '手机一划标出空闲时间，10秒敲定好友聚餐或桌游时间。'
    },
    {
      emoji: '🗺️',
      name: '点亮足迹地图',
      desc: '记录去过的城市、照片与最难忘的一顿饭，生成年度足迹墙。'
    },
    {
      emoji: '💌',
      name: '每日一问慢聊日记',
      desc: '好友/情侣双向答题解锁对方回答，沉淀成时光胶囊。'
    }
  ]
};
