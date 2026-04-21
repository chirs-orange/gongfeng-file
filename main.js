import TRIP_DATA from './data.js';

// ===== 导航栏滚动效果 =====
function initNav() {
  const nav = document.getElementById('topNav');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });

  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // 点击移动端链接后关闭菜单
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}

// ===== 回到顶部 =====
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 600) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100');
    }
  });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== 渲染每日行程 =====
function renderItinerary() {
  const container = document.getElementById('itineraryContainer');
  container.innerHTML = TRIP_DATA.days.map(day => {
    return `
      <section id="day${day.id}" class="day-section">
        <div class="max-w-7xl mx-auto px-4">
          <!-- 日期标题 -->
          <div class="day-header text-center reveal">
            <div class="day-badge inline-flex" style="background:linear-gradient(135deg,${day.color1},${day.color2})">
              <span>${day.emoji}</span>
              <span>DAY ${day.id}</span>
            </div>
            <h2 class="text-2xl md:text-3xl font-bold mb-1">${day.theme}</h2>
            <p class="text-gray-400 text-sm">${day.date} · ${day.themeEn}</p>
          </div>

          <!-- 景点卡片 - 紧凑横向布局 -->
          <div class="mb-8">
            <h3 class="text-lg font-bold mb-4 flex items-center gap-2 reveal">
              <span class="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs" style="background:${day.color1}">
                <i class="fas fa-map-marker-alt"></i>
              </span>
              今日景点
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${day.spots.map((spot, idx) => `
                <div class="spot-card-compact reveal flex overflow-hidden" style="animation-delay:${idx * 0.1}s">
                  <div class="spot-img-compact flex-shrink-0">
                    <img src="${spot.img}" alt="${spot.name}" loading="lazy">
                  </div>
                  <div class="p-3 flex flex-col justify-between flex-1 min-w-0">
                    <div>
                      <div class="flex items-center gap-2 mb-1">
                        <span class="text-xs px-2 py-0.5 rounded-full text-white font-medium" style="background:${spot.tagColor}">${spot.tag}</span>
                        <span class="font-bold text-sm truncate">${spot.name}</span>
                      </div>
                      <p class="text-xs text-gray-500 line-clamp-2 leading-relaxed">${spot.desc}</p>
                    </div>
                    <div class="flex flex-wrap gap-1 mt-2">
                      ${spot.info.slice(0, 2).map(i => `<span class="text-xs px-2 py-0.5 bg-gray-50 rounded-full text-gray-500">${i}</span>`).join('')}
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 美食推荐 - 紧凑横向布局 -->
          <div class="mb-8">
            <h3 class="text-lg font-bold mb-4 flex items-center gap-2 reveal">
              <span class="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs" style="background:${day.color1}">
                <i class="fas fa-utensils"></i>
              </span>
              美食推荐
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              ${day.foods.map((food, idx) => `
                <div class="food-card-compact reveal flex items-center gap-3 p-3" style="animation-delay:${idx * 0.1}s">
                  <div class="food-img-compact flex-shrink-0">
                    <img src="${food.img}" alt="${food.name}" loading="lazy">
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="font-bold text-sm">${food.name}</div>
                    <div class="text-xs text-gray-400 mb-1">${food.type}</div>
                    <p class="text-xs text-gray-500 line-clamp-2">${food.desc}</p>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- 时间线 - 更紧凑 -->
          <div class="max-w-2xl mx-auto">
            <h3 class="text-lg font-bold mb-4 flex items-center gap-2 reveal">
              <span class="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs" style="background:${day.color1}">
                <i class="fas fa-clock"></i>
              </span>
              今日时间线
            </h3>
            <div class="timeline reveal">
              ${day.timeline.map(item => `
                <div class="timeline-item" style="--tl-color:${day.color1}">
                  <div class="time-label" style="color:${day.color1}">${item.time}</div>
                  <div class="time-content">${item.content}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }).join('');

  // 添加timeline-item的border-color样式
  const style = document.createElement('style');
  style.textContent = TRIP_DATA.days.map(day => `
    #day${day.id} .timeline-item::before {
      border-color: ${day.color1};
    }
    #day${day.id} .timeline-item .time-label {
      color: ${day.color1};
    }
  `).join('');
  document.head.appendChild(style);
}

// ===== 渲染出行贴士 =====
function renderTips() {
  const tips = [
    {
      icon: '📱',
      bg: 'bg-blue-50',
      title: '必备APP',
      items: ['Naver Map - 导航', 'Papago - 翻译', 'Coupang Eats - 外卖']
    },
    {
      icon: '💰',
      bg: 'bg-green-50',
      title: '省钱攻略',
      items: ['穿韩服景福宫免门票', '明洞换钱所汇率最好', '满30000韩元可退税']
    },
    {
      icon: '📸',
      bg: 'bg-purple-50',
      title: '拍照Tips',
      items: ['景福宫上午光线最佳', 'N首尔塔日落前1小时到', '汉江公园golden hour最美']
    },
    {
      icon: '⚠️',
      bg: 'bg-red-50',
      title: '注意事项',
      items: ['电压220V圆头插头', '地铁末班约23:30', '提前办签证/K-ETA']
    }
  ];

  const container = document.getElementById('tipsContainer');
  container.innerHTML = tips.map((tip, i) => `
    <div class="tip-card reveal" style="animation-delay:${i * 0.1}s">
      <div class="tip-icon ${tip.bg}">${tip.icon}</div>
      <div class="tip-title">${tip.title}</div>
      <div class="tip-list">
        ${tip.items.map(item => `<div>• ${item}</div>`).join('')}
      </div>
    </div>
  `).join('');
}

// ===== 滚动动画 =====
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
  });
}

// ===== 初始化 =====
function init() {
  renderItinerary();
  renderTips();
  initNav();
  initBackToTop();

  // 延迟初始化滚动动画
  setTimeout(() => {
    initScrollReveal();
  }, 300);
}

document.addEventListener('DOMContentLoaded', init);