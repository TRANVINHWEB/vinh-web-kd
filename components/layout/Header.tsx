"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { HeaderProps, NavItem } from "@/types/navigation";
import { sanitizeHref } from "@/lib/security";

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Trang chủ", href: "/" },
  {
    label: "Sản phẩm",
    href: "/san-pham",
    children: [
      {
        label: "Mật ong khoái rừng chín già",
        href: "/san-pham/mat-ong-khoai-rung-chin-gia",
        description: "Khai thác tổ già tự nhiên, hương thơm đậm, sánh đặc",
      },
      {
        label: "Mật ong ruồi rừng nguyên chất",
        href: "/san-pham/mat-ong-ruoi-rung-nguyen-chat",
        description: "Lượng mật tinh túy, vị thanh dịu, dễ dùng hằng ngày",
      },
      {
        label: "Phấn hoa rừng tự nhiên",
        href: "/san-pham/phan-hoa-rung-tu-nhien",
        description: "Hạt phấn hoa rừng tuyển chọn, dùng kèm mật ong hoặc pha ấm",
      },
      {
        label: "Xem tất cả sản phẩm",
        href: "/san-pham",
        description: "Lọc theo loại mật, dung tích và nhu cầu sử dụng",
      },
    ],
  },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Kiến thức", href: "/blog" },
];

export function Header({
  brandName = "MẬT RỪNG NGUYÊN CHẤT",
  navItems = DEFAULT_NAV_ITEMS,
  cartCount = 0,
  onOpenCart,
  onQuickBuy,
}: HeaderProps) 
{
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>("Sản phẩm");

  const safeCartCount =
    Number.isFinite(cartCount) && cartCount > 0 ? Math.floor(cartCount) : 0;

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-amber-900/15 bg-white/95 backdrop-blur"
      onMouseLeave={() => setHoveredMenu(null)}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="text-base font-bold tracking-tight text-amber-950 sm:text-lg"
          onClick={() => {
            setMobileMenuOpen(false);
            setHoveredMenu(null);
          }}
        >
          {brandName}
        </Link>

        {/* Điều hướng Desktop */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => {
            const safeHref = sanitizeHref(item.href);
            const hasChildren = Array.isArray(item.children) && item.children.length > 0;
            const isOpen = hoveredMenu === item.label;

            if (!hasChildren) {
              return (
                <Link
                  key={item.label}
                  href={safeHref}
                  onMouseEnter={() => setHoveredMenu(null)}
                  className="py-5 text-sm font-medium text-stone-700 transition hover:text-amber-800"
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setHoveredMenu(item.label)}
              >
                <Link
                  href={safeHref}
                  aria-expanded={isOpen}
                  onClick={() => setHoveredMenu(null)}
                  className="inline-flex items-center gap-1 py-5 text-sm font-medium text-stone-700 transition hover:text-amber-800"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-stone-400" aria-hidden="true">
                    ▾
                  </span>
                </Link>

                {/* Dropdown sản phẩm khi hover */}
                {isOpen && (
                  <div
                    role="menu"
                    aria-label={`Danh sách ${item.label}`}
                    className="absolute left-0 top-full z-50 w-80 rounded-xl border border-stone-200 bg-white p-2 shadow-lg"
                  >
                    {item.children!.map((child) => {
                      const childHref = sanitizeHref(child.href, "/san-pham");
                      return (
                        <Link
                          key={child.label}
                          href={childHref}
                          role="menuitem"
                          onClick={() => setHoveredMenu(null)}
                          className="block rounded-lg px-3.5 py-2.5 transition hover:bg-amber-50"
                        >
                          <div className="text-sm font-semibold text-stone-900">
                            {child.label}
                          </div>
                          {child.description && (
                            <p className="mt-0.5 text-xs leading-relaxed text-stone-500">
                              {child.description}
                            </p>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Cụm hành động: Giỏ hàng + Mua ngay + Nút menu Mobile */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {onOpenCart ? (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Mở giỏ hàng"
              className="relative inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 transition hover:border-amber-700 hover:text-amber-900"
            >
              <span>Giỏ hàng</span>
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-amber-800 px-1.5 py-0.5 text-xs font-semibold text-white">
                {safeCartCount}
              </span>
            </button>
          ) : (
            <Link
              href="/thanh-toan"
              aria-label="Xem giỏ hàng và thanh toán"
              className="relative inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 transition hover:border-amber-700 hover:text-amber-900"
            >
              <span>Giỏ hàng</span>
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-amber-800 px-1.5 py-0.5 text-xs font-semibold text-white">
                {safeCartCount}
              </span>
            </Link>
          )}

          {onQuickBuy ? (
            <button
              type="button"
              onClick={onQuickBuy}
              className="hidden rounded-lg bg-amber-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-900 sm:inline-flex"
            >
              Đặt mua ngay
            </button>
          ) : (
            <Link
              href="/san-pham"
              className="hidden rounded-lg bg-amber-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-amber-900 sm:inline-flex"
            >
              Đặt mua ngay
            </Link>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            className="inline-flex items-center justify-center rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium text-stone-800 md:hidden"
          >
            {mobileMenuOpen ? "Đóng" : "Menu"}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-stone-200 bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Điều hướng di động" className="flex flex-col space-y-2">
            {navItems.map((item) => {
              const safeHref = sanitizeHref(item.href);
              const hasChildren = Array.isArray(item.children) && item.children.length > 0;
              const isExpanded = expandedMobileItem === item.label;

              if (!hasChildren) {
                return (
                  <Link
                    key={item.label}
                    href={safeHref}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-lg px-3 py-2 text-base font-medium text-stone-800 hover:bg-amber-50 hover:text-amber-900"
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <div key={item.label} className="rounded-lg border border-stone-100 bg-stone-50/60">
                  <div className="flex items-center justify-between px-3 py-2">
                    <Link
                      href={safeHref}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-base font-medium text-stone-800 hover:text-amber-900"
                    >
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedMobileItem((prev) => (prev === item.label ? null : item.label))
                      }
                      className="rounded px-2 py-1 text-xs font-semibold text-amber-800 hover:bg-amber-100"
                    >
                      {isExpanded ? "Thu gọn" : "Xem thêm"}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="space-y-1 border-t border-stone-200/70 bg-white px-3 py-2">
                      {item.children!.map((child) => {
                        const childHref = sanitizeHref(child.href, "/san-pham");
                        return (
                          <Link
                            key={child.label}
                            href={childHref}
                            onClick={() => setMobileMenuOpen(false)}
                            className="block rounded-md px-2 py-1.5 text-sm font-medium text-stone-700 hover:bg-amber-50 hover:text-amber-900"
                          >
                            {child.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-2">
              {onQuickBuy ? (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onQuickBuy();
                  }}
                  className="w-full rounded-lg bg-amber-800 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-amber-900"
                >
                  Đặt mua ngay
                </button>
              ) : (
                <Link
                  href="/san-pham"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full rounded-lg bg-amber-800 px-4 py-2.5 text-center text-sm font-semibold text-white hover:bg-amber-900"
                >
                  Đặt mua ngay
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}