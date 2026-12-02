"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import type { Header as HeaderData } from "@/payload-types";

type NavItem = NonNullable<HeaderData["navItems"]>[number];
type NavLink = { label: string; link?: string | null };
export type Language = { label: string; flag: string; link?: string | null };

const MOBILE = "(max-width: 959px)";
const HOVER_DELAY = 50;

function useIsMobile() {
  return useSyncExternalStore(
    (onChange) => {
      const query = matchMedia(MOBILE);
      query.addEventListener("change", onChange);
      return () => query.removeEventListener("change", onChange);
    },
    () => matchMedia(MOBILE).matches,
    () => false,
  );
}

const Arrow = ({ dir }: { dir: "down" | "right" }) => <i className={`fa fa-angle-${dir} fa-dropdown`} />;

/** Top-level item with a dropdown: hover/focus on desktop, tap-to-expand on mobile. */
function Dropdown({
  id,
  className,
  label,
  title,
  href,
  menuClass,
  open,
  setOpen,
  mobile,
  children,
}: {
  id?: string;
  className: string;
  label: ReactNode;
  title: string;
  href?: string;
  menuClass: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  mobile: boolean;
  children: ReactNode;
}) {
  const menu = useRef<HTMLUListElement>(null);
  const wasOpen = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Hidden via inline display so the theme keeps control of the open state (block vs table).
  useEffect(() => {
    const el = menu.current!;
    const changed = wasOpen.current !== open;
    wasOpen.current = open;
    if (open) el.style.display = "";
    if (!mobile || !changed) {
      if (!open) el.style.display = "none";
      return;
    }
    const heights = [{ height: "0px" }, { height: `${el.scrollHeight}px` }];
    el.style.overflow = "hidden";
    const animation = el.animate(open ? heights : heights.reverse(), { duration: open ? 400 : 200, easing: "cubic-bezier(0.85, 0, 0.15, 1)" });
    animation.onfinish = () => {
      el.style.overflow = "";
      if (!open) el.style.display = "none";
    };
    return () => {
      animation.cancel();
      el.style.overflow = "";
    };
  }, [open, mobile]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const hover = (next: boolean) => {
    if (mobile) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), HOVER_DELAY);
  };

  const onClick = (e: MouseEvent) => {
    // On mobile the first tap opens the submenu; a second one follows the link, if there is one.
    if (!href || (mobile && !open)) e.preventDefault();
    if (mobile) setOpen(!open);
  };

  return (
    <li
      id={id}
      className={`menu-item menu-item-has-children ${className}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && hover(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && hover(false)}
      onFocus={(e) => !mobile && e.target.matches(":focus-visible") && setOpen(true)}
      onBlur={(e) => !mobile && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
      onPointerUp={(e) => {
        // Touch screens wide enough for the desktop menu have no hover.
        if (!mobile && e.pointerType !== "mouse" && !menu.current!.contains(e.target as Node)) setOpen(!open);
      }}
    >
      <a href={href ?? "#"} title={title} aria-expanded={open} aria-haspopup="true" className={open ? "highlighted" : undefined} onClick={onClick}>
        {label}
        <Arrow dir="down" />
      </a>
      <ul
        ref={menu}
        className={`${menuClass} sm-nowrap ${open ? "open-animated" : ""}`}
        style={mobile ? undefined : { zIndex: 2, width: "auto", minWidth: "13em", maxWidth: "20em", top: "100%", marginTop: 1 }}
      >
        {children}
      </ul>
    </li>
  );
}

function Leaf({ link }: { link: NavLink }) {
  return (
    <li className="menu-item">
      <a title={link.label} href={link.link || undefined}>
        {link.label}
        <Arrow dir="right" />
      </a>
    </li>
  );
}

function Flag({ src, label }: { src: string; label: string }) {
  return (
    <span className="pll-switcher-flag" style={{ display: "inline-block", flexShrink: 0, width: 18, overflow: "hidden", aspectRatio: "3/2" }}>
      <img src={src} alt={label} width={18} height={12} style={{ display: "block", objectFit: "cover", width: "100%", height: "100%" }} />
    </span>
  );
}

export function Header({ logo, navItems, languages }: { logo: string; navItems: NavItem[]; languages: Language[] }) {
  const mobile = useIsMobile();
  const [openItem, setOpenItem] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const header = useRef<HTMLElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState(0);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 0);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobile) return;
    setMenuOpen(false);
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!header.current!.contains(e.target as Node)) setOpenItem(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [mobile]);

  useEffect(() => {
    // Track the content so the panel grows with expanded submenus.
    const observer = new ResizeObserver(([entry]) => setMenuHeight(entry.target.getBoundingClientRect().height));
    observer.observe(inner.current!);
    return () => observer.disconnect();
  }, []);

  const item = (key: string) => ({
    open: openItem === key,
    setOpen: (open: boolean) => setOpenItem((current) => (open ? key : current === key ? null : current)),
    mobile,
  });

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
    setOpenItem(null);
  };

  return (
    <div className="menu-wrapper menu-sticky with-header">
      <header
        ref={header}
        id="masthead"
        className={`navbar menu-primary menu-light submenu-light style-light-original menu-with-logo ${stuck ? "is_stuck" : ""}`}
      >
        <div className="menu-container style-color-xsdn-bg menu-borders">
          <div className="row-menu limit-width">
            <div className="row-menu-inner">
              <div id="logo-container-mobile" className="col-lg-0 logo-container middle">
                <div id="main-logo" className="navbar-header style-light">
                  <Link href="/" className="navbar-brand">
                    <div className="logo-image main-logo logo-light" style={{ height: 30 }}>
                      <img src={logo} alt="Opia" width={1241} height={397} className="img-responsive" fetchPriority="high" />
                    </div>
                  </Link>
                </div>
                <div className="mmb-container">
                  <div
                    className={`mobile-menu-button mobile-menu-button-light lines-button x2 ${menuOpen ? "close" : ""}`}
                    role="button"
                    tabIndex={0}
                    aria-label="Menu"
                    aria-expanded={menuOpen}
                    onClick={toggleMenu}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      toggleMenu();
                    }}
                  >
                    <span className="lines" />
                  </div>
                </div>
              </div>
              <div
                className={`col-lg-12 main-menu-container middle ${menuOpen ? "open-items" : ""}`}
                style={mobile ? { height: menuOpen ? menuHeight : 0 } : undefined}
                inert={mobile && !menuOpen}
              >
                <div className="menu-horizontal menu-dd-shadow-xs">
                  <div ref={inner} className="menu-horizontal-inner">
                    <nav className="nav navbar-nav navbar-main navbar-nav-last" aria-label="Main">
                      <ul id="menu-main-menu-uk" className="menu-primary-inner menu-smart sm">
                        {navItems.map((navItem) => {
                          const key = navItem.id ?? navItem.label;
                          if (navItem.type === "mega")
                            return (
                              <Dropdown key={key} className="mega-menu" label={navItem.label} title={navItem.label} href={navItem.link ?? undefined} menuClass="mega-menu-inner in-mega mega-menu-three" {...item(key)}>
                                {navItem.columns?.map((column, c) => (
                                  <li key={column.id ?? c} className="menu-item menu-item-has-children dropdown">
                                    <ul className="drop-menu">
                                      {column.groups?.map((group) => (
                                        <li key={group.id ?? group.label} className="menu-item menu-item-has-children dropdown">
                                          <a title={group.label} href={group.link || undefined}>
                                            {group.label}
                                            <Arrow dir="down" />
                                          </a>
                                          <ul className="drop-menu">
                                            {group.links?.map((link) => (
                                              <Leaf key={link.id ?? link.label} link={link} />
                                            ))}
                                          </ul>
                                        </li>
                                      ))}
                                    </ul>
                                  </li>
                                ))}
                              </Dropdown>
                            );
                          if (navItem.type === "dropdown")
                            return (
                              <Dropdown key={key} className="dropdown menu-item-link" label={navItem.label} title={navItem.label} href={navItem.link ?? undefined} menuClass="drop-menu" {...item(key)}>
                                {navItem.children?.map((child) => (
                                  <Leaf key={child.id ?? child.label} link={child} />
                                ))}
                              </Dropdown>
                            );
                          return (
                            <li key={key} className="menu-item menu-item-link">
                              <a title={navItem.label} href={navItem.link || undefined}>
                                {navItem.label}
                                <Arrow dir="right" />
                              </a>
                            </li>
                          );
                        })}
                        {languages.length > 0 && (
                          <Dropdown
                            id="menu-item-1040"
                            className="lang-item current-menu-parent dropdown menu-item-link"
                            label={<Flag src={languages[0].flag} label={languages[0].label} />}
                            title="Language"
                            href={languages[0].link ?? undefined}
                            menuClass="drop-menu"
                            {...item("language")}
                          >
                            {languages.map((language) => (
                              <li key={language.label} className="menu-item">
                                <a title={language.label} href={language.link || undefined}>
                                  <Flag src={language.flag} label={language.label} />
                                  <Arrow dir="right" />
                                </a>
                              </li>
                            ))}
                          </Dropdown>
                        )}
                      </ul>
                    </nav>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
