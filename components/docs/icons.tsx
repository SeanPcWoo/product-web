import { createElement } from 'react';
import {
  BookOpen,
  Bug,
  Cable,
  Code,
  Cpu,
  Gauge,
  Layers,
  Lightbulb,
  Mail,
  MessageSquare,
  Network,
  Package,
  Radio,
  Router,
  Shield,
  Terminal,
  Timer,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react';

/**
 * Icons that MDX pages can reference by name (e.g. `icon="cpu"`).
 * Passing names instead of components keeps MDX free of imports and
 * keeps props serializable across the server/client boundary.
 */
const icons = {
  'book-open': BookOpen,
  bug: Bug,
  cable: Cable,
  code: Code,
  cpu: Cpu,
  gauge: Gauge,
  layers: Layers,
  lightbulb: Lightbulb,
  mail: Mail,
  'message-square': MessageSquare,
  network: Network,
  package: Package,
  radio: Radio,
  router: Router,
  shield: Shield,
  terminal: Terminal,
  timer: Timer,
  workflow: Workflow,
  wrench: Wrench,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;
export type IconProp = IconName | LucideIcon;

export function resolveIcon(icon: IconProp | undefined, fallback: LucideIcon = Cpu): LucideIcon {
  if (!icon) return fallback;
  if (typeof icon === 'string') return icons[icon] ?? fallback;
  return icon;
}

/** 按名称渲染图标（避免在 render 中创建组件变量，满足 React Compiler 规则） */
export function DynamicIcon({
  icon,
  fallback,
  ...props
}: { icon: IconProp | undefined; fallback?: LucideIcon } & React.ComponentProps<LucideIcon>) {
  return createElement(resolveIcon(icon, fallback), props);
}
