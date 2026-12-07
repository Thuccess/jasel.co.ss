'use client';

import { Icon } from '@/components/ui/Icon';
import { useEffect, useRef, useState } from 'react';

export function SectionNavigation({
  items,
}: {
  items: { id: string; label: string }[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const navigation = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = document.getElementById('site-top');
    const root = document.documentElement;
    const previousOffset = root.style.getPropertyValue('--reading-offset');
    const sections = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    let frame = 0;
    function update() {
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      const navigationHeight =
        navigation.current?.getBoundingClientRect().height ?? 0;
      navigation.current?.style.setProperty('top', `${headerHeight}px`);
      root.style.setProperty(
        '--reading-offset',
        `${headerHeight + navigationHeight + 24}px`,
      );
      const readingLine =
        Math.max(
          header?.getBoundingClientRect().bottom ?? 0,
          navigation.current?.getBoundingClientRect().bottom ?? 0,
        ) + 40;
      const current = sections
        .map((section) => ({
          id: section.id,
          top: section.getBoundingClientRect().top,
        }))
        .filter((section) => section.top <= readingLine)
        .sort((first, second) => second.top - first.top)[0];
      setActive(current?.id ?? null);
    }
    function schedule() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    }
    update();
    const observer = new ResizeObserver(schedule);
    if (header) observer.observe(header);
    if (navigation.current) observer.observe(navigation.current);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      if (previousOffset)
        root.style.setProperty('--reading-offset', previousOffset);
      else root.style.removeProperty('--reading-offset');
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [items]);
  return (
    <nav
      ref={navigation}
      className="container detail-jumpnav"
      aria-label="On this page"
    >
      <span>On this page</span>
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          aria-current={active === item.id ? 'location' : undefined}
        >
          {item.label}
          <span aria-hidden="true">
            <Icon name="arrowDownRight" />
          </span>
        </a>
      ))}
    </nav>
  );
}
