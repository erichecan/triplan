import Link from "next/link";
import { notFound } from "next/navigation";

const ROUTES = [
  {
    slug: "ireland-classic-7-days",
    name: "爱尔兰经典环岛7日",
    badge: "🔥 最热门",
    badgeColor: "#dc2626",
    duration: "7天6夜",
    price: "¥16,800",
    priceNote: "起/人（双人成行）",
    rating: 4.9,
    reviewCount: 128,
    category: "爱尔兰本岛",
    groupSize: "2–12人",
    lang: "中文导游",
    img: "https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?w=1200&q=80",
    summary: "从都柏林出发，穿越莫赫悬崖、戈尔韦湾、凯里郡，抵达科克，完整领略爱尔兰最精华的自然与人文风光。",
    path: "都柏林 → 威克洛 → 科克 → 凯里 → 丁格尔 → 戈尔韦 → 都柏林",
    chips: ["全程豪华奔驰包车", "专属中文顾问随行", "城堡酒店入住2晚", "机场接送服务", "24小时紧急支持"],
    days: [
      {
        day: "Day 1",
        city: "都柏林",
        highlight: false,
        img: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=400&q=80",
        desc: "抵达都柏林国际机场，专属礼宾车接机。入住市区精品酒店，傍晚漫步格拉夫顿街，感受这座充满活力的欧洲之都。",
        spots: ["都柏林城堡", "圣三一学院", "格拉夫顿街"],
        hotel: "Fitzwilliam Hotel Dublin ★★★★★",
      },
      {
        day: "Day 2",
        city: "威克洛郡",
        highlight: false,
        img: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=400&q=80",
        desc: "前往爱尔兰花园县威克洛，探访格伦达拉赫修道院遗址，午后入住庄园酒店，享用地道的爱尔兰农庄晚餐。",
        spots: ["格伦达拉赫修道院", "鲍尔斯考特庄园", "威克洛山脉"],
        hotel: "BrookLodge & Macreddin Village ★★★★",
      },
      {
        day: "Day 3",
        city: "科克市",
        highlight: false,
        img: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=400&q=80",
        desc: "驱车南下爱尔兰第二大城市科克，参观布拉尼城堡，亲吻传说中赋予口才的布拉尼之石，感受古堡神秘魅力。",
        spots: ["布拉尼城堡", "科克市集", "英格利斯码头"],
        hotel: "Hayfield Manor Cork ★★★★★",
      },
      {
        day: "Day 4",
        city: "凯里郡",
        highlight: true,
        img: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&q=80",
        desc: "精华亮点日——凯里之环全程贯穿。沿途经过基拉尼国家公园、莱迪鸟湖，在麦卡罗斯修道院遗址合影，傍晚抵达丁格尔半岛。",
        spots: ["凯里之环", "基拉尼国家公园", "斯凯里格迈克尔瞭望台"],
        hotel: "Dingle Skellig Hotel ★★★★",
      },
      {
        day: "Day 5",
        city: "丁格尔半岛",
        highlight: false,
        img: "https://images.unsplash.com/photo-1572698498779-2dc8c6ba0f9b?w=400&q=80",
        desc: "清晨出海观赏海豚，午后穿越科纳赫特山口，探访史前石圈遗址，在大西洋海风中体验凯尔特文明的遗迹。",
        spots: ["丁格尔海湾", "史前石圈", "斯利亚岬角"],
        hotel: "Dingle Benners Hotel ★★★★",
      },
      {
        day: "Day 6",
        city: "莫赫悬崖·戈尔韦",
        highlight: true,
        img: "https://images.unsplash.com/photo-1566837945700-30057527ade0?w=400&q=80",
        desc: "精华亮点日——爱尔兰最壮观的莫赫悬崖，垂直高达214米，俯瞰大西洋。下午抵达戈尔韦，入住城堡酒店，体验中世纪宴会晚餐。",
        spots: ["莫赫悬崖", "阿伦群岛远眺", "戈尔韦古城"],
        hotel: "Dromoland Castle Hotel ★★★★★",
      },
      {
        day: "Day 7",
        city: "都柏林·返程",
        highlight: false,
        img: "https://images.unsplash.com/photo-1569267453900-9e69fd1c77cc?w=400&q=80",
        desc: "悠闲的最后一天，在都柏林自由活动，选购爱尔兰特产与纪念品。专属礼宾车送机，完美收尾您的爱尔兰之旅。",
        spots: ["天普酒吧街", "爱尔兰传统音乐", "都尔林手工艺市集"],
        hotel: "送机离境",
      },
    ],
    includes: [
      "全程豪华奔驰 V级/E级包车（2–4人）或定制大巴",
      "6晚精选四/五星级酒店",
      "全程中文专业顾问随行",
      "机场双向接送",
      "行程内全部景点门票",
      "每日早餐，含2次特色晚餐",
    ],
    excludes: [
      "国际往返机票",
      "个人消费及可选活动",
      "旅行保险（强烈建议购买）",
      "超出行程范围的额外交通",
    ],
    hotels: [
      { name: "标准方案", grade: "精选四星", price: "已含", desc: "舒适商务型酒店，市中心或景区附近" },
      { name: "推荐方案", grade: "豪华五星", price: "+¥2,800/人", desc: "精品奢华酒店，含城堡酒店1晚", recommended: true },
      { name: "尊享方案", grade: "城堡酒店全程", price: "+¥8,500/人", desc: "全程城堡/庄园酒店，终极贵族体验" },
    ],
    reviews: [
      {
        name: "王女士",
        date: "2025年3月",
        stars: 5,
        text: "完全超出预期！司机兼导游张先生知识渊博，专业到位，让整个行程轻松又丰富。城堡酒店的体验是我旅行生涯中最难忘的一晚。",
        tag: "蜜月旅行 · 精品定制",
      },
      {
        name: "李先生",
        date: "2025年1月",
        stars: 5,
        text: "三代同行，老人和小孩都玩得很开心。行程节奏合理，没有赶路的疲惫感，每天都有惊喜。下次还要来！",
        tag: "家庭出游 · 经典环岛",
      },
      {
        name: "张先生",
        date: "2024年11月",
        stars: 5,
        text: "作为高尔夫爱好者，这次行程安排了Royal County Down，完全是一种朝圣体验。后勤无可挑剔，杆袋运输专业规范。",
        tag: "高尔夫专线 · 豪华定制",
      },
    ],
    faqs: [
      {
        q: "最少几人可以成团？",
        a: "我们提供2人即可出发的私人包团服务，无需与陌生人拼团。如有特殊需求，单人出行也可安排，费用略有浮动。",
      },
      {
        q: "签证需要自理吗？",
        a: "需要。前往爱尔兰需申请爱尔兰签证（非英国签证通用）。我们可以提供酒店预订单、行程单等签证辅助材料，但签证费用及办理由客户自理。",
      },
      {
        q: "旅行保险是否必须？",
        a: "强烈建议购买含医疗和取消保障的旅行险。我们可以协助推荐适合的保险方案，但保险费用不含在行程报价内。",
      },
      {
        q: "行程可以定制修改吗？",
        a: "当然！这份行程仅作参考，我们鼓励您根据兴趣、节奏和预算进行调整。提交咨询后，专属顾问将与您逐一沟通每个细节。",
      },
      {
        q: "付款和取消政策是什么？",
        a: "签约后支付30%定金确认行程，出发前60天支付全款。如需取消，60天前退还全款扣除手续费，30天内取消按比例扣除，具体见合同条款。",
      },
    ],
  },
  {
    slug: "kerry-dingle-5-days",
    name: "凯里环·丁格尔半岛5日",
    badge: null,
    badgeColor: "",
    duration: "5天4夜",
    price: "¥11,500",
    priceNote: "起/人（双人成行）",
    rating: 4.8,
    reviewCount: 87,
    category: "爱尔兰本岛",
    groupSize: "2–8人",
    lang: "中文导游",
    img: "https://images.unsplash.com/photo-1504609813442-a8924e83f76e?w=1200&q=80",
    summary: "深度探索爱尔兰最美郡——凯里，凯里之环全程贯穿，丁格尔半岛原生态美景，大西洋海风与凯尔特文化在此交融。",
    path: "都柏林 → 基拉尼 → 凯里之环 → 丁格尔 → 都柏林",
    chips: ["凯里之环全程", "丁格尔海湾出海", "专属中文顾问", "城堡午餐体验", "悬崖步道徒步"],
    days: [
      { day: "Day 1", city: "都柏林→基拉尼", highlight: false, img: "https://images.unsplash.com/photo-1549918864-48ac978761a4?w=400&q=80", desc: "都柏林飞往基拉尼或包车前往，入住基拉尼酒店，傍晚游览基拉尼国家公园湖区。", spots: ["基拉尼国家公园", "罗斯城堡"], hotel: "Killarney Park Hotel ★★★★★" },
      { day: "Day 2", city: "凯里之环", highlight: true, img: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=400&q=80", desc: "精华亮点日——完整驾游凯里之环，总长约180公里，途经无数令人屏息的海湾与山脉景色。", spots: ["莫尔湾", "斯尼姆村", "科肯岛"], hotel: "Butler Arms Hotel ★★★★" },
      { day: "Day 3", city: "丁格尔半岛", highlight: false, img: "https://images.unsplash.com/photo-1572698498779-2dc8c6ba0f9b?w=400&q=80", desc: "探索世界上最美的半岛之一，史前堡垒、早期基督教遗址散落其间，午后出海与丁格尔湾著名的海豚同游。", spots: ["科纳赫特山口", "丁格尔海豚湾", "索古渡遗址"], hotel: "Dingle Skellig Hotel ★★★★" },
      { day: "Day 4", city: "布拉斯盖特群岛", highlight: false, img: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=400&q=80", desc: "乘船前往神秘的布拉斯盖特群岛（天气允许），岛上保存着爱尔兰语最纯正的口音，以及无与伦比的大西洋风光。", spots: ["大布拉斯盖特岛", "古村落遗址", "海鸟栖息地"], hotel: "Dingle Benners Hotel ★★★★" },
      { day: "Day 5", city: "返程", highlight: false, img: "https://images.unsplash.com/photo-1569267453900-9e69fd1c77cc?w=400&q=80", desc: "悠闲早餐，在丁格尔小镇漫步选购手工艺品，下午包车返回都柏林机场。", spots: ["丁格尔小镇", "手工艺品店"], hotel: "送机离境" },
    ],
    includes: ["全程豪华包车", "4晚精选四星酒店", "中文顾问随行", "机场双向接送", "景点门票"],
    excludes: ["国际往返机票", "个人消费", "旅行保险"],
    hotels: [
      { name: "标准方案", grade: "精选四星", price: "已含", desc: "基拉尼及丁格尔精选舒适酒店" },
      { name: "推荐方案", grade: "豪华五星", price: "+¥1,800/人", desc: "全程五星，含城堡庄园1晚", recommended: true },
      { name: "尊享方案", grade: "极致庄园", price: "+¥5,500/人", desc: "全程顶级庄园，管家服务" },
    ],
    reviews: [
      { name: "陈女士", date: "2025年4月", stars: 5, text: "凯里之环的风景让我哭了，太美了。司机非常专业，停车拍照从不催促，完全按照我们的节奏。", tag: "情侣出游 · 精品定制" },
      { name: "刘先生", date: "2025年2月", stars: 5, text: "出海看海豚是此行最大惊喜！整个行程安排得恰到好处，不赶不慌，每个地方都留了足够时间。", tag: "家庭出游 · 经典路线" },
      { name: "赵女士", date: "2024年10月", stars: 4, text: "整体很好，布拉斯盖特岛因风浪大没能出海有点遗憾，但顾问及时调整了行程安排，处理得很专业。", tag: "好友同游 · 经典路线" },
    ],
    faqs: [
      { q: "最少几人可以成团？", a: "我们提供2人即可出发的私人包团服务。" },
      { q: "凯里之环开车安全吗？", a: "凯里之环部分路段较窄，由我们专业司机驾驶，您只需安心欣赏风景即可。" },
      { q: "行程可以定制修改吗？", a: "完全可以！这份行程仅作参考，欢迎根据兴趣调整。" },
    ],
  },
];

for (let i = 2; i < 10; i++) {
  const placeholders = [
    { slug: "ireland-scotland-10-days", name: "爱尔兰+苏格兰双岛10日", img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80", price: "¥23,800", duration: "10天9夜" },
    { slug: "golf-pilgrimage-7-days", name: "爱尔兰顶级球场7日巡礼", img: "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1200&q=80", price: "¥38,000", duration: "7天6夜" },
    { slug: "iceland-aurora-8-days", name: "冰岛极光·火山8日环岛", img: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&q=80", price: "¥28,500", duration: "8天7夜" },
    { slug: "castle-honeymoon-5-days", name: "爱尔兰城堡蜜月5日", img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80", price: "¥42,000", duration: "5天4夜" },
    { slug: "ireland-england-9-days", name: "爱尔兰+英格兰双城9日", img: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=80", price: "¥21,500", duration: "9天8夜" },
    { slug: "galway-connemara-6-days", name: "戈尔韦·康尼马拉荒野6日", img: "https://images.unsplash.com/photo-1599754399735-9de88b4fdcc6?w=1200&q=80", price: "¥14,200", duration: "6天5夜" },
    { slug: "norway-fjord-10-days", name: "挪威峡湾·极光10日深度", img: "https://images.unsplash.com/photo-1531767153862-89571f0ee6b4?w=1200&q=80", price: "¥32,000", duration: "10天9夜" },
    { slug: "ireland-family-8-days", name: "爱尔兰亲子农庄体验8日", img: "https://images.unsplash.com/photo-1471116109566-f805a2e4c4b4?w=1200&q=80", price: "¥18,500", duration: "8天7夜" },
  ];
  const p = placeholders[i - 2];
  if (p) {
    ROUTES.push({
      slug: p.slug,
      name: p.name,
      badge: null,
      badgeColor: "",
      duration: p.duration,
      price: p.price,
      priceNote: "起/人（双人成行）",
      rating: 4.8,
      reviewCount: 60,
      category: "精品路线",
      groupSize: "2–12人",
      lang: "中文导游",
      img: p.img,
      summary: `专业设计的${p.name}行程，由资深顾问全程陪同，结合爱尔兰顶级酒店与包车服务，为您打造难忘的旅行体验。`,
      path: "专属定制路线",
      chips: ["全程豪华包车", "专属中文顾问", "精选酒店", "机场接送", "24小时支持"],
      days: [
        { day: "Day 1", city: "出发", highlight: false, img: p.img, desc: "专属顾问接机，入住精选酒店，开启您的旅程。", spots: ["机场接送", "精选酒店"], hotel: "精选酒店" },
      ],
      includes: ["全程豪华包车", "全程精选酒店", "中文顾问随行", "机场双向接送", "景点门票"],
      excludes: ["国际往返机票", "个人消费", "旅行保险"],
      hotels: [
        { name: "标准方案", grade: "精选四星", price: "已含", desc: "精选舒适酒店" },
        { name: "推荐方案", grade: "豪华五星", price: "+¥2,000/人", desc: "豪华升级", recommended: true },
        { name: "尊享方案", grade: "城堡庄园", price: "+¥6,000/人", desc: "终极奢华体验" },
      ],
      reviews: [
        { name: "王先生", date: "2025年3月", stars: 5, text: "行程安排专业，顾问非常贴心，住宿和包车都超出预期，强烈推荐！", tag: "精品定制" },
      ],
      faqs: [
        { q: "行程可以定制修改吗？", a: "完全可以！提交咨询后专属顾问将与您逐一沟通每个细节。" },
        { q: "最少几人可以成团？", a: "2人即可出发，私人包团服务。" },
      ],
    });
  }
}

type RouteData = typeof ROUTES[0];

export async function generateStaticParams() {
  return ROUTES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = ROUTES.find((r) => r.slug === slug);
  if (!route) return { title: "路线未找到 | Eire Elite" };
  return { title: `${route.name} | Eire Elite` };
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className="material-symbols-outlined text-base"
          style={{
            color: i <= Math.floor(rating) ? "#c9982e" : "#c0c9be",
            fontVariationSettings: i <= Math.floor(rating) ? "'FILL' 1" : "'FILL' 0",
          }}
        >
          star
        </span>
      ))}
    </div>
  );
}

function RouteMapStrip({ path }: { path: string }) {
  const cities = path.split(" → ");
  return (
    <div className="flex items-center overflow-x-auto scrollbar-hide py-2 gap-0">
      {cities.map((city, i) => (
        <div key={i} className="flex items-center flex-shrink-0">
          <div className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: i === 0 || i === cities.length - 1 ? "var(--color-primary)" : "var(--color-primary-container)" }}
            >
              {i === 0 ? (
                <span className="material-symbols-outlined text-sm" style={{ color: "white" }}>flight_land</span>
              ) : i === cities.length - 1 ? (
                <span className="material-symbols-outlined text-sm" style={{ color: "white" }}>flight_takeoff</span>
              ) : (
                <span className="material-symbols-outlined text-xs" style={{ color: "var(--color-on-primary-container)" }}>location_on</span>
              )}
            </div>
            <span className="text-xs mt-1 whitespace-nowrap" style={{ color: "var(--color-on-surface-variant)" }}>{city}</span>
          </div>
          {i < cities.length - 1 && (
            <div className="w-8 md:w-12 h-0.5 mb-4 flex-shrink-0" style={{ background: "var(--color-outline-variant)" }} />
          )}
        </div>
      ))}
    </div>
  );
}

function SidebarCard({ route }: { route: RouteData }) {
  return (
    <div id="booking" className="sticky top-24 space-y-4">
      {/* Price & CTA */}
      <div
        className="rounded-2xl p-6"
        style={{ background: "#fff", border: "1.5px solid var(--color-outline-variant)", boxShadow: "0 4px 20px rgba(0,75,35,0.10)" }}
      >
        <div className="mb-4">
          <span className="text-3xl font-bold" style={{ fontFamily: "var(--font-serif)", color: "var(--color-primary)" }}>{route.price}</span>
          <span className="text-sm ml-1" style={{ color: "var(--color-on-surface-variant)" }}>{route.priceNote}</span>
        </div>
        <div className="flex items-center gap-1 mb-5">
          <StarRating rating={route.rating} />
          <span className="text-sm font-semibold ml-1">{route.rating}</span>
          <span className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>（{route.reviewCount}条评价）</span>
        </div>

        {/* Quick meta */}
        <div className="space-y-2 mb-6 pb-6" style={{ borderBottom: "1px solid var(--color-outline-variant)" }}>
          {[
            { icon: "schedule", label: route.duration },
            { icon: "group", label: route.groupSize },
            { icon: "translate", label: route.lang },
          ].map((item) => (
            <div key={item.icon} className="flex items-center gap-2">
              <span className="material-symbols-outlined text-base" style={{ color: "var(--color-secondary)" }}>{item.icon}</span>
              <span className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>{item.label}</span>
            </div>
          ))}
        </div>

        <Link
          href="/planner"
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full font-semibold text-sm transition-all hover:scale-[1.02] mb-3"
          style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}
        >
          <span className="material-symbols-outlined text-base">send</span>
          发送定制需求
        </Link>
        <Link
          href="/planner"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold text-sm transition-all"
          style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
        >
          <span className="material-symbols-outlined text-base">phone</span>
          预约顾问通话
        </Link>
        <p className="text-xs text-center mt-3" style={{ color: "var(--color-on-surface-variant)" }}>
          免费咨询 · 24小时内响应 · 无任何义务
        </p>
      </div>

      {/* Trust badge */}
      <div
        className="rounded-2xl p-5"
        style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <span className="material-symbols-outlined text-base" style={{ color: "var(--color-primary)", fontVariationSettings: "'FILL' 1" }}>verified</span>
          <span className="text-sm font-semibold" style={{ color: "var(--color-on-surface)" }}>Eire Elite 品质保障</span>
        </div>
        {["专属中文顾问全程在线", "透明定价，无隐形收费", "15年爱尔兰深耕经验"].map((item) => (
          <div key={item} className="flex items-center gap-2 mb-1.5">
            <span className="material-symbols-outlined text-sm" style={{ color: "var(--color-primary)", fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>{item}</span>
          </div>
        ))}
      </div>

      {/* Related routes */}
      <div
        className="rounded-2xl overflow-hidden"
        style={{ background: "#fff", border: "1px solid var(--color-outline-variant)" }}
      >
        <div className="p-4 pb-3">
          <span className="text-sm font-semibold" style={{ color: "var(--color-on-surface)" }}>相似路线</span>
        </div>
        {ROUTES.filter((r) => r.slug !== route.slug).slice(0, 3).map((r) => (
          <Link
            key={r.slug}
            href={`/routes/${r.slug}`}
            className="flex items-center gap-3 px-4 py-3 transition-all hover:bg-surface-container"
            style={{ borderTop: "1px solid var(--color-outline-variant)" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={r.img.replace("w=1200", "w=80")}
              alt={r.name}
              className="w-14 h-12 rounded-lg object-cover flex-shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate" style={{ color: "var(--color-on-surface)" }}>{r.name}</div>
              <div className="text-xs mt-0.5" style={{ color: "var(--color-on-surface-variant)" }}>{r.duration} · {r.price}起</div>
            </div>
          </Link>
        ))}
        <div style={{ borderTop: "1px solid var(--color-outline-variant)" }}>
          <Link
            href="/inspiration"
            className="flex items-center justify-center gap-1 py-3 text-xs font-semibold transition-all hover:opacity-80"
            style={{ color: "var(--color-primary)" }}
          >
            查看所有路线
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default async function RouteDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const route = ROUTES.find((r) => r.slug === slug);
  if (!route) notFound();

  return (
    <main className="min-h-screen" style={{ background: "var(--color-surface)" }}>
      {/* Hero */}
      <section className="relative min-h-[520px] flex items-end pt-24 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={route.img}
          alt={route.name}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.15) 0%, rgba(0,30,10,0.80) 80%)" }}
        />
        <div className="container-site relative z-10 pb-12">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-1.5 text-sm mb-5 opacity-75">
            <Link href="/" className="text-white hover:opacity-80">首页</Link>
            <span className="material-symbols-outlined text-xs text-white">chevron_right</span>
            <Link href="/inspiration" className="text-white hover:opacity-80">旅行路线</Link>
            <span className="material-symbols-outlined text-xs text-white">chevron_right</span>
            <span style={{ color: "rgba(174,242,187,0.9)" }}>{route.name}</span>
          </nav>

          {/* Badges */}
          <div className="flex flex-wrap gap-2 mb-4">
            {route.badge && (
              <span
                className="px-3 py-1 rounded-full text-xs font-bold"
                style={{ background: route.badgeColor, color: "#fff" }}
              >
                {route.badge}
              </span>
            )}
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
            >
              {route.category}
            </span>
          </div>

          <h1
            className="text-3xl lg:text-5xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-serif)", lineHeight: 1.2 }}
          >
            {route.name}
          </h1>
          <p className="text-sm mb-6 max-w-2xl" style={{ color: "rgba(174,242,187,0.85)" }}>
            {route.path}
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {[
              { icon: "schedule", label: route.duration },
              { icon: "group", label: route.groupSize },
              { icon: "star", label: `${route.rating} (${route.reviewCount}条评价)` },
              { icon: "translate", label: route.lang },
              { icon: "directions_car", label: "豪华包车全程" },
            ].map((s) => (
              <div key={s.icon} className="flex items-center gap-1.5 text-white text-sm">
                <span className="material-symbols-outlined text-base" style={{ color: "rgba(174,242,187,0.8)" }}>{s.icon}</span>
                {s.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick info chips bar */}
      <section style={{ background: "var(--color-primary)" }}>
        <div className="container-site py-4">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap gap-3 flex-1">
              {route.chips.map((chip) => (
                <div key={chip} className="flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base" style={{ color: "var(--color-inverse-primary)", fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  <span className="text-sm" style={{ color: "var(--color-on-primary-container)" }}>{chip}</span>
                </div>
              ))}
            </div>
            <Link
              href="/planner"
              className="flex items-center gap-1.5 px-5 py-2 rounded-full text-sm font-semibold transition-all hover:scale-[1.02] flex-shrink-0"
              style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}
            >
              <span className="material-symbols-outlined text-base">download</span>
              获取行程PDF
            </Link>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12">
        <div className="container-site">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            {/* Left content */}
            <div className="flex-1 min-w-0">

              {/* Overview */}
              <div className="section-card mb-8">
                <h2 className="text-xl font-bold mb-3" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                  行程概述
                </h2>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "var(--color-on-surface-variant)" }}>{route.summary}</p>

                {/* Route map strip */}
                <div
                  className="p-4 rounded-xl"
                  style={{ background: "var(--color-surface-container)", border: "1px solid var(--color-outline-variant)" }}
                >
                  <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: "var(--color-secondary)" }}>路线地图</p>
                  <RouteMapStrip path={route.path} />
                </div>
              </div>

              {/* Day-by-day timeline */}
              <div className="section-card mb-8">
                <h2 className="text-xl font-bold mb-6" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                  行程安排
                </h2>
                <div className="timeline-line space-y-0">
                  {route.days.map((day, i) => (
                    <div key={i} className={`flex gap-4 md:gap-6 ${i < route.days.length - 1 ? "pb-10" : "pb-2"}`}>
                      <div className={`day-dot ${day.highlight ? "day-dot-highlight" : ""}`}>
                        <span className="text-xs font-bold text-white">{i + 1}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-2 -mt-1">
                          <span className="text-xs font-bold tracking-widest uppercase" style={{ color: "var(--color-secondary)" }}>{day.day}</span>
                          <h3 className="text-base font-bold" style={{ color: "var(--color-on-surface)" }}>{day.city}</h3>
                          {day.highlight && (
                            <span
                              className="px-2 py-0.5 rounded-full text-xs font-bold"
                              style={{ background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }}
                            >
                              精华亮点
                            </span>
                          )}
                        </div>
                        <div className="flex flex-col md:flex-row gap-4 mb-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={day.img}
                            alt={day.city}
                            className="w-full md:w-52 h-36 object-cover rounded-xl flex-shrink-0"
                          />
                          <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{day.desc}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-2">
                          {day.spots.map((spot) => (
                            <span key={spot} className="flex items-center gap-1 text-xs" style={{ color: "var(--color-on-surface-variant)" }}>
                              <span className="material-symbols-outlined text-xs" style={{ color: "var(--color-primary)" }}>location_on</span>
                              {spot}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-sm" style={{ color: "var(--color-secondary)" }}>hotel</span>
                          <span className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>{day.hotel}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Includes / Excludes */}
              <div className="section-card mb-8">
                <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                  费用说明
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-5">
                  <div>
                    <p className="text-sm font-semibold mb-3" style={{ color: "var(--color-on-surface)" }}>费用包含</p>
                    <div className="space-y-2">
                      {route.includes.map((item) => (
                        <div key={item} className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-base flex-shrink-0 mt-0.5" style={{ color: "var(--color-primary)", fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                          <span className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-semibold mb-3" style={{ color: "var(--color-on-surface)" }}>费用不含</p>
                    <div className="space-y-2">
                      {route.excludes.map((item) => (
                        <div key={item} className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-base flex-shrink-0 mt-0.5" style={{ color: "var(--color-error)", fontVariationSettings: "'FILL' 1" }}>cancel</span>
                          <span className="text-sm" style={{ color: "var(--color-on-surface-variant)" }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div
                  className="flex items-start gap-2 p-4 rounded-xl"
                  style={{ background: "var(--color-secondary-container)" }}
                >
                  <span className="material-symbols-outlined text-base flex-shrink-0 mt-0.5" style={{ color: "var(--color-on-secondary-container)" }}>tips_and_updates</span>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--color-on-secondary-container)" }}>
                    以上报价为参考价格，最终以顾问确认方案为准。定金支付后，我们将出具详细合同并锁定酒店及车辆。如需签证协助材料，请在咨询时告知。
                  </p>
                </div>
              </div>

              {/* Hotel options */}
              <div className="section-card mb-8">
                <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                  住宿选择
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {route.hotels.map((hotel) => (
                    <div
                      key={hotel.name}
                      className="p-5 rounded-2xl relative"
                      style={{
                        background: hotel.recommended ? "var(--color-surface-container-low)" : "var(--color-surface-container)",
                        border: hotel.recommended ? "2px solid var(--color-primary)" : "1px solid var(--color-outline-variant)",
                      }}
                    >
                      {hotel.recommended && (
                        <span
                          className="absolute -top-3 left-4 px-2 py-0.5 rounded-full text-xs font-bold"
                          style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
                        >
                          推荐
                        </span>
                      )}
                      <div className="text-sm font-bold mb-1" style={{ color: "var(--color-on-surface)" }}>{hotel.name}</div>
                      <div className="text-xs mb-2" style={{ color: "var(--color-secondary)" }}>{hotel.grade}</div>
                      <div className="text-base font-semibold mb-2" style={{ color: "var(--color-primary)", fontFamily: "var(--font-serif)" }}>{hotel.price}</div>
                      <div className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>{hotel.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews */}
              <div className="section-card mb-8">
                <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                  客户评价
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {route.reviews.map((review, i) => (
                    <div
                      key={i}
                      className="p-5 rounded-2xl"
                      style={{ background: "var(--color-surface-container-low)", border: "1px solid var(--color-outline-variant)" }}
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
                          style={{ background: "var(--color-primary)", color: "var(--color-on-primary)" }}
                        >
                          {review.name[0]}
                        </div>
                        <div>
                          <div className="text-sm font-semibold" style={{ color: "var(--color-on-surface)" }}>{review.name}</div>
                          <div className="text-xs" style={{ color: "var(--color-on-surface-variant)" }}>{review.date}</div>
                        </div>
                      </div>
                      <StarRating rating={review.stars} />
                      <p className="text-sm mt-2 leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{review.text}</p>
                      <span
                        className="inline-block mt-3 text-xs px-2.5 py-1 rounded-full"
                        style={{ background: "var(--color-secondary-container)", color: "var(--color-on-secondary-container)" }}
                      >
                        {review.tag}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ */}
              <div className="section-card mb-8">
                <h2 className="text-xl font-bold mb-5" style={{ fontFamily: "var(--font-serif)", color: "var(--color-on-surface)" }}>
                  常见问题
                </h2>
                <div className="space-y-2">
                  {route.faqs.map((faq, i) => (
                    <details key={i} className="group rounded-xl overflow-hidden" style={{ border: "1px solid var(--color-outline-variant)" }}>
                      <summary
                        className="flex items-center justify-between p-4 cursor-pointer"
                        style={{ background: "var(--color-surface-container-low)" }}
                      >
                        <span className="text-sm font-semibold pr-4" style={{ color: "var(--color-on-surface)" }}>{faq.q}</span>
                        <span
                          className="material-symbols-outlined text-base flex-shrink-0 transition-transform group-open:rotate-180"
                          style={{ color: "var(--color-primary)" }}
                        >
                          expand_more
                        </span>
                      </summary>
                      <div className="px-4 pb-4 pt-3" style={{ background: "#fff" }}>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--color-on-surface-variant)" }}>{faq.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>

              {/* Bottom CTA mobile */}
              <div className="lg:hidden">
                <Link
                  href="/planner"
                  className="w-full flex items-center justify-center gap-2 py-4 rounded-full font-semibold text-base transition-all hover:scale-[1.02]"
                  style={{ background: "var(--color-gold)", color: "var(--color-on-gold)" }}
                >
                  <span className="material-symbols-outlined text-base">send</span>
                  发送定制需求
                </Link>
              </div>
            </div>

            {/* Right sidebar (desktop only) */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <SidebarCard route={route} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
