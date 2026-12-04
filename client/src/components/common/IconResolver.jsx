import {
  Award,
  Code2,
  Globe,
  Layout,
  LayoutGrid,
  Package,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';

const ICON_MAP = {
  Award,
  Code2,
  Globe,
  Layout,
  LayoutGrid,
  Package,
  RefreshCw,
  Server,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
};

export default function IconResolver({ name, className = 'w-5 h-5' }) {
  const Icon = ICON_MAP[name] || Sparkles;
  return <Icon className={className} />;
}
