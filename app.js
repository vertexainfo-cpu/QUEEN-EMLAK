const heroSlides = [...document.querySelectorAll('.hero-slide')];
const heroDots = document.getElementById('heroDots');
let activeHero = 0;
let heroTimer;

const listings = [
  {
    id: 'QE-101',
    title: 'Ataşehir’de rezidans konforunda 3+1 premium daire',
    price: 12850000,
    formattedPrice: '12.850.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'atasehir',
    districtLabel: 'Ataşehir',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '3+1',
    sqm: '168 m²',
    floor: '18. Kat',
    image: 'https://images.pexels.com/photos/2724749/pexels-photo-2724749.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Premium Portföy',
    description: 'Kurumsal yaşam aksına yakın, yüksek kat avantajı ve rezidans kalitesi ile öne çıkan seçkin yaşam alternatifi.',
    highlights: ['Site içi yaşam', 'Kapalı otopark', 'Güvenlik', 'Sosyal tesis'],
    nearby: ['Finans Merkezi hattı', 'Metro bağlantısı', 'AVM ve restoran aksı', 'Kurumsal iş merkezleri']
  },
  {
    id: 'QE-102',
    title: 'Kadıköy’de yüksek tavanlı 2+1 şehir yaşam dairesi',
    price: 9650000,
    formattedPrice: '9.650.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'kadikoy',
    districtLabel: 'Kadıköy',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '2+1',
    sqm: '124 m²',
    floor: '3. Kat',
    image: 'https://images.pexels.com/photos/1643389/pexels-photo-1643389.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Şehir Yaşamı',
    description: 'Kadıköy’ün hareketli kent yaşamı içinde, yaşam kolaylığı ve estetik iç mekan dengesini kuran güçlü konut portföyü.',
    highlights: ['Yüksek tavan', 'Merkezi konum', 'Yenilenmiş iç mekan', 'Günlük yaşam konforu'],
    nearby: ['Sahil aksı', 'Marmaray / metro yakınlığı', 'Kafe ve kültür hattı', 'Yoğun ulaşım avantajı']
  },
  {
    id: 'QE-103',
    title: 'Üsküdar’da boğaz etkili 4+1 aile dairesi',
    price: 17400000,
    formattedPrice: '17.400.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'uskudar',
    districtLabel: 'Üsküdar',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '4+1',
    sqm: '210 m²',
    floor: '5. Kat',
    image: 'https://images.pexels.com/photos/4258272/pexels-photo-4258272.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Aile Prestiji',
    description: 'Geniş aile kullanımına uygun, ferah planlı ve prestij algısı yüksek konut alternatifi.',
    highlights: ['Geniş salon', 'Ebeveyn banyosu', 'Asansör', 'Güçlü lokasyon'],
    nearby: ['Boğaz hattı', 'Tarihi doku', 'Ana bağlantı yolları', 'Eğitim kurumları']
  },
  {
    id: 'QE-104',
    title: 'Maltepe’de sahile yakın kiralık 2+1 daire',
    price: 36500,
    formattedPrice: '36.500 TL',
    type: 'kiralik',
    typeLabel: 'Kiralık',
    district: 'maltepe',
    districtLabel: 'Maltepe',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '2+1',
    sqm: '102 m²',
    floor: '6. Kat',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Hızlı Kiralama',
    description: 'Günlük ulaşım ve sahil kullanımı avantajı ile dengeli kiralama potansiyeline sahip yaşam odaklı portföy.',
    highlights: ['Balkon', 'Açık manzara', 'Taşınmaya hazır', 'Sahil erişimi'],
    nearby: ['Sahil yolu', 'Raylı sistem bağlantısı', 'Sosyal yaşam alanları', 'Alışveriş noktaları']
  },
  {
    id: 'QE-105',
    title: 'Bağcılar’da görünürlüğü yüksek cadde mağazası',
    price: 15200000,
    formattedPrice: '15.200.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'bagcilar',
    districtLabel: 'Bağcılar',
    category: 'ticari',
    categoryLabel: 'Ticari',
    rooms: 'Açık Plan',
    sqm: '190 m²',
    floor: 'Cadde Üzeri',
    image: 'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Ticari Portföy',
    description: 'Yaya akışı ve vitrin görünürlüğü ile ticari marka veya yatırımcı profiline hitap eden güçlü mağaza seçeneği.',
    highlights: ['Cadde cepheli', 'Kurumsal kullanım', 'Yüksek görünürlük', 'Ticari yatırım'],
    nearby: ['Ana arter', 'Yoğun yaya trafiği', 'Toplu taşıma erişimi', 'Ticari yoğunluk']
  },
  {
    id: 'QE-106',
    title: 'Sancaktepe’de site içinde 3+1 aile dairesi',
    price: 7280000,
    formattedPrice: '7.280.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'sancaktepe',
    districtLabel: 'Sancaktepe',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '3+1',
    sqm: '152 m²',
    floor: '7. Kat',
    image: 'https://images.pexels.com/photos/753500/pexels-photo-753500.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Aile Yaşamı',
    description: 'Geniş iç plan, site yaşamı ve aile kullanımına uygun tasarımıyla öne çıkan nitelikli konut alternatifi.',
    highlights: ['Site güvenliği', 'Çocuk oyun alanı', 'Kapalı otopark', 'Merkezi yerleşim'],
    nearby: ['Yeni gelişim alanı', 'Parklar', 'Ana yollara yakın', 'Gündelik yaşam kolaylığı']
  },
  {
    id: 'QE-107',
    title: 'Kadıköy’de butik tasarımlı 1+1 yatırım dairesi',
    price: 6420000,
    formattedPrice: '6.420.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'kadikoy',
    districtLabel: 'Kadıköy',
    category: 'daire',
    categoryLabel: 'Daire',
    rooms: '1+1',
    sqm: '78 m²',
    floor: '2. Kat',
    image: 'https://images.pexels.com/photos/276671/pexels-photo-276671.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Yatırım Portföyü',
    description: 'Lokasyon avantajı ve düzenli talep yapısıyla yatırımcı profiline uygun, kompakt ve güçlü dönüş potansiyeli olan daire.',
    highlights: ['Butik yapı', 'Düşük metrekare verimliliği', 'Yatırım odaklı', 'Merkezi konum'],
    nearby: ['Ulaşım ağları', 'Şehir yaşamı', 'Yeme içme aksı', 'Kira potansiyeli']
  },
  {
    id: 'QE-108',
    title: 'Ataşehir’de ofis kullanımına uygun plaza katı',
    price: 24900000,
    formattedPrice: '24.900.000 TL',
    type: 'satilik',
    typeLabel: 'Satılık',
    district: 'atasehir',
    districtLabel: 'Ataşehir',
    category: 'ticari',
    categoryLabel: 'Ticari',
    rooms: 'Bölünebilir Plan',
    sqm: '340 m²',
    floor: 'Plaza Katı',
    image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=1400',
    stage: 'Kurumsal Kullanım',
    description: 'Profesyonel çalışma alanı arayan şirketler veya yatırımcılar için kurumsal bölgedeki güçlü ticari portföy.',
    highlights: ['Prestijli plaza', 'Otopark', 'Bölünebilir alan', 'Kurumsal çevre'],
    nearby: ['Finans aksı', 'Toplantı ve iş merkezleri', 'Ana ulaşım bağlantıları', 'Kurumsal markalar']
  }
];

const projects = [
  {
    status: 'devam',
    statusLabel: 'Devam Eden Proje',
    title: 'Queen Residence Ataşehir',
    location: 'Ataşehir / İstanbul',
    delivery: '2027 Q1',
    image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Rezidans yaşamı, sosyal alanlar ve kurumsal bölge avantajını buluşturan üst segment proje kurgusu.',
    metrics: [['Ünite', '64 Rezidans'], ['Konsept', 'Premium Yaşam']]
  },
  {
    status: 'devam',
    statusLabel: 'Devam Eden Proje',
    title: 'Queen Select Sancaktepe',
    location: 'Sancaktepe / İstanbul',
    delivery: '2026 Q4',
    image: 'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Aile odaklı, erişim kolaylığı bulunan ve site yaşamını öne çıkaran yeni nesil konut projesi.',
    metrics: [['Ünite', '98 Daire'], ['Konsept', 'Aile Yaşamı']]
  },
  {
    status: 'tamam',
    statusLabel: 'Tamamlanan Proje',
    title: 'Queen Urban Kadıköy',
    location: 'Kadıköy / İstanbul',
    delivery: 'Teslim Edildi',
    image: 'https://images.pexels.com/photos/1643384/pexels-photo-1643384.jpeg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Şehir yaşamını, butik tasarımı ve yatırım dengesini bir araya getiren kompakt yaşam projesi.',
    metrics: [['Ünite', '24 Daire'], ['Konsept', 'Şehir Yaşamı']]
  },
  {
    status: 'tamam',
    statusLabel: 'Tamamlanan Proje',
    title: 'Queen Commerce Bağcılar',
    location: 'Bağcılar / İstanbul',
    delivery: 'Teslim Edildi',
    image: 'https://images.pexels.com/photos/37347/office-sitting-room-executive-sitting.jpg?auto=compress&cs=tinysrgb&w=1400',
    description: 'Ticari görünürlük ve kurumsal kullanım ihtiyacı için yapılandırılmış çağdaş iş ve mağaza projesi.',
    metrics: [['Ünite', '16 Ticari'], ['Konsept', 'İş & Yatırım']]
  }
];

const regionData = {
  atasehir: {
    label: 'ATAŞEHİR',
    title: 'Kurumsal yaşam, rezidans kültürü ve güçlü yatırım algısıyla öne çıkan merkez.',
    text: 'Ataşehir; finans ve yaşam aksının buluştuğu, rezidans, site ve ticari kullanımların dengeli biçimde talep gördüğü premium şehir bölgesidir.',
    image: 'https://images.pexels.com/photos/37347/office-sitting-room-executive-sitting.jpg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Rezidans talebi', 'Kurumsal çevre', 'Yüksek görünürlük']
  },
  kadikoy: {
    label: 'KADIKÖY',
    title: 'Kent yaşamı, kültürel yoğunluk ve yüksek günlük talep ile dinamik bölge.',
    text: 'Kadıköy; yaşam kalitesi, sosyal hareketlilik ve ulaşım kolaylığıyla hem oturum hem yatırım kararlarında güçlü bir merkezdir.',
    image: 'https://images.pexels.com/photos/2119714/pexels-photo-2119714.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Şehir yaşamı', 'Yatırım potansiyeli', 'Yoğun talep']
  },
  uskudar: {
    label: 'ÜSKÜDAR',
    title: 'Tarihi doku ve prestij algısının aile yaşamıyla birleştiği güçlü hat.',
    text: 'Üsküdar, geniş aile kullanımına uygun mülkler ve konum değeri yüksek konutlar için seçkin bir müşteri profiline hitap eder.',
    image: 'https://images.pexels.com/photos/161160/bridge-suspension-bridge-water-boat-161160.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Prestij', 'Tarihi doku', 'Aile yaşamı']
  },
  maltepe: {
    label: 'MALTEPE',
    title: 'Sahil etkisi ve dengeli ulaşım avantajıyla yaşanabilir kıyı hattı.',
    text: 'Maltepe bölgesi; aile kullanımına uygun daireler, sahil etkisi ve günlük yaşam kolaylığıyla sürekli talep alan bir bölgedir.',
    image: 'https://images.pexels.com/photos/3243027/pexels-photo-3243027.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Sahil erişimi', 'Kiralama dengesi', 'Yaşam konforu']
  },
  bagcilar: {
    label: 'BAĞCILAR',
    title: 'Ticari hareketlilik ve yüksek sirkülasyonla yatırımcı profiline hitap eder.',
    text: 'Bağcılar; ticari kullanım, yoğun geçiş ve farklı müşteri segmentlerine hitap eden yapısıyla stratejik yatırım bölgesidir.',
    image: 'https://images.pexels.com/photos/264507/pexels-photo-264507.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Ticari yoğunluk', 'Yüksek sirkülasyon', 'Yatırım odağı']
  },
  sancaktepe: {
    label: 'SANCAKTEPE',
    title: 'Yeni gelişim alanları ve aile yaşamı odaklı site projeleriyle öne çıkan bölge.',
    text: 'Sancaktepe, geniş metrekare, site yaşamı ve erişilebilir premium segment için dikkat çeken gelişim bölgelerinden biridir.',
    image: 'https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg?auto=compress&cs=tinysrgb&w=1400',
    tags: ['Gelişim bölgesi', 'Site yaşamı', 'Aile odaklı']
  }
};

const state = {
  favorites: new Set(JSON.parse(localStorage.getItem('queen-favorites') || '[]')),
  valuationStep: 1,
  projectFilter: 'all'
};

const listingGrid = document.getElementById('listingGrid');
const modalListingGrid = document.getElementById('modalListingGrid');
const resultCount = document.getElementById('resultCount');
const listingDetail = document.getElementById('listingDetail');
const projectsGrid = document.getElementById('projectsGrid');

function saveFavorites() {
  localStorage.setItem('queen-favorites', JSON.stringify([...state.favorites]));
}

function cardTemplate(item) {
  const active = state.favorites.has(item.id) ? 'active' : '';
  return `
    <article class="listing-card reveal visible" data-id="${item.id}">
      <div class="card-media">
        <img src="${item.image}" alt="${item.title}">
        <div class="card-badges">
          <span class="badge">${item.typeLabel}</span>
          <button class="fav-btn ${active}" type="button" data-favorite="${item.id}" aria-label="Favoriye ekle">♥</button>
        </div>
      </div>
      <div class="card-body">
        <div class="card-top">
          <div>
            <h3 class="card-title">${item.title}</h3>
            <div class="card-location">${item.districtLabel} · ${item.stage}</div>
          </div>
          <div class="card-price">${item.formattedPrice}</div>
        </div>
        <div class="card-meta">
          <div><span>Kategori</span><strong>${item.categoryLabel}</strong></div>
          <div><span>Alan</span><strong>${item.sqm}</strong></div>
          <div><span>Plan / Kat</span><strong>${item.rooms}</strong></div>
        </div>
        <div class="card-actions">
          <button type="button" class="btn btn-outline" data-detail="${item.id}">Detay</button>
          <a class="btn btn-solid" href="https://wa.me/905056846107?text=${encodeURIComponent(`Merhaba, ${item.id} numaralı "${item.title}" ilanı hakkında bilgi almak istiyorum.`)}" target="_blank" rel="noopener">WhatsApp</a>
        </div>
      </div>
    </article>
  `;
}

function renderListingGrid(data) {
  listingGrid.innerHTML = data.map(cardTemplate).join('');
}

function renderModalGrid(data) {
  resultCount.textContent = `${data.length} sonuç`;
  modalListingGrid.innerHTML = data.length
    ? data.map(cardTemplate).join('')
    : `<div class="listing-card reveal visible" style="grid-column:1/-1;padding:24px;"><h3 class="card-title">Sonuç bulunamadı.</h3><p class="detail-description">Filtreleri değiştirerek yeniden deneyebilirsiniz.</p></div>`;
}

function applyFilters(filters = {}) {
  return listings.filter((item) => {
    if (filters.type && filters.type !== 'all' && item.type !== filters.type) return false;
    if (filters.district && filters.district !== 'all' && item.district !== filters.district) return false;
    if (filters.category && filters.category !== 'all' && item.category !== filters.category) return false;
    if (filters.price && Number(filters.price) < item.price) return false;
    return true;
  });
}

function projectTemplate(item) {
  return `
    <article class="project-card reveal visible">
      <img src="${item.image}" alt="${item.title}">
      <div class="project-body">
        <span class="project-status">${item.statusLabel}</span>
        <h3 class="project-title">${item.title}</h3>
        <p class="project-desc">${item.description}</p>
        <div class="project-meta">
          <div><span>Lokasyon</span><strong>${item.location}</strong></div>
          <div><span>Durum</span><strong>${item.delivery}</strong></div>
          <div><span>${item.metrics[0][0]}</span><strong>${item.metrics[0][1]}</strong></div>
          <div><span>${item.metrics[1][0]}</span><strong>${item.metrics[1][1]}</strong></div>
        </div>
      </div>
    </article>
  `;
}

function renderProjects(filter = 'all') {
  const data = filter === 'all' ? projects : projects.filter((item) => item.status === filter);
  projectsGrid.innerHTML = data.map(projectTemplate).join('');
}

function showDetail(id) {
  const item = listings.find((entry) => entry.id === id);
  if (!item) return;
  const active = state.favorites.has(item.id) ? 'active' : '';
  listingDetail.innerHTML = `
    <article class="listing-detail-card">
      <div class="listing-gallery"><img src="${item.image}" alt="${item.title}"></div>
      <div class="detail-side">
        <div>
          <span class="badge">${item.typeLabel}</span>
          <h2>${item.title}</h2>
          <div class="detail-price">${item.formattedPrice}</div>
          <p class="detail-description">${item.description}</p>
        </div>
        <div class="detail-meta">
          <div><span>Bölge</span><strong>${item.districtLabel}</strong></div>
          <div><span>Durum</span><strong>${item.stage}</strong></div>
          <div><span>Kategori</span><strong>${item.categoryLabel}</strong></div>
          <div><span>Oda / Kat</span><strong>${item.rooms} · ${item.floor}</strong></div>
          <div><span>Brüt Alan</span><strong>${item.sqm}</strong></div>
          <div><span>İlan No</span><strong>${item.id}</strong></div>
        </div>
        <div class="detail-meta">
          ${item.highlights.map((tag) => `<div><span>Öne Çıkan</span><strong>${tag}</strong></div>`).join('')}
        </div>
        <div class="detail-meta">
          ${item.nearby.map((tag) => `<div><span>Yakın Çevre</span><strong>${tag}</strong></div>`).join('')}
        </div>
        <div class="detail-contact">
          <a href="tel:+905056846107"><small>OFİS SAHİBİ</small><strong>0 (505) 684 61 07</strong></a>
          <a href="tel:+905333368502"><small>DANIŞMAN</small><strong>0 (533) 336 85 02</strong></a>
        </div>
        <div class="detail-actions">
          <button type="button" class="btn btn-outline ${active}" data-favorite="${item.id}">Favoriye Ekle</button>
          <a class="btn btn-solid" href="https://wa.me/905056846107?text=${encodeURIComponent(`Merhaba, ${item.id} numaralı "${item.title}" ilanı hakkında detaylı bilgi almak istiyorum.`)}" target="_blank" rel="noopener">WhatsApp'tan Bilgi Al</a>
        </div>
      </div>
    </article>
  `;
  openModal('listingModal');
}

function updateRegion(regionKey) {
  const region = regionData[regionKey];
  if (!region) return;
  document.getElementById('regionImage').src = region.image;
  document.getElementById('regionImage').alt = `${region.label} bölgesi`;
  document.getElementById('regionLabel').textContent = region.label;
  document.getElementById('regionTitle').textContent = region.title;
  document.getElementById('regionText').textContent = region.text;
  document.getElementById('regionTags').innerHTML = region.tags.map((tag) => `<span>${tag}</span>`).join('');
  document.querySelectorAll('.region-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.region === regionKey));
}

function setupHeroSlider() {
  heroSlides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    if (index === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToHero(index, true));
    heroDots.appendChild(dot);
  });

  document.getElementById('heroPrev').addEventListener('click', () => goToHero(activeHero - 1, true));
  document.getElementById('heroNext').addEventListener('click', () => goToHero(activeHero + 1, true));

  function startHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => goToHero(activeHero + 1), 5200);
  }

  window.startHeroTimer = startHeroTimer;
  startHeroTimer();
}

function goToHero(index, manual = false) {
  activeHero = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, idx) => slide.classList.toggle('active', idx === activeHero));
  [...heroDots.children].forEach((dot, idx) => dot.classList.toggle('active', idx === activeHero));
  if (manual && window.startHeroTimer) window.startHeroTimer();
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModals() {
  document.querySelectorAll('.modal.open').forEach((modal) => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  });
  document.body.style.overflow = '';
}

function readFilterValues() {
  return {
    type: document.getElementById('filterType').value,
    district: document.getElementById('filterDistrict').value,
    category: document.getElementById('filterCategory').value,
    price: document.getElementById('filterPrice').value,
  };
}

function attachGlobalEvents() {
  document.addEventListener('click', (event) => {
    const target = event.target.closest('[data-open], [data-close], [data-detail], [data-favorite], [data-region], [data-project-filter]');
    if (!target) return;

    if (target.dataset.open) {
      if (target.dataset.open === 'search') {
        renderModalGrid(listings);
        openModal('searchModal');
      }
      if (target.dataset.open === 'valuation') openModal('valuationModal');
    }

    if (target.dataset.close !== undefined) closeModals();
    if (target.dataset.detail) showDetail(target.dataset.detail);

    if (target.dataset.favorite) {
      const id = target.dataset.favorite;
      if (state.favorites.has(id)) state.favorites.delete(id); else state.favorites.add(id);
      saveFavorites();
      renderListingGrid(listings);
      if (document.getElementById('searchModal').classList.contains('open')) renderModalGrid(applyFilters(readFilterValues()));
      if (document.getElementById('listingModal').classList.contains('open')) showDetail(id);
    }

    if (target.dataset.region) updateRegion(target.dataset.region);

    if (target.dataset.projectFilter) {
      state.projectFilter = target.dataset.projectFilter;
      document.querySelectorAll('.project-tab').forEach((btn) => btn.classList.toggle('active', btn.dataset.projectFilter === state.projectFilter));
      renderProjects(state.projectFilter);
    }
  });

  document.querySelectorAll('.modal-backdrop').forEach((node) => node.addEventListener('click', closeModals));
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModals(); });
}

function setupSearch() {
  const ids = ['filterType', 'filterDistrict', 'filterCategory', 'filterPrice'];
  ids.forEach((id) => {
    document.getElementById(id).addEventListener('change', () => renderModalGrid(applyFilters(readFilterValues())));
  });

  document.getElementById('clearFilters').addEventListener('click', () => {
    ids.forEach((id) => document.getElementById(id).value = id === 'filterPrice' ? '999999999' : 'all');
    renderModalGrid(listings);
  });

  document.getElementById('quickSearchBtn').addEventListener('click', () => {
    const filters = {
      type: document.getElementById('quickType').value,
      district: document.getElementById('quickDistrict').value,
      category: document.getElementById('quickCategory').value,
      price: '999999999',
    };
    document.getElementById('filterType').value = filters.type;
    document.getElementById('filterDistrict').value = filters.district;
    document.getElementById('filterCategory').value = filters.category;
    document.getElementById('filterPrice').value = '999999999';
    renderModalGrid(applyFilters(filters));
    openModal('searchModal');
  });
}

function setupForms() {
  document.getElementById('contactForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget).entries());
    const message = `Merhaba Queen Emlak,%0A%0AAd Soyad: ${data.name}%0ATelefon: ${data.phone}%0AKonu: ${data.topic}%0A%0ABenimle iletişime geçebilir misiniz?`;
    window.open(`https://wa.me/905056846107?text=${message}`, '_blank');
  });

  const form = document.getElementById('valuationForm');
  const steps = [...form.querySelectorAll('.form-step')];
  const dots = [...document.querySelectorAll('.step-indicator span')];

  function goToStep(step) {
    state.valuationStep = step;
    steps.forEach((item, index) => item.classList.toggle('active', index === step - 1));
    dots.forEach((dot, index) => dot.classList.toggle('active', index <= step - 1));
  }

  form.querySelectorAll('.next-step').forEach((button) => {
    button.addEventListener('click', () => {
      const current = steps[state.valuationStep - 1];
      const requiredFields = [...current.querySelectorAll('[required]')];
      if (!requiredFields.every((field) => field.reportValidity())) return;
      goToStep(Math.min(3, state.valuationStep + 1));
    });
  });

  form.querySelectorAll('.prev-step').forEach((button) => {
    button.addEventListener('click', () => goToStep(Math.max(1, state.valuationStep - 1)));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const message = [
      'Merhaba Queen Emlak,',
      '',
      'Ücretsiz değerleme talebi bırakmak istiyorum.',
      `Bölge: ${data.district}`,
      `Gayrimenkul Tipi: ${data.property}`,
      `İşlem Türü: ${data.goal}`,
      `Brüt m²: ${data.sqm}`,
      `Oda Sayısı: ${data.rooms}`,
      `Beklenen Fiyat: ${data.expectation || '-'}`,
      `Ad Soyad: ${data.name}`,
      `Telefon: ${data.phone}`,
      `Not: ${data.note || '-'}`,
    ].join('\n');
    window.open(`https://wa.me/905056846107?text=${encodeURIComponent(message)}`, '_blank');
    closeModals();
    form.reset();
    goToStep(1);
  });
}

function setupMenu() {
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
  });
  mobileMenu.querySelectorAll('a, button').forEach((node) => {
    node.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });
}

function setupReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.16 });
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

function setupProgress() {
  const progress = document.getElementById('pageProgress');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${ratio}%`;
  };
  onScroll();
  document.addEventListener('scroll', onScroll, { passive: true });
}

renderListingGrid(listings);
renderModalGrid(listings);
renderProjects();
updateRegion('atasehir');
setupHeroSlider();
setupSearch();
setupForms();
setupMenu();
setupReveal();
setupProgress();
attachGlobalEvents();
