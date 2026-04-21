// ===== 地图模块 =====
const MAP_COLORS = ['#FF6B9D', '#C084FC', '#60A5FA', '#34D399', '#FBBF24'];

// 首尔各景点经纬度数据
const MAP_POINTS = {
  1: [
    { name: '仁川国际机场', lat: 37.4602, lng: 126.4407 },
    { name: '明洞购物街', lat: 37.5636, lng: 126.9869 },
    { name: 'N首尔塔', lat: 37.5512, lng: 126.9882 }
  ],
  2: [
    { name: '景福宫', lat: 37.5796, lng: 126.9770 },
    { name: '北村韩屋村', lat: 37.5826, lng: 126.9831 },
    { name: '三清洞', lat: 37.5802, lng: 126.9818 },
    { name: '昌德宫', lat: 37.5794, lng: 126.9910 }
  ],
  3: [
    { name: '梨花女子大学', lat: 37.5628, lng: 126.9468 },
    { name: '弘大购物街', lat: 37.5563, lng: 126.9236 },
    { name: '汉江公园', lat: 37.5268, lng: 126.9340 }
  ],
  4: [
    { name: '星空图书馆/COEX', lat: 37.5100, lng: 127.0596 },
    { name: '乐天世界塔', lat: 37.5126, lng: 127.1025 }
  ],
  5: [
    { name: '广藏市场', lat: 37.5700, lng: 126.9996 },
    { name: '益善洞', lat: 37.5720, lng: 126.9920 }
  ]
};

let map = null;
let markersGroup = null;
let polylineGroup = null;

export function initMap() {
  map = L.map('mapContainer', {
    center: [37.555, 126.97],
    zoom: 12,
    zoomControl: true,
    scrollWheelZoom: true
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors',
    maxZoom: 18
  }).addTo(map);

  markersGroup = L.layerGroup().addTo(map);
  polylineGroup = L.layerGroup().addTo(map);

  showDay('all');

  // 绑定按钮事件
  document.getElementById('mapDayBtns').addEventListener('click', (e) => {
    const btn = e.target.closest('.map-day-btn');
    if (!btn) return;
    document.querySelectorAll('.map-day-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showDay(btn.dataset.day);
  });
}

function showDay(day) {
  markersGroup.clearLayers();
  polylineGroup.clearLayers();

  if (day === 'all') {
    Object.keys(MAP_POINTS).forEach(d => {
      addDayMarkers(parseInt(d));
      addDayPolyline(parseInt(d));
    });
    map.setView([37.555, 126.97], 11);
  } else {
    const d = parseInt(day);
    addDayMarkers(d);
    addDayPolyline(d);
    const points = MAP_POINTS[d];
    if (points.length > 0) {
      const bounds = L.latLngBounds(points.map(p => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }
}

function addDayMarkers(day) {
  const points = MAP_POINTS[day];
  const color = MAP_COLORS[day - 1];
  points.forEach((point, idx) => {
    const icon = L.divIcon({
      className: 'custom-marker',
      html: `<div style="
        background: ${color};
        color: white;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: bold;
        font-size: 14px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        border: 2px solid white;
      ">${idx + 1}</div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 16]
    });
    const marker = L.marker([point.lat, point.lng], { icon }).addTo(markersGroup);
    marker.bindPopup(`
      <div style="font-size:14px;min-width:150px;">
        <strong style="color:${color}">Day ${day}</strong><br>
        <strong>${point.name}</strong>
      </div>
    `);
  });
}

function addDayPolyline(day) {
  const points = MAP_POINTS[day];
  if (points.length < 2) return;
  const color = MAP_COLORS[day - 1];
  const latlngs = points.map(p => [p.lat, p.lng]);
  L.polyline(latlngs, {
    color: color,
    weight: 3,
    opacity: 0.7,
    dashArray: '8, 8'
  }).addTo(polylineGroup);
}
