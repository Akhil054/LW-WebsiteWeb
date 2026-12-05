import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Bot,
  Boxes,
  Briefcase,
  Bug,
  Building2,
  CalendarCheck,
  Car,
  ChartColumn,
  ChartLine,
  Check,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  CircleCheck,
  ClipboardCheck,
  Clock,
  Cloud,
  CloudCog,
  CodeXml,
  Coffee,
  Container,
  Cpu,
  CreditCard,
  Database,
  Eye,
  Factory,
  FileText,
  Filter,
  Flame,
  FlaskConical,
  Gauge,
  GitBranch,
  Globe,
  GraduationCap,
  Handshake,
  Headset,
  HeartPulse,
  Hospital,
  House,
  Infinity,
  Info,
  Landmark,
  Laptop,
  Layers,
  LayoutDashboard,
  Lightbulb,
  LoaderCircle,
  Lock,
  Mail,
  MapIcon,
  MapPin,
  Megaphone,
  Menu,
  Mic,
  MonitorSmartphone,
  Network,
  Newspaper,
  Package,
  Palette,
  PencilRuler,
  PenLine,
  Phone,
  Presentation,
  Quote,
  Radar,
  Receipt,
  RefreshCw,
  Rocket,
  Search,
  Server,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  Truck,
  Users,
  Utensils,
  Wallet,
  Workflow,
  Wrench,
  X,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '@/types/icon';
import { cn } from '@/utils/cn';

const ICON_REGISTRY: Record<IconName, LucideIcon> = {
  arrowRight: ArrowRight,
  arrowUpRight: ArrowUpRight,
  award: Award,
  badgeCheck: BadgeCheck,
  bookOpen: BookOpen,
  bot: Bot,
  boxes: Boxes,
  briefcase: Briefcase,
  bug: Bug,
  building: Building2,
  calendarCheck: CalendarCheck,
  car: Car,
  chartColumn: ChartColumn,
  chartLine: ChartLine,
  check: Check,
  chevronDown: ChevronDown,
  chevronRight: ChevronRight,
  circleAlert: CircleAlert,
  circleCheck: CircleCheck,
  clipboardCheck: ClipboardCheck,
  clock: Clock,
  cloud: Cloud,
  cloudCog: CloudCog,
  code: CodeXml,
  coffee: Coffee,
  container: Container,
  cpu: Cpu,
  creditCard: CreditCard,
  database: Database,
  eye: Eye,
  factory: Factory,
  fileText: FileText,
  filter: Filter,
  flame: Flame,
  flask: FlaskConical,
  gauge: Gauge,
  gitBranch: GitBranch,
  globe: Globe,
  graduationCap: GraduationCap,
  handshake: Handshake,
  headset: Headset,
  heartPulse: HeartPulse,
  hospital: Hospital,
  house: House,
  infinity: Infinity,
  info: Info,
  landmark: Landmark,
  laptop: Laptop,
  layers: Layers,
  layoutDashboard: LayoutDashboard,
  lightbulb: Lightbulb,
  loader: LoaderCircle,
  lock: Lock,
  mail: Mail,
  map: MapIcon,
  mapPin: MapPin,
  megaphone: Megaphone,
  menu: Menu,
  mic: Mic,
  monitorSmartphone: MonitorSmartphone,
  network: Network,
  newspaper: Newspaper,
  package: Package,
  palette: Palette,
  pencilRuler: PencilRuler,
  penLine: PenLine,
  phone: Phone,
  presentation: Presentation,
  quote: Quote,
  radar: Radar,
  receipt: Receipt,
  refresh: RefreshCw,
  rocket: Rocket,
  search: Search,
  server: Server,
  share: Share2,
  shieldCheck: ShieldCheck,
  shoppingCart: ShoppingCart,
  smartphone: Smartphone,
  sparkles: Sparkles,
  store: Store,
  target: Target,
  trendingUp: TrendingUp,
  truck: Truck,
  users: Users,
  utensils: Utensils,
  wallet: Wallet,
  workflow: Workflow,
  wrench: Wrench,
  x: X,
  zap: Zap,
};

export type IconSize = 16 | 20 | 24;

interface IconProps {
  name: IconName;
  size?: IconSize;
  className?: string;
  label?: string;
}

export const Icon = ({ name, size = 20, className, label }: IconProps) => {
  const Component = ICON_REGISTRY[name];
  return (
    <Component
      width={size}
      height={size}
      strokeWidth={1.75}
      className={cn('shrink-0', className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
    />
  );
};

interface IconChipProps {
  name: IconName;
  tone?: 'light' | 'dark';
  className?: string;
}

export const IconChip = ({ name, tone = 'light', className }: IconChipProps) => (
  <span
    className={cn(
      'inline-flex size-11 items-center justify-center rounded-input',
      tone === 'light'
        ? 'bg-surface-tint text-primary'
        : 'bg-white/5 text-focus-dark ring-1 ring-white/10',
      className
    )}
  >
    <Icon name={name} size={24} />
  </span>
);
