export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface HeaderProps {
  brandName?: string;
  navItems?: NavItem[];
  cartCount?: number;
  onOpenCart?: () => void;
  onQuickBuy?: () => void;
}