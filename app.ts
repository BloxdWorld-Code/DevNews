type NewsSentiment = 'good' | 'bad';
type FilterMode = 'all' | NewsSentiment;

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  sentiment: NewsSentiment;
  tag: string;
  timestamp: string;
  isGenerated: boolean;
}

interface NewsTemplate {
  title: string;
  summary: string;
  tag: string;
}

let newsFeed: NewsArticle[] = [
  {
    id: 'seed-1',
    title: 'TypeScript 6.0 Beta Cuts Build Times by 42% Across Monorepos',
    summary: 'The compiler team introduced a parallel type-checker that drastically lowers memory usage on large workspaces.',
    sentiment: 'good',
    tag: 'TYPESCRIPT',
    timestamp: '12 mins ago',
    isGenerated: false
  },
  {
    id: 'seed-2',
    title: 'Critical Zero-Day RCE Discovered in Popular Node.js HTTP Parser',
    summary: 'Maintainers urge immediate patching after researchers demonstrated remote code execution via malformed chunked headers.',
    sentiment: 'bad',
    tag: 'SECURITY',
    timestamp: '38 mins ago',
    isGenerated: false
  },
  {
    id: 'seed-3',
    title: 'Major Cloud Provider Raises Egress Bandwidth Fees by 35%',
    summary: 'Startups hosting media-heavy workloads report sudden bill spikes following unannounced pricing tier adjustments.',
    sentiment: 'bad',
    tag: 'CLOUD / INFRA',
    timestamp: '1 hour ago',
    isGenerated: false
  },
  {
    id: 'seed-4',
    title: 'PostgreSQL 19 Adds Native Vector Indexing With Zero Extensions',
    summary: 'Built-in HNSW index support lands in core, eliminating external dependencies for similarity search.',
    sentiment: 'good',
    tag: 'DATABASE',
    timestamp: '2 hours ago',
    isGenerated: false
  },
  {
    id: 'seed-5',
    title: 'Open-Source Maintainer Archives 40M/Week NPM Package Without Warning',
    summary: 'Thousands of CI/CD pipelines broke overnight after a foundational CLI utility was deprecated without a successor.',
    sentiment: 'bad',
    tag: 'OPEN SOURCE',
    timestamp: '3 hours ago',
    isGenerated: false
  },
  {
    id: 'seed-6',
    title: 'WebGPU Hits 98% Cross-Browser Support on Desktop and Mobile',
    summary: 'All major rendering engines complete final spec compliance, unlocking native-speed 3D and local compute in the browser.',
    sentiment: 'good',
    tag: 'WEB PLATFORM',
    timestamp: '5 hours ago',
    isGenerated: false
  }
];

const goodTemplates: NewsTemplate[] = [
  {
    title: 'Rust Compiler Team Ships Sub-Second Incremental Linking on Linux',
    summary: 'New default linker integration cuts debug rebuild loops down to milliseconds for mid-sized crates.',
    tag: 'RUST'
  },
  {
    title: 'SQLite Announces Official Multi-Threaded Write Mode',
    summary: 'Concurrent write bottlenecks are now eliminated for edge and embedded web applications.',
    tag: 'DATABASE'
  },
  {
    title: 'Browser Vendors Agree on Unified CSS Masonry Layout Spec',
    summary: 'Native grid masonry is shipping without vendor prefixes across all major rendering engines.',
    tag: 'CSS / UI'
  },
  {
    title: 'New Open-Source Local Coding Model Runs Smoothly on 16GB RAM',
    summary: 'Developers can now run low-latency autocomplete and refactoring tools completely offline.',
    tag: 'DEVTOOLS'
  }
];

const badTemplates: NewsTemplate[] = [
  {
    title: 'Supply Chain Attack Injects Credential Stealer Into Popular Editor Theme',
    summary: 'Over 80,000 developers were exposed to a malicious post-install script disguised as a telemetry update.',
    tag: 'SECURITY'
  },
  {
    title: 'US-East-1 DNS Outage Takes Down Auth Providers for 4 Hours',
    summary: 'Cascading timeouts locked users out of SaaS dashboards globally during peak business hours.',
    tag: 'OUTAGE'
  },
  {
    title: 'Container Registry Introduces Strict 10-Pull/Hour Free Tier Limit',
    summary: 'Automated Kubernetes deployments began failing with 429 Too Many Requests errors across unauthenticated nodes.',
    tag: 'DEVOPS'
  },
  {
    title: 'Mobile Browser Update Quietly Breaks IndexedDB Persistence in PWAs',
    summary: 'Offline-first web apps report unexpected cache eviction after seven days of user inactivity.',
    tag: 'BROWSERS'
  }
];

let currentFilter: FilterMode = 'all';

function getElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Missing required DOM element: #${id}`);
  }
  return el as T;
}

const newsGrid = getElement<HTMLElement>('news-grid');
const generateBtn = getElement<HTMLButtonElement>('generate-btn');
const countAll = getElement<HTMLElement>('count-all');
const countGood = getElement<HTMLElement>('count-good');
const countBad = getElement<HTMLElement>('count-bad');
const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-btn');

function generateId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function updateCounters(): void {
  const goodCount = newsFeed.filter((item) => item.sentiment === 'good').length;
  const badCount = newsFeed.filter((item) => item.sentiment === 'bad').length;

  countAll.textContent = String(newsFeed.length);
  countGood.textContent = String(goodCount);
  countBad.textContent = String(badCount);
}

function renderNews(): void {
  updateCounters();

  const visibleArticles =
    currentFilter === 'all'
      ? newsFeed
      : newsFeed.filter((article) => article.sentiment === currentFilter);

  newsGrid.innerHTML = '';

  for (const article of visibleArticles) {
    const isGood = article.sentiment === 'good';
    const card = document.createElement('article');
    card.className = `news-card ${isGood ? 'card-good' : 'card-bad'}${
      article.isGenerated ? ' animate-slide-in' : ''
    }`;

    const header = document.createElement('div');
    header.className = 'card-header';

    const badge = document.createElement('span');
    badge.className = `badge ${isGood ? 'badge-good' : 'badge-bad'}`;
    badge.textContent = isGood ? '▲ GOOD NEWS' : '▼ BAD NEWS';

    const tag = document.createElement('span');
    tag.className = 'card-tag';
    tag.textContent = article.tag;

    header.append(badge, tag);

    const title = document.createElement('h3');
    title.className = 'card-title';
    title.textContent = article.title;

    const summary = document.createElement('p');
    summary.className = 'card-summary';
    summary.textContent = article.summary;

    const topSection = document.createElement('div');
    topSection.append(header, title, summary);

    const footer = document.createElement('div');
    footer.className = 'card-footer';

    const time = document.createElement('span');
    time.textContent = article.timestamp;

    const source = document.createElement('span');
    if (article.isGenerated) {
      source.className = 'synthesized-label';
      source.textContent = '● GENERATED';
    } else {
      source.textContent = 'VERIFIED FEED';
    }

    footer.append(time, source);
    card.append(topSection, footer);
    newsGrid.appendChild(card);
  }
}

function handleGenerateNews(): void {
  const isGood = Math.random() >= 0.5;
  const pool = isGood ? goodTemplates : badTemplates;
  const chosen = pool[Math.floor(Math.random() * pool.length)];

  const newArticle: NewsArticle = {
    id: generateId(),
    title: chosen.title,
    summary: chosen.summary,
    sentiment: isGood ? 'good' : 'bad',
    tag: chosen.tag,
    timestamp: 'Just now',
    isGenerated: true
  };

  newsFeed = newsFeed.map((item) => ({ ...item, isGenerated: false }));
  newsFeed.unshift(newArticle);
  renderNews();
}

generateBtn.addEventListener('click', handleGenerateNews);

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');

    const selected = button.dataset.filter;
    if (selected === 'good' || selected === 'bad' || selected === 'all') {
      currentFilter = selected;
    } else {
      currentFilter = 'all';
    }

    renderNews();
  });
});

renderNews();
