import {
  ArrowRight,
  ArrowUpRight,
  ArrowLeft,
  Building2,
  CalendarClock,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  Cloud,
  Code2,
  Compass,
  Database,
  Globe,
  HeartPulse,
  Layers,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Moon,
  Phone,
  Plug,
  Quote,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  Utensils,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';

/**
 * Registre d'icônes partagé entre le contenu et l'interface.
 * Les contenus MDX référencent l'icône par son nom (`icon: heart-pulse`),
 * ce registre garantit un bundle maîtrisé côté client.
 */
export const iconRegistry = {
  'arrow-right': ArrowRight,
  'arrow-up-right': ArrowUpRight,
  'arrow-left': ArrowLeft,
  'building-2': Building2,
  'calendar-clock': CalendarClock,
  check: Check,
  'chevron-down': ChevronDown,
  'chevron-right': ChevronRight,
  clock: Clock,
  cloud: Cloud,
  'code-2': Code2,
  compass: Compass,
  database: Database,
  globe: Globe,
  'heart-pulse': HeartPulse,
  layers: Layers,
  lock: Lock,
  mail: Mail,
  'map-pin': MapPin,
  menu: Menu,
  'message-circle': MessageCircle,
  monitor: Monitor,
  moon: Moon,
  phone: Phone,
  plug: Plug,
  quote: Quote,
  rocket: Rocket,
  'shield-check': ShieldCheck,
  'shopping-bag': ShoppingBag,
  sparkles: Sparkles,
  sun: Sun,
  target: Target,
  'trending-up': TrendingUp,
  utensils: Utensils,
  workflow: Workflow,
  x: X,
  zap: Zap,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof iconRegistry;

export function hasIcon(name: string): name is IconName {
  return name in iconRegistry;
}

type IconProps = {
  name: IconName;
  className?: string;
  strokeWidth?: number;
  'aria-hidden'?: boolean;
};

export function Icon({ name, className, strokeWidth = 1.75, ...rest }: IconProps) {
  const Component = iconRegistry[name];
  return (
    <Component
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden={rest['aria-hidden'] ?? true}
    />
  );
}
