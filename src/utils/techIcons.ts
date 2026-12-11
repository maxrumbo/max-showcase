import deviconCollection from '@iconify-json/devicon/icons.json';
import { siGooglegemini, siHuggingface, siLeaflet } from 'simple-icons';
import {
  Activity,
  BarChart3,
  Briefcase,
  ClipboardCheck,
  Code2,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  Layers,
  LineChart,
  ListChecks,
  Lock,
  Network,
  Scale,
  ScrollText,
  ShieldAlert,
  ShieldCheck,
  Timer,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-static';

type DeviconEntry = {
  body: string;
  width?: number;
  height?: number;
};

const DEVICONS = deviconCollection.icons as Record<string, DeviconEntry>;

export type TechMeta =
  | { kind: 'devicon'; key: string; tint: string }
  | { kind: 'brand'; path: string; tint: string }
  | { kind: 'lucide'; svg: string; tint: string };

const DEVICON_RULES: Array<{ match: RegExp; key: string; tint: string }> = [
  { match: /^astro/i, key: 'astro', tint: 'light-dark(#e34c13, #ff7a45)' },
  { match: /^react/i, key: 'react', tint: 'light-dark(#0284c7, #61dafb)' },
  { match: /next\.?js/i, key: 'nextjs', tint: 'var(--text-primary)' },
  { match: /\.net/i, key: 'dot-net', tint: 'light-dark(#6d28d9, #a78bfa)' },
  { match: /^go\b/i, key: 'go', tint: 'light-dark(#007d9c, #38bdf8)' },
  { match: /^c#$/i, key: 'csharp', tint: 'light-dark(#6d28d9, #a78bfa)' },
  { match: /^c$/i, key: 'c', tint: 'light-dark(#1d4ed8, #60a5fa)' },
  { match: /^java$/i, key: 'java', tint: 'light-dark(#c2410c, #fb923c)' },
  { match: /^python/i, key: 'python', tint: 'light-dark(#2563eb, #60a5fa)' },
  { match: /fastapi/i, key: 'fastapi', tint: 'light-dark(#0d9488, #2dd4bf)' },
  { match: /laravel/i, key: 'laravel', tint: 'light-dark(#dc2626, #f87171)' },
  { match: /^php/i, key: 'php', tint: 'light-dark(#4f46e5, #818cf8)' },
  { match: /node\.?js/i, key: 'nodejs', tint: 'light-dark(#15803d, #4ade80)' },
  { match: /express/i, key: 'express', tint: 'var(--text-primary)' },
  { match: /capacitor/i, key: 'capacitor', tint: 'light-dark(#0369a1, #38bdf8)' },
  { match: /tailwind/i, key: 'tailwindcss', tint: 'light-dark(#0891b2, #22d3ee)' },
  { match: /postgres/i, key: 'postgresql', tint: 'light-dark(#1d4ed8, #60a5fa)' },
  { match: /sqlite/i, key: 'sqlite', tint: 'light-dark(#0369a1, #38bdf8)' },
  { match: /mysql/i, key: 'mysql', tint: 'light-dark(#0369a1, #38bdf8)' },
  { match: /mongodb/i, key: 'mongodb', tint: 'light-dark(#15803d, #4ade80)' },
  { match: /redis/i, key: 'redis', tint: 'light-dark(#dc2626, #f87171)' },
  { match: /rabbitmq/i, key: 'rabbitmq', tint: 'light-dark(#ea580c, #fb923c)' },
  { match: /firebase/i, key: 'firebase', tint: 'light-dark(#d97706, #fbbf24)' },
  { match: /docker/i, key: 'docker', tint: 'light-dark(#0284c7, #38bdf8)' },
  { match: /actions/i, key: 'githubactions', tint: 'light-dark(#2563eb, #60a5fa)' },
  { match: /github/i, key: 'github', tint: 'var(--text-primary)' },
  { match: /^git\b/i, key: 'git', tint: 'light-dark(#ea580c, #f97316)' },
  { match: /postman/i, key: 'postman', tint: 'light-dark(#ea580c, #fb923c)' },
  { match: /swagger/i, key: 'swagger', tint: 'light-dark(#4d7c0f, #a3e635)' },
  { match: /cloudflare/i, key: 'cloudflare', tint: 'light-dark(#d97706, #fb923c)' },
  { match: /notion/i, key: 'notion', tint: 'var(--text-primary)' },
  { match: /typescript/i, key: 'typescript', tint: 'light-dark(#2563eb, #60a5fa)' },
  { match: /javascript/i, key: 'javascript', tint: 'light-dark(#ca8a04, #facc15)' },
  { match: /scikit/i, key: 'scikitlearn', tint: 'light-dark(#d97706, #fb923c)' },
  { match: /jupyter/i, key: 'jupyter', tint: 'light-dark(#ea580c, #fb923c)' },
  { match: /numpy/i, key: 'numpy', tint: 'light-dark(#0369a1, #38bdf8)' },
  { match: /pandas/i, key: 'pandas', tint: 'light-dark(#4338ca, #818cf8)' },
  { match: /matplotlib/i, key: 'matplotlib', tint: 'light-dark(#0369a1, #38bdf8)' },
];

const SIMPLE_ICON_RULES: Array<{ match: RegExp; path: string; tint: string }> = [
  { match: /gemini/i, path: siGooglegemini.path, tint: 'light-dark(#2563eb, #60a5fa)' },
  { match: /leaflet/i, path: siLeaflet.path, tint: 'light-dark(#15803d, #4ade80)' },
  { match: /indobert|huggingface/i, path: siHuggingface.path, tint: 'light-dark(#ca8a04, #facc15)' },
];

const LUCIDE_RULES: Array<{ match: RegExp; svg: string; tint: string }> = [
  { match: /aes|vault|jwt|auth/i, svg: Lock, tint: 'light-dark(#0f766e, #2dd4bf)' },
  { match: /signalr|realtime|fcm/i, svg: Zap, tint: 'light-dark(#d97706, #fbbf24)' },
  { match: /pytest|postman|test|297/i, svg: FlaskConical, tint: 'light-dark(#15803d, #4ade80)' },
  { match: /5-fold|cv|rmse|ndcg/i, svg: LineChart, tint: 'light-dark(#7c3aed, #a78bfa)' },
  { match: /isolationforest|ridge|ease|als|ml|nlp/i, svg: Cpu, tint: 'light-dark(#4f46e5, #818cf8)' },
  { match: /sprint/i, svg: Timer, tint: 'light-dark(#2563eb, #60a5fa)' },
  { match: /\bbpmn\b|\bflow\b/i, svg: Network, tint: 'light-dark(#1e40af, #7aa2f7)' },
  { match: /requirement/i, svg: ClipboardCheck, tint: 'light-dark(#0284c7, #38bdf8)' },
  { match: /pareto|root|analytics/i, svg: BarChart3, tint: 'light-dark(#7c3aed, #a78bfa)' },
  { match: /value-added|value/i, svg: TrendingUp, tint: 'light-dark(#15803d, #4ade80)' },
  { match: /queuing/i, svg: Activity, tint: 'light-dark(#0891b2, #22d3ee)' },
  { match: /business case|case/i, svg: Briefcase, tint: 'light-dark(#b45309, #fbbf24)' },
  { match: /charter/i, svg: ScrollText, tint: 'light-dark(#4338ca, #818cf8)' },
  { match: /wbs/i, svg: ListChecks, tint: 'light-dark(#0d9488, #2dd4bf)' },
  { match: /gap|risk/i, svg: ShieldAlert, tint: 'light-dark(#dc2626, #f87171)' },
  { match: /cobit|weill|governance/i, svg: Scale, tint: 'light-dark(#0f766e, #2dd4bf)' },
  { match: /nist|pojk|pdp/i, svg: ShieldCheck, tint: 'light-dark(#1e40af, #7aa2f7)' },
  { match: /\bbpr\b|heuristic|sdlc/i, svg: Workflow, tint: 'light-dark(#1e40af, #7aa2f7)' },
  { match: /csv|register/i, svg: FileText, tint: 'light-dark(#b45309, #fbbf24)' },
  { match: /sql|db|alembic/i, svg: Database, tint: 'light-dark(#0369a1, #38bdf8)' },
  { match: /team|lead|mentor|sync|stakeholder/i, svg: Users, tint: 'light-dark(#0369a1, #38bdf8)' },
  { match: /architecture|layer|stack|zustand|structure/i, svg: Layers, tint: 'light-dark(#1e40af, #7aa2f7)' },
];

export function getTechMeta(label: string): TechMeta {
  const devicon = DEVICON_RULES.find((item) => item.match.test(label) && DEVICONS[item.key]);
  if (devicon) {
    return { kind: 'devicon', key: devicon.key, tint: devicon.tint };
  }
  const simple = SIMPLE_ICON_RULES.find((item) => item.match.test(label));
  if (simple) {
    return { kind: 'brand', path: simple.path, tint: simple.tint };
  }
  const lucide = LUCIDE_RULES.find((item) => item.match.test(label));
  return {
    kind: 'lucide',
    svg: lucide?.svg ?? Code2,
    tint: lucide?.tint ?? 'light-dark(#1e40af, #7aa2f7)',
  };
}

let svgUid = 0;

export function renderDeviconSvg(key: string, size: number): string {
  const entry = DEVICONS[key];
  if (!entry) return '';

  const suffix = `di_${++svgUid}`;
  let body = entry.body;

  // Scope internal gradient/clipPath IDs so hidden or repeated icons never collide.
  const ids = new Set<string>();
  body.replace(/\bid="([^"]+)"/g, (_, id) => {
    ids.add(id);
    return '';
  });
  for (const id of ids) {
    const nextId = `${id}_${suffix}`;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    body = body
      .replace(new RegExp(`id="${escaped}"`, 'g'), `id="${nextId}"`)
      .replace(new RegExp(`url\\(#${escaped}\\)`, 'g'), `url(#${nextId})`)
      .replace(new RegExp(`href="#${escaped}"`, 'g'), `href="#${nextId}"`);
  }

  // Keep dark monochrome paths legible on both Light and Dark surfaces.
  if (key === 'github') {
    body = body.replace(/fill="#181616"/g, 'fill="currentColor"');
  } else if (key === 'express') {
    body = body.replace(/<path /g, '<path fill="currentColor" ');
  } else if (key === 'astro') {
    body = body.replace(/fill="url\(#SVGT3rCiA8E[^"]*\)"/, 'fill="currentColor"');
  } else if (key === 'nextjs') {
    body = body.replace(
      '<circle cx="64" cy="64" r="64"/>',
      '<circle cx="64" cy="64" r="62" fill="#111111" stroke="light-dark(transparent, rgba(255,255,255,0.24))" stroke-width="3"/>'
    );
  }

  const w = entry.width ?? 128;
  const h = entry.height ?? 128;
  return `<svg width="${size}" height="${size}" viewBox="0 0 ${w} ${h}" aria-hidden="true" class="tech-icon tech-icon--native">${body}</svg>`;
}
