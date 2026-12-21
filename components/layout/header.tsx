"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Menu,
  Phone,
  UserRound,
  ShoppingBag,
  LayoutDashboard,
  Home,
  Tags,
  Globe,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { CartTriggerButton } from "@/features/cart/components/cart-trigger-button";
import { SearchBar } from "@/features/catalog/search/components/search-bar";
import { Locale } from "@/app/lib/types/general-types";
import { LanguageSwitcher } from "../shared/language-switcher";

interface HeaderProps {
  locale?: Locale;
  cartItemCount?: number;
  userRole?: "admin" | "owner" | "viewer" | "delivery" | null;
}

export function Header({
  locale = "en",
  cartItemCount = 0,
  userRole,
}: HeaderProps) {
  const isArabic = locale === "ar";

  const isStaff =
    userRole &&
    ["admin", "owner", "viewer", "delivery"].includes(userRole);

  const staffHref =
    userRole === "delivery"
      ? `/${locale}/delivery`
      : `/${locale}/staff`;

  const menuItems = [
    {
      label: isArabic ? "الرئيسية" : "Home",
      href: `/${locale}`,
      icon: Home,
    },
    {
      label: isArabic ? "الأقسام" : "Categories",
      href: `/${locale}/categories`,
      icon: Tags,
    },
    {
      label: isArabic ? "العلامات التجارية" : "Brands",
      href: `/${locale}/brands`,
      icon: Globe,
    },
    {
      label: isArabic ? "حسابي" : "My Account",
      href: `/${locale}/account`,
      icon: UserRound,
    },
    {
      label: isArabic ? "طلباتي" : "My Orders",
      href: `/${locale}/account/orders`,
      icon: ShoppingBag,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-surface/95 backdrop-blur-md">

      {/* Desktop Header */}
      <div className="hidden md:flex mx-auto max-w-7xl h-20 items-center justify-between px-6 lg:px-8">

        <Link
          href={`/${locale}`}
          className="flex items-center"
        >
          <Image
            src="/logo.png"
            alt="Store Logo"
            width={85}
            height={85}
            priority
          />
        </Link>

        <div className="w-[40%]">
          <SearchBar />
        </div>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />

          <Link
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact us on WhatsApp"
            className="flex h-9 w-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-muted"
          >
            <Phone className="size-4" />
          </Link>

          <CartTriggerButton locale={locale} />

          <Link href={`/${locale}/account`}>
            <Button
              variant="outline"
              size="sm"
              className="h-9 gap-1.5 px-3"
            >
              <UserRound className="size-4" />
              <span className="text-xs font-medium">
                Account
              </span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">

        {/* Top Row */}
        <div className="flex h-14 items-center justify-between px-3">

          {/* Burger Menu */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={isArabic ? "فتح القائمة" : "Open menu"}
                />
              }
            >
              <Menu className="size-6" />
            </SheetTrigger>

            <SheetContent
              side={isArabic ? "right" : "left"}
              className="w-[300px] overflow-y-auto px-4"
            >
              <SheetHeader className="border-b pb-4">
                <SheetTitle className="text-start">
                  {isArabic ? "القائمة" : "Menu"}
                </SheetTitle>
              </SheetHeader>

              {/* Navigation */}
              <nav className="flex flex-col gap-1 py-4">

                {menuItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-muted"
                    >
                      <Icon className="size-5 text-muted-foreground" />
                      {item.label}
                    </Link>
                  );
                })}

                {/* Staff Dashboard */}
                {isStaff && (
                  <Link
                    href={staffHref}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-primary transition-colors hover:bg-muted"
                  >
                    <LayoutDashboard className="size-5" />
                    {isArabic ? "لوحة التحكم" : "Dashboard"}
                  </Link>
                )}

              </nav>

              {/* Bottom Actions */}
              <div className="border-t pt-4 space-y-3">

                <div className="flex items-center justify-between px-3">
                  <span className="text-sm font-medium">
                    {isArabic ? "اللغة" : "Language"}
                  </span>

                  <LanguageSwitcher />
                </div>

                <Link
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium transition-colors hover:bg-muted"
                >
                  <Phone className="size-5 text-muted-foreground" />
                  {isArabic ? "تواصل معنا" : "Contact Us"}
                </Link>

              </div>
            </SheetContent>
          </Sheet>

          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center">
            <Image
              src="/logo.png"
              alt="Store Logo"
              width={70}
              height={70}
              priority
            />
          </Link>

          {/* Cart */}
          <CartTriggerButton locale={locale} />

        </div>

        {/* Search Row */}
        <div className="px-3 pb-3">
          <SearchBar />
        </div>

      </div>
    </header>
  );
}