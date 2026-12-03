import {
  Building2,
  Code2,
  Globe,
  Layers,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Workflow,
  type LucideProps,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

const iconMap = {
  Code2,
  Globe,
  Smartphone,
  Building2,
  Layers,
  Sparkles,
  PenTool,
  Workflow,
  ShoppingBag,
  ShieldCheck,
} as const;

interface ServiceIconProps extends LucideProps {
  name: ServiceItem["iconName"];
}

export function ServiceIcon({ name, ...props }: ServiceIconProps) {
  const Icon = iconMap[name];
  return <Icon {...props} />;
}
