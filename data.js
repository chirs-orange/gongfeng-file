// ===== 行程数据 =====
const TRIP_DATA = {
  days: [
    {
      id: 1,
      date: '4月30日（周三）',
      theme: '抵达首尔 · 明洞初体验',
      themeEn: 'Arrival & Myeongdong',
      emoji: '✈️',
      color1: '#FF6B9D',
      color2: '#FF8FAB',
      spots: [
        {
          name: '仁川国际机场',
          nameKr: '인천국제공항',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/cf034e1c-ade9-438e-8662-8fc86d17b92f/image_1776672554_2_1.jpg',
          tag: '交通枢纽',
          tagColor: '#3B82F6',
          desc: '抵达仁川机场后，乘坐机场快线AREX直达首尔站（约43分钟），再转地铁到酒店。建议在机场购买T-money交通卡和韩国SIM卡。',
          info: ['🕐 约下午抵达', '🚇 AREX机场快线', '💳 购买T-money卡'],
          lat: 37.4602,
          lng: 126.4407
        },
        {
          name: '明洞购物街',
          nameKr: '명동',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/5ec50211-61bf-401c-a7a3-e104c9039d6b/image_1776672465_1_3.jpg',
          tag: '购物天堂',
          tagColor: '#EC4899',
          desc: '首尔最热闹的购物街区！各大韩妆品牌旗舰店林立，Olive Young、innisfree、3CE等应有尽有。街头小吃也超丰富，边逛边吃超开心！',
          info: ['🕐 16:00-21:00', '📍 地铁4号线明洞站', '🛍️ 韩妆必买'],
          lat: 37.5636,
          lng: 126.9869
        },
        {
          name: 'N首尔塔（南山塔）',
          nameKr: 'N서울타워',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/4af66f4a-1258-440a-b2ba-4294895c8700/image_1776672471_1_1.jpg',
          tag: '浪漫夜景',
          tagColor: '#8B5CF6',
          desc: '首尔地标！乘坐南山缆车上山，在观景台俯瞰首尔璀璨夜景。别忘了在爱情锁墙挂上闺蜜锁，拍照超出片！夜景绝美，必打卡！',
          info: ['🕐 21:00-23:00', '🎫 观景台约12000韩元', '📸 夜景必拍'],
          lat: 37.5512,
          lng: 126.9882
        }
      ],
      foods: [
        {
          name: '明洞饺子（칼국수）',
          type: '午餐/晚餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/d02f7b63-867c-4cc6-97e0-cd17ecc58bd0/image_1776672521_1_1.jpg',
          desc: '明洞超人气老店，手工刀削面和饺子鲜美可口，排队也值得！人均约8000-10000韩元。'
        },
        {
          name: '明洞街头小吃',
          type: '下午茶/小食',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/295c0d73-f060-4b9a-8846-066dbb249339/image_1776672527_2_1.jpg',
          desc: '辣炒年糕、鸡蛋面包、芝士热狗、草莓糖葫芦…明洞街头小吃天堂，边逛边吃超满足！'
        },
        {
          name: '韩式烤肉大餐',
          type: '晚餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/3fc74ad4-3a2a-48c3-8988-2ebf1065fe64/image_1776672485_1_1.jpg',
          desc: '到韩国第一顿必须吃烤肉！推荐明洞附近的"荒谬的生肉"或"姜虎东白丁"，五花肉+牛肉套餐超满足。'
        }
      ],
      timeline: [
        { time: '12:00', content: '抵达仁川国际机场，购买T-money卡和SIM卡' },
        { time: '13:00', content: '乘坐AREX机场快线前往首尔站（约43分钟）' },
        { time: '14:00', content: '到达酒店办理入住，稍作休整' },
        { time: '15:30', content: '地铁前往明洞，开始购物之旅' },
        { time: '18:00', content: '明洞韩式烤肉大餐' },
        { time: '19:30', content: '继续逛明洞，扫货韩妆' },
        { time: '21:00', content: '步行前往南山缆车站，登N首尔塔赏夜景' },
        { time: '23:00', content: '返回酒店休息' }
      ]
    },
    {
      id: 2,
      date: '5月1日（周四）',
      theme: '古韵首尔 · 韩服出片日',
      themeEn: 'Traditional Seoul & Hanbok',
      emoji: '👘',
      color1: '#C084FC',
      color2: '#A78BFA',
      spots: [
        {
          name: '景福宫',
          nameKr: '경복궁',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/55207065-5cde-449d-83c7-5e0376c6db48/image_1776672452_2_1.png',
          tag: '必打卡',
          tagColor: '#8B5CF6',
          desc: '首尔最大最古老的宫殿！穿韩服免费入场，在勤政殿、庆会楼前拍照超出片。上午光线最好，建议早点到避开人流。',
          info: ['🕐 09:00-12:00', '🎫 韩服免费入场', '📸 出片圣地'],
          lat: 37.5796,
          lng: 126.9770
        },
        {
          name: '北村韩屋村',
          nameKr: '북촌한옥마을',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/e09d102b-2984-4507-8dfc-7fc72271c971/image_1776672459_1_1.jpg',
          tag: '网红打卡',
          tagColor: '#EC4899',
          desc: '保存完好的传统韩屋村落，穿着韩服漫步在古色古香的小巷中，每个角落都是绝佳拍照点。北村八景不容错过！',
          info: ['🕐 13:00-15:00', '📍 地铁3号线安国站', '🤫 请保持安静'],
          lat: 37.5826,
          lng: 126.9831
        },
        {
          name: '三清洞咖啡街',
          nameKr: '삼청동',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/a318e1bb-8c42-44d9-8500-98ace094eeda/image_1776672547_1_1.jpg',
          tag: '文艺小资',
          tagColor: '#F59E0B',
          desc: '紧邻北村的文艺街区，各种独立设计小店、画廊和特色咖啡馆。推荐品尝三清洞年糕红豆粥，甜蜜又暖心。',
          info: ['🕐 15:00-17:00', '☕ 特色咖啡馆', '🎨 文艺小店'],
          lat: 37.5802,
          lng: 126.9818
        },
        {
          name: '昌德宫·秘苑',
          nameKr: '창덕궁',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/26b6cd2b-5d2a-4a61-8a14-097ad6eacfdf/image_1776672573_1_1.jpg',
          tag: '世界遗产',
          tagColor: '#10B981',
          desc: 'UNESCO世界文化遗产，后花园"秘苑"是韩国最美的宫殿花园。春天绿意盎然，拍照意境满分。需提前预约导览。',
          info: ['🕐 17:00-18:30', '🎫 需预约导览', '🌿 春日花园'],
          lat: 37.5794,
          lng: 126.9910
        }
      ],
      foods: [
        {
          name: '土俗村参鸡汤',
          type: '午餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/96780c9b-911c-459a-bfe0-bc7c84cf8723/image_1776672490_1_1.jpg',
          desc: '景福宫旁的百年老店，整只童子鸡炖人参，汤鲜味美，滋补养颜。人均约16000韩元，排队也值得！'
        },
        {
          name: '三清洞年糕红豆粥',
          type: '下午茶推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/4f659cc8-863b-49ae-aa94-be7b1a641742/image_1776672578_1_1.jpg',
          desc: '三清洞特色甜品，红豆粥配上软糯年糕，甜而不腻。逛累了来一碗，暖胃又暖心。'
        },
        {
          name: '益善洞韩屋餐厅',
          type: '晚餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/5349ba96-d7f3-49d4-b02f-7620b9948ab9/image_1776672517_1_3.jpg',
          desc: '益善洞是首尔最火的韩屋改造街区，在百年韩屋里享用创意韩食，氛围感拉满！推荐尝试韩式拌饭和煎饼。'
        }
      ],
      timeline: [
        { time: '08:00', content: '韩服租赁店换装（景福宫附近有很多，提前预约）' },
        { time: '09:00', content: '穿韩服游览景福宫，拍照打卡' },
        { time: '12:00', content: '景福宫旁土俗村参鸡汤午餐' },
        { time: '13:30', content: '步行前往北村韩屋村，漫步拍照' },
        { time: '15:00', content: '三清洞咖啡街下午茶+逛小店' },
        { time: '17:00', content: '昌德宫秘苑导览（需提前预约）' },
        { time: '18:30', content: '归还韩服' },
        { time: '19:00', content: '前往益善洞韩屋街区晚餐+拍照' },
        { time: '21:00', content: '返回酒店休息' }
      ]
    },
    {
      id: 3,
      date: '5月2日（周五）',
      theme: '潮流弘大 · 汉江野餐',
      themeEn: 'Hongdae & Han River',
      emoji: '🎨',
      color1: '#60A5FA',
      color2: '#38BDF8',
      spots: [
        {
          name: '梨花女子大学',
          nameKr: '이화여자대학교',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/af23ae57-3451-446d-8bbf-5430d20d7959/image_1776672481_1_1.jpg',
          tag: '拍照圣地',
          tagColor: '#EC4899',
          desc: '韩国最美大学！欧式建筑+下沉式图书馆超出片，校园里的梨花墙是必拍点。春天校园绿意盎然，随手一拍就是大片。',
          info: ['🕐 09:00-11:00', '📍 地铁2号线梨大站', '📸 欧式建筑'],
          lat: 37.5628,
          lng: 126.9468
        },
        {
          name: '弘大购物街',
          nameKr: '홍대',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/be3a52ae-202d-485e-8594-2f16f5fc8822/image_1776672476_2_1.jpg',
          tag: '潮流地标',
          tagColor: '#3B82F6',
          desc: '首尔最年轻最潮的街区！独立设计师品牌、vintage古着店、潮牌集合店应有尽有。街头艺人表演超精彩，周末还有自由市场。',
          info: ['🕐 11:00-15:00', '🛍️ 潮牌+古着', '🎵 街头表演'],
          lat: 37.5563,
          lng: 126.9236
        },
        {
          name: '汉江公园野餐',
          nameKr: '한강공원',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/5bbaf8c0-66d9-4518-a27a-c173fa708c6b/image_1776672533_2_3.jpg',
          tag: '韩剧同款',
          tagColor: '#10B981',
          desc: '韩剧经典场景！在汉江边铺上野餐垫，点外卖炸鸡+啤酒，看着夕阳和江景，闺蜜聊天拍照，这就是韩式浪漫！',
          info: ['🕐 16:00-19:00', '🍗 炸鸡+啤酒', '🌅 看夕阳'],
          lat: 37.5268,
          lng: 126.9340
        }
      ],
      foods: [
        {
          name: '弘大部队锅',
          type: '午餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/da7db136-0172-4eef-a051-9144ac0e916a/image_1776672566_1_1.jpg',
          desc: '弘大附近的部队锅名店，满满一锅泡面+午餐肉+芝士+年糕，热气腾腾超满足！人均约9000韩元。'
        },
        {
          name: '汉江炸鸡+啤酒',
          type: '下午茶/晚餐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/c109bb58-4366-4ae2-8ca4-ee2e7227629c/image_1776672543_2_1.jpg',
          desc: '汉江野餐标配！用外卖APP点BHC或BBQ炸鸡，配上冰啤酒，在江边享受最地道的韩式休闲时光。'
        },
        {
          name: '弘大甜品咖啡',
          type: '下午茶推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/4f659cc8-863b-49ae-aa94-be7b1a641742/image_1776672578_1_1.jpg',
          desc: '弘大有超多网红咖啡馆和甜品店，推荐尝试韩式刨冰（Bingsu），草莓/芒果口味颜值超高！'
        }
      ],
      timeline: [
        { time: '09:00', content: '地铁前往梨花女子大学，校园拍照打卡' },
        { time: '11:00', content: '步行前往弘大商圈，开始逛街购物' },
        { time: '12:30', content: '弘大部队锅午餐' },
        { time: '14:00', content: '继续逛弘大，古着店+设计师品牌' },
        { time: '15:30', content: '弘大网红咖啡馆下午茶' },
        { time: '16:30', content: '前往汝矣岛汉江公园' },
        { time: '17:00', content: '汉江边野餐，点炸鸡啤酒看夕阳' },
        { time: '19:30', content: '沿汉江散步，拍夜景' },
        { time: '21:00', content: '返回酒店休息' }
      ]
    },
    {
      id: 4,
      date: '5月3日（周六）',
      theme: '江南时尚 · 蚕室乐天',
      themeEn: 'Gangnam & Lotte World',
      emoji: '🏙️',
      color1: '#34D399',
      color2: '#6EE7B7',
      spots: [
        {
          name: '星空图书馆',
          nameKr: '별마당 도서관',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/1210bc0c-5f21-4716-a99a-195f652e5fae/image_1776672507_1_1.jpg',
          tag: '网红打卡',
          tagColor: '#8B5CF6',
          desc: 'COEX商场内的超美图书馆，13米高的巨型书架震撼壮观！免费参观，拍照超出片，是首尔最火的网红打卡地之一。',
          info: ['🕐 10:00-11:30', '📍 COEX商场内', '📸 免费参观'],
          lat: 37.5100,
          lng: 127.0596
        },
        {
          name: 'COEX商场',
          nameKr: '코엑스몰',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/c9dcc8eb-fda1-403c-9bfb-5cb348c06780/image_1776672502_2_3.jpg',
          tag: '购物中心',
          tagColor: '#3B82F6',
          desc: '首尔最大的地下购物中心，集购物、美食、娱乐于一体。有水族馆、电影院和各种品牌店，可以逛一整天！',
          info: ['🕐 11:30-14:00', '🛍️ 品牌购物', '🍽️ 美食广场'],
          lat: 37.5116,
          lng: 127.0592
        },
        {
          name: '乐天世界塔',
          nameKr: '롯데월드타워',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/57d74c36-2f9a-469b-b9cf-3e18ca6a2adb/image_1776672538_1_1.jpg',
          tag: '地标建筑',
          tagColor: '#F59E0B',
          desc: '韩国第一高楼（555米）！Seoul Sky观景台在123层，360度俯瞰首尔全景。透明地板超刺激，日落时分景色最美！',
          info: ['🕐 15:00-18:00', '🎫 约27000韩元', '🌅 日落最佳'],
          lat: 37.5126,
          lng: 127.1025
        },
        {
          name: '蚕室乐天购物',
          nameKr: '잠실 롯데',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/5ec50211-61bf-401c-a7a3-e104c9039d6b/image_1776672465_1_3.jpg',
          tag: '免税购物',
          tagColor: '#EC4899',
          desc: '乐天世界塔旁的乐天百货和免税店，大牌云集，五一期间经常有折扣活动。记得带护照享受退税优惠！',
          info: ['🕐 18:00-21:00', '🛍️ 免税购物', '💰 退税优惠'],
          lat: 37.5133,
          lng: 127.1028
        }
      ],
      foods: [
        {
          name: 'COEX美食广场',
          type: '午餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/fb0b3204-5269-45fa-813d-ecba0cb7b93b/image_1776672521_2_1.jpg',
          desc: 'COEX地下美食广场选择超多，韩式拌饭、寿司、炸猪排、咖啡甜品应有尽有，人均约10000-15000韩元。'
        },
        {
          name: '蚕室烤肉街',
          type: '晚餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/fd9af99f-dea0-4046-8d1a-996eb132e1e2/image_1776672486_2_3.jpg',
          desc: '蚕室站附近有很多高品质烤肉店，推荐尝试韩牛烤肉，肉质鲜嫩多汁，配上烧酒，完美的一天！'
        },
        {
          name: '乐天甜品下午茶',
          type: '下午茶推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/4f659cc8-863b-49ae-aa94-be7b1a641742/image_1776672578_1_1.jpg',
          desc: '乐天百货里有很多精致甜品店和咖啡馆，推荐顶层的景观咖啡厅，边喝咖啡边欣赏城市风景。'
        }
      ],
      timeline: [
        { time: '09:30', content: '地铁前往三成站，到达COEX商场' },
        { time: '10:00', content: '星空图书馆拍照打卡' },
        { time: '11:30', content: 'COEX商场逛街购物' },
        { time: '13:00', content: 'COEX美食广场午餐' },
        { time: '14:00', content: '地铁前往蚕室站' },
        { time: '15:00', content: '乐天世界塔Seoul Sky观景台' },
        { time: '17:30', content: '乐天百货下午茶' },
        { time: '18:30', content: '乐天免税店购物' },
        { time: '20:00', content: '蚕室烤肉街晚餐' },
        { time: '21:30', content: '返回酒店休息' }
      ]
    },
    {
      id: 5,
      date: '5月4日（周日）',
      theme: '广藏市场 · 返程日',
      themeEn: 'Gwangjang Market & Departure',
      emoji: '🌸',
      color1: '#FBBF24',
      color2: '#FCD34D',
      spots: [
        {
          name: '广藏市场',
          nameKr: '광장시장',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/e9749d50-9a9f-4c58-9c2c-1b20d6a3676a/image_1776672497_1_1.jpg',
          tag: '美食天堂',
          tagColor: '#F59E0B',
          desc: '首尔最古老的传统市场！绿豆煎饼、麻药紫菜包饭、生拌牛肉都是必吃。热闹的市场氛围超有烟火气，最后一天用美食画上句号！',
          info: ['🕐 08:30-11:00', '📍 地铁1号线钟路5街站', '🍜 必吃美食'],
          lat: 37.5700,
          lng: 126.9996
        },
        {
          name: '益善洞韩屋街',
          nameKr: '익선동',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/5a845552-6488-499f-a8f8-ebd0fc174822/image_1776672517_2_1.jpg',
          tag: '文艺打卡',
          tagColor: '#EC4899',
          desc: '广藏市场旁的网红韩屋街区，百年韩屋改造的咖啡馆和小店超有氛围感。最后再拍一组美美的照片留念！',
          info: ['🕐 11:00-12:30', '☕ 韩屋咖啡馆', '📸 最后打卡'],
          lat: 37.5720,
          lng: 126.9920
        }
      ],
      foods: [
        {
          name: '广藏市场绿豆煎饼',
          type: '早餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/c0274df5-0505-4843-945e-a3978bf401b0/image_1776672497_2_1.jpg',
          desc: '广藏市场的招牌美食！外酥里嫩的绿豆煎饼，配上酱油蘸料，一口下去满满的幸福感。'
        },
        {
          name: '麻药紫菜包饭',
          type: '早餐推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/dedc19f1-63ad-442d-856e-7e0ea434d919/image_1776672560_1_1.jpg',
          desc: '广藏市场必吃！迷你紫菜包饭蘸上特制芥末酱油，一口一个停不下来，难怪叫"麻药"紫菜包饭！'
        },
        {
          name: '益善洞咖啡',
          type: '上午茶推荐',
          img: 'https://zhiyan-ai-agent-with-1258344702.cos.ap-guangzhou.tencentcos.cn/with/5349ba96-d7f3-49d4-b02f-7620b9948ab9/image_1776672517_1_3.jpg',
          desc: '在百年韩屋改造的咖啡馆里，品一杯手冲咖啡，为这次首尔之旅画上完美句号。'
        }
      ],
      timeline: [
        { time: '08:00', content: '早起前往广藏市场，品尝地道早餐' },
        { time: '10:00', content: '广藏市场逛逛买伴手礼' },
        { time: '11:00', content: '步行前往益善洞韩屋街，最后拍照打卡' },
        { time: '12:00', content: '益善洞咖啡馆休息' },
        { time: '13:00', content: '返回酒店收拾行李退房' },
        { time: '14:00', content: '乘坐AREX机场快线前往仁川机场' },
        { time: '15:00', content: '仁川机场免税店最后扫货' },
        { time: '17:00', content: '登机返程，首尔再见！👋' }
      ]
    }
  ]
};

export default TRIP_DATA;
