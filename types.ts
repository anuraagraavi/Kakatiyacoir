
import { LucideIcon } from 'lucide-react';

export interface NavChild {
  label: string;
  path: string;
  desc?: string;
  icon?: LucideIcon;
}

export interface NavItem {
  label: string;
  path: string;
  children?: NavChild[];
}

export interface StatItem {
  label: string;
  value: string;
  icon: LucideIcon;
}

export interface ProductSpec {
  parameter: string;
  value: string;
  secondaryValue?: string; // For comparison tables
}

export interface LeadershipProfile {
  name: string;
  role: string;
  image: string;
}
