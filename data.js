/* 济州 · 釜山 · 首尔 7 日行程数据
 * 评分均标注来源与条数；查不到可靠评分的写 "—"，不做包装。
 * 坐标为 WGS84 近似值（餐厅为街区级），导航请用按钮里的韩文名搜索。
 */
const TRIP = {
  meta: {
    title: "济州 · 釜山 · 首尔",
    subtitle: "2026 圣诞跨城 7 日",
    dateRange: "12.21 — 12.27",
    travelers: "1 人",
    cities: ["济州", "釜山", "首尔"],
    note: "店铺信息整理于 2026-12-07。评分来自 Google / Polle / 观光公社等公开来源，条数附后；营业时间与休息日出发前请再核对 Naver Map。"
  },
  openQuestions: [
    { q: "平安夜吃哪家？", a: "默认广安里万冰高，2 楼海景、人均 1.3 万，不用订位。想吃韩牛就换海云台母牛排骨，人均 6–9 万，必须提前订。" },
    { q: "西面还要不要专门逛？", a: "她对西面比我熟，这段交给她带。如果不想重复逛，就把时间挪去甘川或白浅滩，傍晚光线更好。" },
    { q: "12/26 晚上去不去圣水洞？", a: "路线里已经有东大门 DDP 和清溪川灯节。加圣水洞要多留 2 小时，看当天体力。" }
  ],
  cityMaps: {
    jeju: { img: "assets/map-jeju.png", label: "济州 · 老城与涯月" },
    busan: { img: "assets/map-busan.png", label: "釜山 · 老城与海云台" },
    seoul: { img: "assets/map-seoul.png", label: "首尔 · 古宫与市中心" }
  },
  days: [
    {
      id: "d1", date: "12/21", weekday: "周一", city: "济州", color: "#e8734a",
      title: "落地 · 火山口与黑猪肉",
      summary: "一个人，只看釜山首尔没有的：火山口、冬季芒草、雪线森林。晚上黑猪肉收尾。",
      map: { center: [33.5100, 126.5200], zoom: 13 },
      stops: [
        { time: "10:05", type: "flight", title: "抵达济州机场 CJU", sub: "9C6105 广州 05:55 起飞", lat: 33.5104, lon: 126.4914, dur: "入境约 30 分钟" },
        { time: "10:50", type: "hotel", title: "SUM 青旅 寄存行李", sub: "西广路5街 2-2 · 打车约 10 分钟 / 6,600 韩元", lat: 33.4996, lon: 126.5314 },
        { time: "11:30", type: "food", title: "东门市场 · 东进食堂午餐", sub: "고기국수 8,500 · 08:00–19:00 · 周日休", lat: 33.512754, lon: 126.528354, shop: "j5" },
        { time: "12:30", type: "bus", title: "机场公交 111 路 → 山君不离", sub: "约 50 分钟 · 1,150 韩元 · 刷 T-money", lat: 33.5104, lon: 126.4914 },
        { time: "13:30", type: "sight", title: "山君不离 火山口", sub: "门票 6,000 · 冬季芒草 · 走一圈约 1.5 小时", lat: 33.4593, lon: 126.6937 },
        { time: "15:30", type: "sight", title: "思连伊森林（可选）", sub: "免费 · 雪后林道 · 不想走就提前回市区", lat: 33.4370, lon: 126.6400 },
        { time: "17:10", type: "bus", title: "公交 111 返回市区", sub: "约 50 分钟 · 日落 17:32 在车上", lat: 33.4593, lon: 126.6937 },
        { time: "18:20", type: "food", title: "黑猪肉一条街 · 豚贝豚", sub: "흑오겹 23,000/人 · 11:00–23:00 · 19:00 后排队", lat: 33.515583, lon: 126.526682, shop: "j2" },
        { time: "20:00", type: "food", title: "东门夜市 收尾", sub: "18:00–23:00 · 黑猪串 4–5 千/串", lat: 33.5128, lon: 126.5262, shop: "j7" }
      ],
      notes: [
        "一个人别租车：111 路直达，来回车费 4,600 韩元，比打车省 6 万。",
        "山君不离风口大，帽子围巾带好；园区 17:00 停止入场。",
        "想爬山就换成汉拿山御里牧步道（免费，公交 240），但雪天容易封路。",
        "青旅 15:00 才能入住，先把箱子放前台。"
      ]
    },
    {
      id: "d2", date: "12/22", weekday: "周二", city: "济州 → 釜山", color: "#d9a441",
      title: "半天济州 · 飞釜山 · 广安里",
      summary: "早起喝一碗猪骨汤，11:30 飞金海，下午进釜山，晚上广安里看桥。",
      map: { center: [34.3400, 127.7000], zoom: 8 },
      stops: [
        { time: "08:30", type: "food", title: "龙头家解酒汤 早餐", sub: "07:00 开门 · 距机场 1.3km · 猪骨汤 12,000", lat: 33.516539, lon: 126.503229, shop: "j11" },
        { time: "09:40", type: "flight", title: "济州机场", sub: "国内线提前 1 小时足够", lat: 33.5104, lon: 126.4914 },
        { time: "11:30", type: "flight", title: "LJ2762 济州 → 釜山", sub: "飞行约 55 分钟", lat: 33.5104, lon: 126.4914, dur: "12:30 落地" },
        { time: "12:40", type: "flight", title: "金海机场", sub: "轻轨 3 站到沙上站，约 10 分钟", lat: 35.1795, lon: 128.9382 },
        { time: "13:05", type: "sight", title: "沙上站 · 和她碰头", sub: "东西大学在周礼洞，沙上/伽倻站换 2 号线都顺", lat: 35.1625, lon: 128.9856 },
        { time: "13:50", type: "hotel", title: "Avani Central Busan", sub: "前浦大路 133 · 2 号线到田浦，步行 5 分钟", lat: 35.1573, lon: 129.0616 },
        { time: "14:40", type: "food", title: "松亭三代汤饭 午餐", sub: "24 小时 · 따로국밥 · 步行 8 分钟", lat: 35.15558, lon: 129.058548, shop: "b1" },
        { time: "16:00", type: "cafe", title: "田浦咖啡街 · Jodip 舒芙蕾", sub: "13:00–21:00 · 现做等 15 分钟", lat: 35.1555, lon: 129.0625, shop: "b12" },
        { time: "18:00", type: "sight", title: "广安里海水浴场", sub: "广安大桥夜景 19:00 后最稳", lat: 35.1532, lon: 129.1186 },
        { time: "19:00", type: "food", title: "广安里大桥小麦面 晚餐", sub: "물밀면 11,000 · 注意 15:00–17:00 午休", lat: 35.159284, lon: 129.124631, shop: "b10" }
      ],
      notes: [
        "西面她很熟，下午这段（汤饭、田浦咖啡）交给她挑，你跟着走就行。",
        "Favor Coffee 周二休息，别排在今天。",
        "济州机场国内线安检快，09:40 到足够。"
      ]
    },
    {
      id: "d3", date: "12/23", weekday: "周三", city: "釜山", color: "#5b8c5a",
      title: "老城线 · 甘川到松岛",
      summary: "彩色村子、市场海鲜、白浅滩日落、松岛缆车，一条线走完西釜山。",
      map: { center: [35.0900, 129.0250], zoom: 13 },
      stops: [
        { time: "09:00", type: "sight", title: "甘川文化村", sub: "09:00–18:00 · 建议 2.5 小时 · 坡陡", lat: 35.0975, lon: 129.0103 },
        { time: "10:30", type: "cafe", title: "小行星B612 咖啡", sub: "09:00–20:00 · 天台俯瞰彩色屋顶", lat: 35.096858, lon: 129.008049, shop: "b6" },
        { time: "12:00", type: "food", title: "南浦洞 · 徐镇燮猪肉汤饭", sub: "札嘎其站步行 5 分钟", lat: 35.101134, lon: 129.02929, shop: "b2" },
        { time: "13:20", type: "market", title: "札嘎其市场", sub: "183 号小伙商会 · 帝王蟹先谈价再称重", lat: 35.0966, lon: 129.0302, shop: "b3" },
        { time: "14:20", type: "market", title: "富平罐头市场", sub: "李家辣炒年糕 10:00–17:00 · 周日休", lat: 35.10131, lon: 129.025817, shop: "b13" },
        { time: "15:20", type: "sight", title: "白浅滩文化村", sub: "影岛海边栈道 · 日落前 1 小时到", lat: 35.0783, lon: 129.0447 },
        { time: "16:40", type: "sight", title: "松岛海上缆车", sub: "往返约 1 小时 · 日落 17:20", lat: 35.0764, lon: 129.0230 },
        { time: "18:30", type: "food", title: "南浦洞 · 裕美家 烤盲鳗", sub: "12:00–24:00 · 第 3 个周二休", lat: 35.09784, lon: 129.02951, shop: "b4" }
      ],
      notes: [
        "今白云浅滩的 온다타 平日 17:20 就打烊，想喝咖啡要 15:30 前到。",
        "甘川→南浦洞打车约 15 分钟、1 万韩元；公交 2 号线转 1 号线也行。"
      ]
    },
    {
      id: "d4", date: "12/24", weekday: "周四", city: "釜山", color: "#3f7cc4",
      title: "海云台线 · 平安夜",
      summary: "白天海边列车与龙宫寺，晚上牛排平安夜晚餐、广安里大桥。",
      map: { center: [35.1650, 129.1800], zoom: 12 },
      stops: [
        { time: "09:30", type: "sight", title: "海云台海水浴场", sub: "沿海步道走到尾浦约 25 分钟", lat: 35.1587, lon: 129.1604 },
        { time: "10:30", type: "sight", title: "蓝线公园 海岸列车", sub: "尾浦→松亭 · 末班 19:00 · 天空胶囊末班 18:00 需预约", lat: 35.1595, lon: 129.1710 },
        { time: "12:00", type: "food", title: "锦水河豚汤 午餐", sub: "1 楼 24 小时 · 1970 年老铺 · 米其林入选", lat: 35.162162, lon: 129.164244, shop: "b9" },
        { time: "13:30", type: "sight", title: "海东龙宫寺", sub: "建在海崖上的寺庙 · 免门票", lat: 35.1886, lon: 129.2235 },
        { time: "15:30", type: "sight", title: "广安里 海边散步", sub: "或回海云台喝咖啡", lat: 35.1532, lon: 129.1186 },
        { time: "18:30", type: "food", title: "平安夜晚餐 · 广安里 万冰高", sub: "2 楼海景 · 人均 1.3 万 · 想升级就订母牛排骨", lat: 35.1530, lon: 129.1180, shop: "b15" },
        { time: "20:30", type: "sight", title: "广安里大桥夜景", sub: "灯光到 23:00 左右", lat: 35.1532, lon: 129.1186 }
      ],
      notes: [
        "平安夜按 1.3 万/人算，两个人 2.6 万，预算扛得住；想吃韩牛就提前订母牛排骨（人均 6–9 万，会超预算 300 元）。",
        "天空胶囊现场基本没票，官网提前买 16:00–17:00 时段最出片；预算紧就坐海岸列车。",
        "12/25 上午多数老店 10:00 后才开，早餐在酒店或西面站解决。"
      ]
    },
    {
      id: "d5", date: "12/25", weekday: "周五", city: "釜山 → 首尔", color: "#7a5fa8",
      title: "KTX 北上 · 弘大与光化门",
      summary: "中午到首尔，下午弘大，晚上正好赶上冬季庆典的光化门市集。",
      map: { center: [37.5200, 127.0000], zoom: 10 },
      stops: [
        { time: "08:30", type: "hotel", title: "早餐 · 退房", sub: "西面站附近便利店/汤饭店", lat: 35.1573, lon: 129.0616 },
        { time: "09:30", type: "train", title: "釜山站", sub: "地铁 1 号线，酒店出发约 25 分钟", lat: 35.1151, lon: 129.0413 },
        { time: "10:10", type: "train", title: "KTX 釜山 → 首尔", sub: "约 2 小时 40 分 · 59,800 韩元", lat: 35.1151, lon: 129.0413, dur: "12:50 抵达" },
        { time: "12:50", type: "train", title: "首尔站", sub: "转 2 号线 2 站到孔德", lat: 37.5547, lon: 126.9707 },
        { time: "13:20", type: "hotel", title: "Shilla Stay Mapo", sub: "麻浦大路 83 · 孔德站旁", lat: 37.5439, lon: 126.9520 },
        { time: "14:00", type: "food", title: "麻浦阳地雪浓汤 午餐", sub: "07:00–20:50 · 步行 3 分钟", lat: 37.542037, lon: 126.950509, shop: "s1" },
        { time: "15:30", type: "sight", title: "弘大 逛街", sub: "2 号线 3 站 · 圣诞季人多", lat: 37.5572, lon: 126.9254 },
        { time: "18:00", type: "event", title: "光化门 圣诞市集 + 灯光秀", sub: "12/11–1/10 · 免费", lat: 37.5760, lon: 126.9769 },
        { time: "20:00", type: "food", title: "明洞饺子 晚餐", sub: "10:30–21:00 · 翻台快", lat: 37.5636, lon: 126.985, shop: "s12" }
      ],
      notes: [
        "12/25 圣诞当天，明洞/弘大店铺大多营业，但餐厅 18:00 后排队明显。",
        "KTX 票建议提前在 KORAIL 或 Klook 买，圣诞假期热门时段会满。"
      ]
    },
    {
      id: "d6", date: "12/26", weekday: "周六", city: "首尔", color: "#b5485d",
      title: "古宫 · 北村 · 广藏市场",
      summary: "一天串完古宫、韩屋、市场小吃，晚上 DDP 灯光和清溪川彩灯。",
      map: { center: [37.5730, 126.9880], zoom: 14 },
      stops: [
        { time: "09:00", type: "sight", title: "景福宫", sub: "09:00–17:00 · 守门将换岗 10:00", lat: 37.5796, lon: 126.9770 },
        { time: "11:30", type: "food", title: "土俗村参鸡汤 午餐", sub: "10:00–22:00 · 排队 30–60 分钟", lat: 37.577896, lon: 126.970715, shop: "s8" },
        { time: "13:00", type: "sight", title: "北村韩屋村", sub: "参观时段 10:00–17:00 · 保持安静", lat: 37.5826, lon: 126.9830 },
        { time: "14:00", type: "cafe", title: "喝茶的庭院 韩屋茶室", sub: "10:00–19:00 · 周二休", lat: 37.582135, lon: 126.98259, shop: "s9" },
        { time: "15:00", type: "sight", title: "三清洞 → 仁寺洞", sub: "步行 25 分钟，或打车 5 分钟", lat: 37.5744, lon: 126.9856 },
        { time: "16:30", type: "market", title: "广藏市场", sub: "富村生牛肉取号 30–60 分钟 · 顺姬绿豆煎饼", lat: 37.570382, lon: 126.999919, shop: "s6" },
        { time: "18:30", type: "event", title: "DDP 东大门设计广场", sub: "首尔之光 12/11–1/31", lat: 37.5665, lon: 127.0092 },
        { time: "20:00", type: "event", title: "清溪川 首尔彩灯节", sub: "亮灯到 22:00 左右", lat: 37.5696, lon: 126.9789 }
      ],
      notes: [
        "景福宫周二休，12/26 周六正常；穿韩服免门票。",
        "广藏市场周六 12:00 后非常挤，建议 16:00 前到或 19:00 后。",
        "清溪川灯节从光化门到 DDP 沿线都能看，不用挤一个点。"
      ]
    },
    {
      id: "d7", date: "12/27", weekday: "周日", city: "首尔 → 仁川", color: "#6b7280",
      title: "孔德早餐 · 仁川返程",
      summary: "07:00 开门的雪浓汤，吃完直接 AREX 直达机场。",
      map: { center: [37.5000, 126.7000], zoom: 10 },
      stops: [
        { time: "08:00", type: "food", title: "麻浦阳地雪浓汤 早餐", sub: "07:00 开门 · 步行 3 分钟", lat: 37.542037, lon: 126.950509, shop: "s1" },
        { time: "09:10", type: "train", title: "孔德站 → 仁川机场", sub: "AREX 直达约 50–55 分钟", lat: 37.5432, lon: 126.9515 },
        { time: "10:05", type: "flight", title: "仁川机场 T1", sub: "国际线提前 2 小时，值机不慌", lat: 37.4491, lon: 126.4509 },
        { time: "13:30", type: "flight", title: "CZ6080 起飞 → 武汉", sub: "", lat: 37.4491, lon: 126.4509 }
      ],
      notes: [
        "孔德站 AREX 有直通与普通两种，普通车到 T1 约 55 分钟、更便宜。",
        "退税柜台在 T1 3 楼，人多留 20 分钟。"
      ]
    }
  ],
  shops: {
    j1: { zh: "豚香气", ko: "돈향기", cat: "黑猪肉", city: "济州", area: "黑猪肉一条街", addr: "제주시 관덕로15길 30", rating: "—", rc: null, price: "2.5–3 万/人", hours: "11:00–22:40 · 全年无休", why: "街口唯一中午就开的黑猪专门店，鲍鱼黑猪套餐和蕨菜同烤是特色。", tip: "店员代烤；菜单按部位+重量计价，点单前问清 2 人份克数。", src: "https://placenote.kr/jeju/jeju-si/restaurants/donhyanggi-1882201", conf: "medium", lat: 33.515836, lon: 126.527041 },
    j2: { zh: "豚贝豚", ko: "돔베돈", cat: "黑猪肉", city: "济州", area: "黑猪肉一条街街口", addr: "제주시 관덕로15길 25", rating: "Google 4.3", rc: 2551, price: "3.5 万/人", hours: "11:00–23:00 · 全年无休", why: "黑猪五花厚切、店员代烤，最后在同一烤盘加炒饭收尾。", tip: "每人必须点 1 份；19:00 后排队，17:30 前到最稳。", src: "https://koreaplate.com/ko/restaurants/dombedon/", conf: "high", lat: 33.515583, lon: 126.526682 },
    j3: { zh: "豚舍豚 本店", ko: "돈사돈 본점", cat: "黑猪肉", city: "济州", area: "老衡洞（机场西侧）", addr: "제주시 우평로 19", rating: "Google 4.1", rc: 2416, price: "4 万/人", hours: "12:00–22:00 · 第 2/4 个周二休", why: "2006 年开业的黑猪近骨肉代表店，炭火代烤、肉厚汁多。", tip: "只能现场排号，18:00–20:00 常等 30 分钟以上。", src: "https://koreaplate.com/ko/restaurants/donsadon/", conf: "high", lat: 33.479194, lon: 126.462074 },
    j4: { zh: "又珍解酒汤", ko: "우진해장국", cat: "汤饭", city: "济州", area: "三岛2洞（近东门市场）", addr: "제주시 서사로 11", rating: "Google 4.1", rc: 9537, price: "1.1 万/人", hours: "06:00–22:00 · 全年无休", why: "上过《周三美食汇》的济州式醒酒汤，蕨菜辣汤是本地味道。", tip: "先取号，周末常等 1 小时；赶飞机别来。", src: "https://koreaplate.com/ko/restaurants/ujin-haejangguk/", conf: "high", lat: 33.511506, lon: 126.520044 },
    j5: { zh: "东进食堂", ko: "동진식당", cat: "市场老店", city: "济州", area: "东门市场口", addr: "제주시 동문로 16", rating: "无公开评分", rc: null, price: "8,500 韩元起", hours: "08:00–19:00 · 周日休", why: "市场口早上 8 点就开的猪肉汤面老店，配白切黑猪就是一顿本地早饭。", tip: "13,439 条 Naver 访客评价但未公开分数；周日休息。", src: "https://jeju.matjipnote.com/jejusi/dongjin-sikdang-dongmun/", conf: "high", lat: 33.512754, lon: 126.528354 },
    j6: { zh: "东门 Olle 水产", ko: "동문올레수산", cat: "海鲜", city: "济州", area: "东门市场旁", addr: "제주시 관덕로14길 10", rating: "—", rc: null, price: "1.3–1.6 万/人", hours: "10:00–21:50", why: "市场边能吃正经海味的小馆，海胆汤和带鱼两吃是招牌。", tip: "想坐下来吃海鲜而不是小吃，来这家。", src: "https://jeju.matjipnote.com/jejusi/dongmun-olle-susan/", conf: "medium", lat: 33.5135, lon: 126.5250 },
    j7: { zh: "东门市场夜市", ko: "동문시장 야시장", cat: "市场小吃", city: "济州", area: "东门市场 8 号门", addr: "제주시 관덕로14길 20", rating: "—", rc: null, price: "1.5–2 万/人", hours: "18:00–23:00 · 冬季照常", why: "黑猪串、炸鱼块、红豆糯米糕、鲍鱼饭团，1 万韩元出头凑一桌。", tip: "从 8 号门顺时针走一圈 30–60 分钟；周五六最挤。", src: "https://galchibada.com/jeju/dongmun-market-night-street-food", conf: "medium", lat: 33.5128, lon: 126.5262 },
    j8: { zh: "海女庭园", ko: "해녀뜰", cat: "海女/鲍鱼", city: "济州", area: "涯月邑 海岸道路", addr: "제주시 애월읍 애월해안로 852", rating: "4.7（聚合站 107 条）", rc: 107, price: "1.5–2.5 万/人", hours: "08:00–20:30 · 无休", why: "海女现抓鲍鱼做的鲍鱼粥与海螺刀削面，全座位海景。", tip: "早上 8 点开门，可当落地第一顿；与 Team Blow 相距 300m。", src: "https://jeju.matjipnote.com/jejusi/haenyeotteul/", conf: "high", lat: 33.466123, lon: 126.322762 },
    j9: { zh: "春日咖啡", ko: "봄날", cat: "海景咖啡", city: "济州", area: "涯月 汉潭海岸步道", addr: "제주시 애월읍 애월로1길 25", rating: "—", rc: null, price: "7–9 千/杯", hours: "09:00–21:30", why: "2012 年汉潭海边第一家海景咖啡，柑橘气泡饮配落地窗。", tip: "先点单再入场；日落前 1 小时人最多。", src: "https://koreatourinfo.com/korea-info-3080165/", conf: "medium", lat: 33.4623, lon: 126.3168 },
    j10: { zh: "Team Blow 咖啡", ko: "팀블로우", cat: "海景咖啡", city: "济州", area: "涯月海岸道路", addr: "제주시 애월읍 애월해안로 880", rating: "—", rc: null, price: "7–9 千/杯", hours: "08:00–20:30", why: "旧教堂改的多层海景咖啡，石墙庭院，比汉潭安静。", tip: "冬季露台风大，坐 2–3 层靠窗。", src: "https://kr.trip.com/moments/detail/jeju-1446512-134019811", conf: "medium", lat: 33.477245, lon: 126.363265 },
    j11: { zh: "龙头家解酒汤", ko: "용두네해장국", cat: "汤饭", city: "济州", area: "龙潭三洞（距机场 1.3km）", addr: "제주시 서해안로 456-4", rating: "无公开评分", rc: null, price: "1.1–1.2 万/人", hours: "07:00–17:00 · 全年无休", why: "离机场最近的早餐店，猪脊骨汤和蕨菜醒酒汤，15,960 条 Naver 评价。", tip: "次日 11:30 航班的最佳早饭：08:00 吃完，09:20 到机场。", src: "https://jeju.matjipnote.com/jejusi/yongdune-haejangguk/", conf: "high", lat: 33.516539, lon: 126.503229 },

    b1: { zh: "松亭三代汤饭 西面店", ko: "송정3대국밥 서면점", cat: "猪肉汤饭", city: "釜山", area: "西面（酒店步行 8 分钟）", addr: "부산진구 서면로68번길 33", rating: "—", rc: null, price: "9–13 千/人", hours: "24 小时 · 全年无休", why: "汤饭分装、白切肉套餐，本地人深夜也来。", tip: "落地第一餐首选；把饭倒进汤里，加虾酱和韭菜。", src: "https://koreatourinfo.com/korea-info-3432951/", conf: "medium", lat: 35.15558, lon: 129.058548 },
    b2: { zh: "徐镇燮猪肉汤饭", ko: "서진섭돼지국밥", cat: "猪肉汤饭", city: "釜山", area: "南浦洞/光复路", addr: "중구 광복로39번길 30-1", rating: "—", rc: null, price: "9–12 千/人", hours: "官方未列 · 建议电话确认", why: "南浦洞本地人常去的汤饭老铺，配白切肉和血肠。", tip: "离 BIFF 广场和富平罐头市场都近，当午餐正合适。", src: "https://www.bsjunggu.go.kr/mayor/board/list.junggu?boardId=LIFE", conf: "medium", lat: 35.101134, lon: 129.02929 },
    b3: { zh: "小伙商会（札嘎其 183 号）", ko: "총각상회", cat: "海鲜/帝王蟹", city: "釜山", area: "札嘎其市场", addr: "중구 구덕로 지하44 자갈치시장 183호", rating: "—", rc: null, price: "5–9 万/人", hours: "10:30–20:00 · 第 1/3 个周二休", why: "现场挑蟹、2 楼代客料理，清蒸帝王蟹和黄油鲍鱼。", tip: "先谈价再称重；有会中文的姨母帮挑货。", src: "https://utravel.com.hk/news/detail/index.lazy.php?task=scroll&id=20106297", conf: "medium", lat: 35.0966, lon: 129.0302 },
    b4: { zh: "裕美家 烤盲鳗", ko: "유미네집", cat: "炭烤盲鳗", city: "釜山", area: "南浦洞 5 街海边", addr: "중구 남포동5가", rating: "—", rc: null, price: "2–3 万/人", hours: "12:00–24:00 · 第 3 个周二休", why: "黄色帐篷老摊，现杀炭烤盲鳗，配烧酒是釜山夜宵。", tip: "怕腥点酱烤；坐帐篷里比外摆暖和。", src: "https://utravel.com.hk/news/detail/index.lazy.php?task=scroll&id=20106297", conf: "medium", lat: 35.09784, lon: 129.02951 },
    b5: { zh: "古来思鱼饼 札嘎其店", ko: "고래사어묵 자갈치점", cat: "鱼糕", city: "釜山", area: "札嘎其站 10 号出口", addr: "중구 자갈치로37번길 4", rating: "3.9（Polle 4 条）", rc: 4, price: "3–10 千/人", hours: "09:00–21:00", why: "手打鱼糕串，虾、红蟹、芝士夹心都有，可当伴手礼。", tip: "现场加热现吃；比机场买便宜。", src: "https://polle.com/place/4xgaBb", conf: "high", lat: 35.097189, lon: 129.027584 },
    b6: { zh: "小行星B612 咖啡", ko: "소행성B612", cat: "展望咖啡", city: "釜山", area: "甘川文化村", addr: "사하구 감내2로 133", rating: "—", rc: null, price: "7–12 千/人", hours: "09:00–20:00", why: "小王子拍照点旁，天台 360° 俯瞰彩色房子和海。", tip: "逛完村子来歇脚，天台位要等。", src: "https://yulrang.com/부산-감천문화마을-카페", conf: "medium", lat: 35.096858, lon: 129.008049 },
    b7: { zh: "温达塔（白浅滩海景咖啡）", ko: "온다타", cat: "海景咖啡", city: "釜山", area: "白浅滩文化村", addr: "영도구 흰여울길 123", rating: "—", rc: null, price: "7–10 千/人", hours: "平日 10:00–17:20 · 周二休", why: "奶油咖啡和玉米奶油拿铁，2 楼落地窗正对海。", tip: "平日 17:20 就打烊，别排在傍晚。", src: "https://kr.trip.com/moments/detail/busan-432-127571047/", conf: "medium", lat: 35.0781, lon: 129.0443 },
    b8: { zh: "海云台母牛排骨店", ko: "해운대 암소갈비집", cat: "韩牛排骨", city: "釜山", area: "海云台海水浴场正对面", addr: "해운대구 해운대해변로 333", rating: "4.3（Polle 97 条）", rc: 97, price: "6–9 万/人", hours: "11:30–22:00 · 15:00–17:00 午休", why: "米其林指南推荐，生排骨和酱排骨全店代烤。", tip: "平安夜必须提前订（CatchTable / 051-746-3333）；订不到就 11:30 前排队。", src: "https://polle.com/place/56cd77", conf: "high", lat: 35.158496, lon: 129.156368 },
    b9: { zh: "锦水河豚汤 海云台本店", ko: "금수복국 해운대본점", cat: "河豚汤", city: "釜山", area: "海云台传统市场旁", addr: "해운대구 중동1로43번길 23", rating: "—", rc: null, price: "1.5–3 万/人", hours: "1 楼 24 小时 · 2 楼 11:00–22:00", why: "1970 年创业的河豚汤老铺，冬天喝最合适，2024 米其林入选。", tip: "1 楼单点不用预约；2 楼套餐建议订位。", src: "https://kr.trip.com/moments/detail/busan-432-149460327/", conf: "medium", lat: 35.162162, lon: 129.164244 },
    b10: { zh: "广安里大桥小麦面", ko: "광안리 대교밀면", cat: "小麦面", city: "釜山", area: "广安里海滩旁", addr: "수영구 광남로 239", rating: "3.7（Polle 9 条）", rc: 9, price: "1.1–1.3 万/人", hours: "10:30–21:00 · 15:00–17:00 午休", why: "现压面条、牛骨药材汤头，冬天有热面。", tip: "评分样本少，重口味的人可能觉得偏淡。", src: "https://polle.com/place/2C2bTr", conf: "high", lat: 35.159284, lon: 129.124631 },
    b11: { zh: "Favor Coffee", ko: "페이버커피", cat: "蛋糕咖啡", city: "釜山", area: "田浦咖啡街", addr: "부산진구 전포동 308-21", rating: "—", rc: null, price: "8–14 千/人", hours: "11:00–21:00 · 周二休", why: "生猕猴桃奶油蛋糕是招牌，白天采光好。", tip: "12/22 周二正好休息，改到 23/24 晚。", src: "https://kr.trip.com/moments/theme/poi-jeonpo-cafe-street-62011604", conf: "medium", lat: 35.155, lon: 129.063 },
    b12: { zh: "Jodip 舒芙蕾", ko: "조딥", cat: "舒芙蕾", city: "釜山", area: "田浦咖啡街", addr: "부산진구 전포대로209번길 17-6 2층", rating: "—", rc: null, price: "1.1–1.4 万/人", hours: "13:00–21:00", why: "现做舒芙蕾，等 15–20 分钟，配奶油很轻。", tip: "座位少，材料卖完提前打烊。", src: "https://kr.trip.com/moments/theme/poi-jeonpo-cafe-street-62011604", conf: "medium", lat: 35.1555, lon: 129.0625 },
    b13: { zh: "李家辣炒年糕", ko: "이가네떡볶이", cat: "市场小吃", city: "釜山", area: "富平罐头市场", addr: "중구 부평1길 48", rating: "—", rc: null, price: "5–10 千/人", hours: "10:00–17:00 · 周日休", why: "上过电视的排队店，甜辣浓稠、年糕很 Q。", tip: "17:00 就收，别当夜宵。", src: "https://utravel.com.hk/news/detail/index.lazy.php?task=scroll&id=20106297", conf: "medium", lat: 35.10131, lon: 129.025817 },
    b14: { zh: "Milgot 面包店", ko: "밀곳", cat: "面包甜品", city: "釜山", area: "富平罐头市场", addr: "중구 부평1길 39", rating: "—", rc: null, price: "4–8 千/人", hours: "09:30–23:30", why: "红豆黄油艾草麻糬，外撒黄豆粉，是市场里少见的深夜甜品。", tip: "趁新鲜吃。", src: "https://utravel.com.hk/news/detail/index.lazy.php?task=scroll&id=20106297", conf: "medium", lat: 35.10131, lon: 129.025817 },
    b15: { zh: "万冰高制面所", ko: "만빙고 제면소", cat: "小麦面", city: "釜山", area: "广安里海滩正前", addr: "수영구 광안로 67 2층", rating: "3.4（Polle 5 条）", rc: 5, price: "1–1.3 万/人", hours: "约 11:00–21:00 · 建议确认", why: "2 楼整面落地窗正对广安里海滩和大桥，风景是卖点。", tip: "评分样本少、口味两极，重风景来。", src: "https://polle.com/place/1RXn49", conf: "medium", lat: 35.1530, lon: 129.1180 },
    b16: { zh: "海云台老奶奶刀削面", ko: "해운대할매칼국수", cat: "刀削面", city: "釜山", area: "海云台/中洞", addr: "해운대구 중동2로24번길 7", rating: "—", rc: null, price: "9–12 千/人", hours: "约 11:00–20:00 · 建议确认", why: "本地人排队的老铺，菜单只有刀削面，汤头清爽。", tip: "冬天中午来一碗很合适。", src: "https://www.placeview.co.kr/id/NjU2MDk3MzQ0", conf: "medium", lat: 35.164101, lon: 129.164533 },

    s1: { zh: "麻浦阳地雪浓汤", ko: "마포양지설렁탕", cat: "雪浓汤", city: "首尔", area: "孔德站 180m（酒店步行 3 分钟）", addr: "마포구 새창로 6", rating: "—", rc: null, price: "1.2–1.5 万/人", hours: "07:00–20:50 · 春节中秋休", why: "汤头浓白的牛骨汤，配三种泡菜，上菜快。", tip: "12/27 赶飞机最稳的早餐；7 点开门不用排队。", src: "https://placenote.kr/seoul/mapo-gu/restaurants/mapoyangjiseolleongtang-2841742", conf: "high", lat: 37.542037, lon: 126.950509 },
    s2: { zh: "五香猪蹄", ko: "오향족발", cat: "猪蹄", city: "首尔", area: "孔德市场内", addr: "마포구 만리재로 19 공덕시장", rating: "—", rc: null, price: "1.8–2.2 万/人", hours: "10:00–24:00 · 周日休", why: "孔德猪蹄胡同老店，五香味明显、Q 弹。", tip: "12/27 周日不营业，别排这天。", src: "https://placenote.kr/seoul/mapo-gu/restaurants/ohyangjokbal-737570", conf: "high", lat: 37.5443, lon: 126.9518 },
    s3: { zh: "郑大炮（麻浦烤肉）", ko: "정대포", cat: "烤肉", city: "首尔", area: "孔德站 9 号口 190m", addr: "마포구 도화길 52", rating: "—", rc: null, price: "1.5–2 万/人", hours: "12:00–24:00 · 全年无休", why: "横隔膜肉专门店，烤盘边倒蛋液做蒸蛋。", tip: "不接受预约，18:30–20:00 等 20–40 分钟。", src: "https://placenote.kr/seoul/mapo-gu/restaurants/jeongdaepo-2789159", conf: "high", lat: 37.541983, lon: 126.951144 },
    s4: { zh: "阳川排骨汤 麻浦孔德店", ko: "양천뼈다귀 마포공덕점", cat: "排骨汤", city: "首尔", area: "孔德/麻浦之间", addr: "마포구 토정로37길 41", rating: "—", rc: null, price: "1.2–1.6 万/人", hours: "称 24 小时 · 待核实", why: "排骨炖到脱骨，蘸芥末酱，深夜想吃热汤可来。", tip: "“24 小时”只见中文探店帖，去前用 Naver 确认。", src: "https://www.xiaohongshu.com/discovery/item/68eb5e5300000000050391e6", conf: "low", lat: 37.542719, lon: 126.946721 },
    s5: { zh: "元祖顺姬绿豆煎饼", ko: "원조순희네빈대떡", cat: "市场小吃", city: "首尔", area: "广藏市场", addr: "종로구 종로32길 5", rating: "Google 4.0", rc: 1736, price: "1 万/张", why: "3cm 厚的绿豆煎饼，外脆内沙，配洋葱腌菜。", tip: "市场内同名店多，认准“원조순희네”；周六中午排 15–30 分钟。", src: "https://wanderlog.com/ko/place/details/3858625", conf: "high", lat: 37.570607, lon: 127.000753 },
    s6: { zh: "富村生牛肉", ko: "부촌육회 본점", cat: "市场小吃", city: "首尔", area: "广藏市场", addr: "종로구 종로 200-12", rating: "Google 4.4", rc: 2301, price: "1–3.8 万/人", why: "生牛肉拌饭和活章鱼拌生牛肉，2018 起米其林必比登。", tip: "门口 CatchTable 取号机先取号再逛市场，等 30–60 分钟很常见。", src: "https://wanderlog.com/ko/place/details/753057", conf: "high", lat: 37.570382, lon: 126.999919 },
    s7: { zh: "母女紫菜包饭", ko: "모녀김밥", cat: "市场小吃", city: "首尔", area: "广藏市场", addr: "종로구 동호로 403-23", rating: "—", rc: null, price: "3–5 千/份", hours: "09:00–21:00 · 春节中秋休", why: "麻药紫菜包饭元祖，一口大小蘸芥末酱油。", tip: "有座位，份量小，别一开始就吃饱。", src: "https://koreatourinfo.com/korea-info-1998333/", conf: "high", lat: 37.570515, lon: 127.001945 },
    s8: { zh: "土俗村参鸡汤", ko: "토속촌 삼계탕", cat: "参鸡汤", city: "首尔", area: "景福宫西侧·西村", addr: "종로구 자하문로5길 5", rating: "Google 4.2", rc: 12202, price: "1.9–2.1 万/人", hours: "10:00–22:00", why: "整只童子鸡塞糯米人参，韩屋庭院座位。", tip: "不接受预约，周六 11:30–13:30 排 30–60 分钟；10:30 到或 14:30 后错峰。", src: "https://wanderlog.com/ko/place/details/65281", conf: "high", lat: 37.577896, lon: 126.970715 },
    s9: { zh: "喝茶的庭院（韩屋茶室）", ko: "차마시는뜰", cat: "传统茶屋", city: "首尔", area: "北村", addr: "종로구 북촌로11나길 26", rating: "Polle 4.1（36 条）", rc: 36, price: "9 千–1.3 万/杯", hours: "10:00–19:00 · 周二休", why: "韩屋中庭榻榻米，双和汤、大枣汤配现蒸南瓜糕。", tip: "座位少，周六下午等 15–30 分钟；坡上不好找，跟地图走。", src: "https://polle.com/place/28xUbA", conf: "medium", lat: 37.582135, lon: 126.98259 },
    s10: { zh: "O'sulloc 北村店", ko: "오설록 티하우스 북촌점", cat: "茶屋甜品", city: "首尔", area: "北村", addr: "종로구 북촌로 45", rating: "—", rc: null, price: "1.2–3.9 万/人", hours: "周一–四 11:00–20:00 · 五六日到 21:00", why: "洋屋改造的茶廊，北村季节茶套餐 39,000 韩元。", tip: "周末强烈建议 CatchTable 预约，否则等 30 分钟以上。", src: "https://www.osulloc.com/kr/ko/store-introduction/312", conf: "high", lat: 37.579938, lon: 126.985032 },
    s11: { zh: "仁寺洞大麦饭", ko: "인사동보리밥", cat: "韩式家常", city: "首尔", area: "仁寺洞", addr: "종로구 인사동7길 37 지하 1층", rating: "—", rc: null, price: "1.5–1.7 万/人", hours: "11:00–15:00 · 17:00–20:30 · 周日休", why: "铜碗大麦饭配 8 种拌菜自助续加，饭后送大麦糖。", tip: "11:30 前到不用等；在巷子地下 1 层，车进不去。", src: "https://kr.trip.com/moments/detail/seoul-234-157669227/", conf: "medium", lat: 37.5740, lon: 126.9860 },
    s12: { zh: "明洞饺子", ko: "명동교자 본점", cat: "刀削面/饺子", city: "首尔", area: "明洞站 8 号口", addr: "중구 퇴계로 129", rating: "Google 4.2", rc: 15004, price: "1.1 万/人", hours: "10:30–21:00 · 无休", why: "蒜香鸡汤刀削面和大蒸饺，米其林推荐。", tip: "排队看着长，其实 10–20 分钟；两层楼。", src: "https://wanderlog.com/ko/place/details/378906", conf: "high", lat: 37.5636, lon: 126.985 },
    s13: { zh: "Miss 猪蹄 明洞店", ko: "미쓰족발 서울명동점", cat: "猪蹄", city: "首尔", area: "明洞/乙支路入口", addr: "중구 을지로2가 199-45", rating: "—", rc: null, price: "2–2.5 万/人", hours: "11:00–02:00 · 全年无休", why: "蒜香猪蹄，点猪蹄送泡菜刀削面，营业到凌晨 2 点。", tip: "适合逛完东大门/明洞的夜宵。", src: "https://kr.trip.com/moments/detail/seoul-234-128359653/", conf: "medium", lat: 37.56541, lon: 126.98584 },
    s14: { zh: "Onion 圣水店", ko: "어니언 성수점", cat: "面包咖啡", city: "首尔", area: "圣水站 2 号口", addr: "성동구 아차산로9길 8", rating: "—", rc: null, price: "1–1.5 万/人", hours: "08:00–22:00", why: "旧厂房改造，盐面包和 Pandoro 是招牌，二楼可俯拍。", tip: "周六 8–10 点人最少，面包刚出炉。", src: "https://kr.trip.com/moments/detail/seoul-234-127070778/", conf: "medium", lat: 37.544714, lon: 127.058232 },
    s15: { zh: "大林仓库", ko: "대림창고", cat: "咖啡/艺廊", city: "首尔", area: "圣水洞", addr: "성동구 성수이로 78", rating: "Google 4.2", rc: 2894, price: "1–1.5 万/人", hours: "11:00–22:00", why: "红砖仓库改造，挑高厂房和屋顶露台，适合坐下来休息。", tip: "周末 17:00 后靠窗位难抢。", src: "https://wanderlog.com/ko/place/details/410600", conf: "high", lat: 37.541825, lon: 127.056459 },
    s16: { zh: "桥洞食堂", ko: "굴다리식당", cat: "韩式家常", city: "首尔", area: "孔德站 170m", addr: "마포구 새창로 8-1", rating: "—", rc: null, price: "9–12 千/人", hours: "08:00–22:00 · 全年无休", why: "泡菜汤、辣炒猪肉、鸡蛋卷，老式食堂氛围。", tip: "12/27 若雪浓汤排队，改来这家。", src: "https://placenote.kr/seoul/mapo-gu/restaurants/guldarisikdang-2914768", conf: "high", lat: 37.541649, lon: 126.953472 }
  },
  alternates: {
    "济州": ["j1", "j3", "j4", "j6", "j8", "j9", "j10"],
    "釜山": ["b5", "b11", "b14", "b15", "b16"],
    "首尔": ["s2", "s3", "s4", "s5", "s7", "s10", "s11", "s13", "s14", "s15", "s16"]
  }
};

/* 每站参考花费（韩元，单人）。0 = 免费或已含在机票/酒店里。
   价格来自 2026-12 查到的菜单价，属于估算，以现场为准。 */
const COSTS = {
  d1: [0, 3000, 8500, 1150, 6000, 0, 1150, 23000, 10000],
  d2: [12000, 0, 0, 0, 1600, 1500, 12000, 12000, 0, 11000],
  d3: [0, 9000, 9000, 0, 7000, 0, 17000, 25000],
  d4: [0, 16000, 18000, 0, 0, 13000, 0],
  d5: [5000, 1500, 59800, 1500, 0, 13000, 0, 0, 11000],
  d6: [3000, 20000, 0, 12000, 0, 15000, 0, 0],
  d7: [13000, 5000, 0, 0]
};
