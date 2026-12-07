'use client';
import { Icon } from '@/components/ui/Icon';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/content/company';
export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const element = dialog.current;
    if (open) {
      element?.showModal();
      document.body.style.overflow = 'hidden';
    } else {
      element?.close();
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);
  const close = () => {
    setOpen(false);
    toggle.current?.focus();
  };
  const links = navigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      aria-current={
        pathname === item.href ||
        (item.href !== '/' && pathname.startsWith(item.href + '/'))
          ? 'page'
          : undefined
      }
      onClick={close}
    >
      {item.label}
    </Link>
  ));
  return (
    <>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links}
      </nav>
      <button
        ref={toggle}
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpen(true)}
      >
        Menu <Icon name="menu" />
      </button>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        aria-label="Main navigation"
        onCancel={close}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            close();
        }}
      >
        <div className="drawer-head">
          <strong>JASEL COMPANY</strong>
          <button onClick={close} autoFocus>
            Close <Icon name="close" />
          </button>
        </div>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links}
        </nav>
        <div className="drawer-actions">
          <Link
            className="button gold"
            href="/book-consultation"
            onClick={close}
          >
            Book a consultation{' '}
            <span aria-hidden="true">
              <Icon name="arrowUpRight" />
            </span>
          </Link>
          <p className="icon-detail">
            <Icon name="location" /> Malakia · Juba · South Sudan
          </p>
        </div>
      </dialog>
    </>
  );
}
