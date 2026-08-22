(function () {
  const STORAGE_KEY = 'liushiyi-portfolio-v1';
  const EDIT_PASSWORD = 'liushiyi2026';

  function uid() {
    return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  const defaultData = {
    designer: {
      name: '刘诗怡',
      title: '视觉设计师',
      titleEn: 'Visual Designer',
      greeting: '你好,我是',
      tagline: '3 年设计经验，主导过 12+ 品牌与编辑项目，作品曾入围 3 项国际奖项。',
      bio: '专注品牌视觉、编辑设计与数字体验。在意每一个字距、每一处留白、每一个决定背后的意图。',
      email: 'liushiyi@example.com',
      phone: '+86 138 0000 0000',
      resumeUrl: '#',
      location: '上海',
      year: '2026',
      status: '正在寻找 2026 春季全职机会',
      role: '视觉 · 品牌设计',
      yearsExp: '03+',
      about: '毕业于中央美术学院视觉传达系。过去三年在独立工作室、出版社和互联网公司之间往返,做过一整套品牌重塑、几本书籍装帧,也参与过大型活动的视觉搭建。相信设计不是替内容化妆,而是把内容组织到读者愿意停留的节奏里。',
      approach: '每一个项目,我都从一个问题开始:如果这个品牌是一个人,她今天穿什么颜色的衣服、走什么样的步伐?视觉不是包装,是回答。',
      services: ['品牌视觉', '编辑设计', '字体排印', '艺术指导', '数字产品', '动效设计'],
      clients: ['慢读书店', '晨曦研究所', '城市播报节', '副本印务', 'Nomad 咖啡', 'Studio Fold', '有声出版社', 'Anonymous Studio'],
      socials: [
        { id: 'ins', label: 'Instagram', handle: '@liushiyi.studio' },
        { id: 'beh', label: 'Behance', handle: 'liushiyi' },
        { id: 'xhs', label: '小红书', handle: '刘诗怡的排版桌' },
      ],
      recognition: [
        { id: 'r1', year: '2025', title: '东京 TDC 字体指导俱乐部入选作品' },
        { id: 'r2', year: '2025', title: 'GDC 平面设计在中国入选' },
        { id: 'r3', year: '2024', title: 'Adobe 设计成就大奖半决赛入围' },
      ],
    },
    projects: [
      {
        id: uid(),
        title: '慢下来 · 独立书店品牌重塑',
        subtitle: 'Slowreads · Brand Identity',
        year: '2025',
        role: 'Brand Design / Art Direction',
        summary: '为一家独立书店重塑视觉体系,让阅读的静默节奏成为品牌的骨架。',
        blocks: [
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1600&auto=format',
            caption: '主视觉:书页的呼吸',
            span: 'full',
          },
          {
            id: uid(),
            type: 'text',
            style: 'heading',
            content: '01 · 概念',
            span: 'full',
          },
          {
            id: uid(),
            type: 'text',
            style: 'body',
            content: '这家书店位于弄堂尽头,老板说她希望顾客走进店里的第一反应是"想坐下来"。整套视觉系统围绕"停顿"展开——用大量留白、克制的字距和可触摸的纸张肌理,建立一种让人自发降速的节奏感。',
            span: 'half',
          },
          {
            id: uid(),
            type: 'text',
            style: 'body',
            content: '主 logotype 使用改造后的宋体,笔画末端做圆角处理,减弱印刷的锐利感。辅助图形来自书脊剪影,构成一套可以延展到书签、袋子、名片和数字触点的图案系统。',
            span: 'half',
          },
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=1200&auto=format',
            caption: '',
            span: 'half',
          },
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=1200&auto=format',
            caption: '',
            span: 'half',
          },
          {
            id: uid(),
            type: 'text',
            style: 'quote',
            content: '"我们想让品牌像一本被反复翻阅的旧书——磨损处才是它最动人的地方。"',
            span: 'full',
          },
        ],
      },
      {
        id: uid(),
        title: '当城市开始播报 · 展览视觉',
        subtitle: 'City Broadcast · Exhibition Identity',
        year: '2024',
        role: 'Exhibition Design / Poster Series',
        summary: '一场关于城市声音的年度声学展,视觉系统模拟广播信号的介入感。',
        blocks: [
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=1600&auto=format',
            caption: '海报系列 A/B/C',
            span: 'full',
          },
          {
            id: uid(),
            type: 'text',
            style: 'body',
            content: '展览以"你从未认真听过的城市声音"作为策展语。视觉上用信号波形和错位排版模拟广播里的杂讯,主色采用工业橙 #FF5A1F,辅以冷灰,让空间在明亮和克制之间摇摆。',
            span: 'full',
          },
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1493612276216-ee3925520721?w=1200&auto=format',
            caption: '',
            span: 'third',
          },
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=1200&auto=format',
            caption: '',
            span: 'third',
          },
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=1200&auto=format',
            caption: '',
            span: 'third',
          },
        ],
      },
      {
        id: uid(),
        title: '晨曦研究所 · 报告书籍设计',
        subtitle: 'Aurora Institute · Editorial',
        year: '2024',
        role: 'Editorial Design / Typography',
        summary: '为一家可持续能源研究所设计的年度报告,把数据翻译成可以慢慢阅读的图文节奏。',
        blocks: [
          {
            id: uid(),
            type: 'photo',
            url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=1600&auto=format',
            caption: '封面与内页跨页',
            span: 'full',
          },
          {
            id: uid(),
            type: 'text',
            style: 'body',
            content: '报告使用两种字体:标题用等宽衬线,正文用高可读性无衬线,配合克制的图表颜色系统。每一章开始都有一整跨的静态跨页,像章节之间的换气。',
            span: 'half',
          },
          {
            id: uid(),
            type: 'text',
            style: 'body',
            content: '内页使用了 5 栏可伸缩网格,允许信息密集的数据段落与呼吸感强的图像段落交替出现。所有数据可视化都是团队和研究员一起打磨的,颜色即语义。',
            span: 'half',
          },
        ],
      },
    ],
    internships: [
      {
        id: uid(),
        company: 'Anonymous Studio',
        role: '视觉设计实习生',
        period: '2025.03 — 2025.09',
        location: '上海',
        description: '参与三个品牌重塑项目,主要负责视觉延展、印刷物设计和数字终端配套。深度接触了从洞察到落地的完整品牌流程。',
      },
      {
        id: uid(),
        company: '副本印务与设计',
        role: '平面设计实习生',
        period: '2024.06 — 2024.12',
        location: '杭州',
        description: '专注编辑设计与书籍装帧,主导两本独立出版物的整体视觉。学会了在印厂现场判断纸张、油墨和工艺细节。',
      },
      {
        id: uid(),
        company: '某互联网公司 · 品牌中心',
        role: '视觉设计实习生',
        period: '2023.09 — 2024.03',
        location: '深圳',
        description: '参与产品发布视觉、社交媒体视觉系统搭建以及活动物料设计,首次系统地接触到大规模视觉资产管理。',
      },
    ],
  };

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultData));
      const parsed = JSON.parse(raw);
      // 兼容缺字段的旧数据
      return Object.assign({}, JSON.parse(JSON.stringify(defaultData)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultData));
    }
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('保存失败', e);
    }
  }

  function resetData() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {}
    return JSON.parse(JSON.stringify(defaultData));
  }

  window.__SHAPE__.data = {
    STORAGE_KEY,
    EDIT_PASSWORD,
    defaultData,
    uid,
    loadData,
    saveData,
    resetData,
  };
})();
