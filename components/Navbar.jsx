"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FaGoogle } from "react-icons/fa";
import { signIn, signOut, useSession, getProviders } from "next-auth/react";

import CurrencySelector from "@/components/CurrencySelector";
import getUnreadMessageCount from "@/app/actions/getUnreadMessageCount";
import { useGlobalContext } from "@/GlobalContext";
import logo from "@/assets/images/logo-white.png";
import profileDefault from "@/assets/images/profile.png";

const NAV_LINKS = [
  { href: "/", label: "Home", authOnly: false },
  { href: "/properties", label: "Properties", authOnly: false },
  { href: "/properties/add", label: "Add Property", authOnly: true },
];

const PROFILE_LINKS = [
  { href: "/profile", label: "Your Profile" },
  { href: "/properties/saved", label: "Saved Properties" },
];

const BELL_ICON_PATH =
  "M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0";

const LoginButton = ({ provider, mobile = false }) => (
  <button
    type="button"
    onClick={() => signIn(provider.id)}
    className={
      mobile
        ? "my-3 flex w-full items-center rounded-md bg-gray-800 px-3 py-2 text-white hover:bg-gray-900"
        : "flex items-center rounded-md bg-gray-800 px-2 py-2 text-sm font-medium text-white hover:bg-gray-900 sm:px-3"
    }
  >
    {provider.id === "google" && <FaGoogle className="mr-2 text-white" />}
    {mobile ? (
      "Login or Register"
    ) : (
      <>
        <span className="hidden sm:inline">Login or Register</span>
        <span className="sm:hidden">Login</span>
      </>
    )}
  </button>
);

const Navbar = () => {
  const { data: session } = useSession();
  const pathname = usePathname();

  // "?? {}" keeps the navbar from crashing if the provider is missing.
  const { unreadCount = 0, setUnreadCount } = useGlobalContext() ?? {};

  const [providers, setProviders] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const visibleLinks = NAV_LINKS.filter((link) => !link.authOnly || session);
  const badgeText = unreadCount > 99 ? "99+" : unreadCount;

  // Load login providers once.
  useEffect(() => {
    let isMounted = true;

    const loadProviders = async () => {
      try {
        const res = await getProviders();
        if (isMounted) setProviders(res);
      } catch (error) {
        console.error("Failed to load authentication providers:", error);
      }
    };

    loadProviders();

    return () => {
      isMounted = false;
    };
  }, []);

  // Close menus when navigating to another page.
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsProfileOpen(false);
  }, [pathname]);

  // Load the unread count on login and refresh it on every page change.
  useEffect(() => {
    if (!session) {
      setUnreadCount?.(0);
      return;
    }

    let isActive = true;

    getUnreadMessageCount().then((result) => {
      if (isActive) setUnreadCount?.(result.count);
    });

    return () => {
      isActive = false;
    };
  }, [session, pathname, setUnreadCount]);

  const desktopLinkClass = (path) =>
    `${
      pathname === path ? "bg-black" : ""
    } text-white hover:bg-gray-900 rounded-md px-3 py-2 text-sm font-medium`;

  const mobileLinkClass = (path) =>
    `${
      pathname === path
        ? "bg-gray-900 text-white"
        : "text-gray-300 hover:bg-gray-700 hover:text-white"
    } block rounded-md px-3 py-2 text-base font-medium`;

  return (
    <nav className="bg-blue-700 border-b border-blue-500">
      <div className="mx-auto px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          {/* Mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-200 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
              aria-controls="mobile-menu"
              aria-expanded={isMobileMenuOpen}
              aria-label={
                isMobileMenuOpen ? "Close main menu" : "Open main menu"
              }
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    isMobileMenuOpen
                      ? "M6 18 18 6M6 6l12 12"
                      : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  }
                />
              </svg>
            </button>
          </div>

          {/* Logo and desktop navigation */}
          <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
            <Link href="/" className="flex shrink-0 items-center gap-2">
              <Image
                src={logo}
                alt="PropertyPulse Logo"
                className="h-10 w-auto"
                priority
              />
              <span className="ml-2 hidden text-2xl font-bold text-white md:block">
                PropertyPulse
              </span>
            </Link>

            <div className="hidden md:ml-6 md:block">
              <div className="flex items-center space-x-2">
                {visibleLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={desktopLinkClass(link.href)}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right-side actions */}
          <div className="absolute inset-y-0 right-0 flex items-center gap-x-2 pr-2 md:static md:inset-auto md:ml-4 md:gap-x-4 md:pr-0">
            <div className="hidden sm:block">
              <CurrencySelector />
            </div>

            {!session &&
              providers &&
              Object.values(providers).map((provider) => (
                <LoginButton key={provider.id} provider={provider} />
              ))}

            {session && (
              <>
                {/* Messages */}
                <Link
                  href="/messages"
                  className="relative rounded-full bg-gray-800 p-1 text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label={
                    unreadCount > 0
                      ? `Messages, ${unreadCount} unread`
                      : "Messages"
                  }
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={BELL_ICON_PATH}
                    />
                  </svg>

                  {unreadCount > 0 && (
                    <span className="absolute right-0 top-0 inline-flex h-4 min-w-4 translate-x-1/3 -translate-y-1/3 items-center justify-center rounded-full bg-red-600 px-1 text-xs font-bold leading-none text-white">
                      {badgeText}
                    </span>
                  )}
                </Link>

                {/* Profile dropdown */}
                <div className="relative ml-1">
                  <button
                    type="button"
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    className="flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white"
                    id="user-menu-button"
                    aria-expanded={isProfileOpen}
                    aria-haspopup="true"
                  >
                    <span className="sr-only">Open user menu</span>
                    <Image
                      className="h-8 w-8 rounded-full object-cover"
                      src={session.user?.image || profileDefault}
                      alt={session.user?.name || "Profile"}
                      width={32}
                      height={32}
                      unoptimized
                    />
                  </button>

                  {isProfileOpen && (
                    <div
                      className="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="user-menu-button"
                    >
                      {PROFILE_LINKS.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                          role="menuitem"
                        >
                          {link.label}
                        </Link>
                      ))}

                      <button
                        type="button"
                        onClick={() => signOut()}
                        className="block w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-100"
                        role="menuitem"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden" id="mobile-menu">
          <div className="space-y-1 px-2 pb-3 pt-2">
            <div className="px-3 py-3 sm:hidden">
              <CurrencySelector />
            </div>

            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={mobileLinkClass(link.href)}
              >
                {link.label}
              </Link>
            ))}

            {session && (
              <>
                <Link href="/messages" className={mobileLinkClass("/messages")}>
                  Messages{unreadCount > 0 ? ` (${unreadCount})` : ""}
                </Link>

                {PROFILE_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={mobileLinkClass(link.href)}
                  >
                    {link.label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={() => signOut()}
                  className="block w-full rounded-md px-3 py-2 text-left text-base font-medium text-gray-300 hover:bg-gray-700 hover:text-white"
                >
                  Sign Out
                </button>
              </>
            )}

            {!session &&
              providers &&
              Object.values(providers).map((provider) => (
                <LoginButton key={provider.id} provider={provider} mobile />
              ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
