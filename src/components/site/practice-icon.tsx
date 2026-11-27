import {
  Building2,
  ClipboardCheck,
  Compass,
  FileSearch,
  Gavel,
  Globe2,
  HeartHandshake,
  KeyRound,
  Landmark,
  Plane,
  Shield,
  ShieldCheck,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";
import type { PracticeIcon as IconName } from "@/lib/site-data";

const icons: Record<IconName, LucideIcon> = {
  civil: Landmark,
  corporate: Building2,
  criminal: Gavel,
  defense: Shield,
  bail: KeyRound,
  divorce: HeartHandshake,
  foreign: Globe2,
  nri: Plane,
  risk: ShieldCheck,
  planning: Compass,
  governance: ClipboardCheck,
  response: FileSearch,
};

export function PracticeIcon({ name, ...props }: { name: IconName } & LucideProps) {
  const Icon = icons[name];
  return <Icon strokeWidth={1.25} {...props} />;
}
