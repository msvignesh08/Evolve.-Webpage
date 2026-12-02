import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { SITE_THEMES, SiteThemeId, getSiteThemeMeta } from '../utils/siteThemes';

interface SiteThemeSwitcherProps {
  siteTheme: SiteThemeId;
  onChangeSiteTheme: (theme: SiteThemeId) => void;
  variant?: 'popover' | 'inline';
}

export function SiteThemeSwitcher({
  siteTheme,
  onChangeSiteTheme,
  variant = 'popover',
}: SiteThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [popoverAlign, setPopoverAlign] = useState<'left' | 'right'>('right');
  const containerRef = useRef<HTMLDivElement>(null);
  const activeMeta = getSiteThemeMeta(siteTheme);

  const togglePopover = () => {
    setOpen((prev) => {
      const next = !prev;
      if (next && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const spaceRight = window.innerWidth - rect.left;
        const spaceLeft = rect.right;
        // Prefer right-aligned dropdown if it fits without clipping left edge; otherwise align left
        if (spaceLeft >= 272) {
          setPopoverAlign('right');
        } else if (spaceRight >= 272) {
          setPopoverAlign('left');
        } else {
          setPopoverAlign(spaceRight >= spaceLeft ? 'left' : 'right');
        }
      }
      return next;
    });
  };

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (variant === 'inline') {
    return (
      <div
        role="group"
        aria-label="Site visual theme"
        className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--site-divider)] bg-[var(--site-well-bg)] p-1"
      >
        {SITE_THEMES.map((theme) => {
          const active = theme.id === siteTheme;
          return (
            <button
              key={theme.id}
              type="button"
              onClick={() => onChangeSiteTheme(theme.id)}
              aria-pressed={active}
              className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors touch-manipulation ${
                active
                  ? 'bg-[var(--site-surface-bg)] text-[var(--site-text)] shadow-xs ring-1 ring-[var(--site-control-border)]'
                  : 'text-[var(--site-text-secondary)] hover:text-[var(--site-text)]'
              }`}
            >
              <span
                aria-hidden="true"
                className="relative h-3 w-3 shrink-0 overflow-hidden rounded-[3px] border border-[var(--site-control-border)]"
                style={{ backgroundColor: theme.canvasSwatch }}
              >
                <span
                  className="absolute right-0 bottom-0 h-1.5 w-1.5"
                  style={{ backgroundColor: theme.accentSwatch }}
                />
              </span>
              <span>{theme.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={togglePopover}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Site appearance: ${activeMeta.label}. Switch site theme`}
        className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-lg border border-[var(--site-control-border)] bg-[var(--site-surface-bg)] px-3 py-1.5 text-xs font-medium text-[var(--site-text)] transition-colors hover:bg-[var(--site-control-hover)] active:scale-[0.98] touch-manipulation"
      >
        <span
          aria-hidden="true"
          className="relative h-3.5 w-3.5 shrink-0 overflow-hidden rounded-[3px] border border-[var(--site-control-border)]"
          style={{ backgroundColor: activeMeta.canvasSwatch }}
        >
          <span
            className="absolute right-0 bottom-0 h-1.5 w-1.5"
            style={{ backgroundColor: activeMeta.accentSwatch }}
          />
        </span>
        <span className="text-[var(--site-text-muted)]">Theme:</span>
        <span className="font-semibold">{activeMeta.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[var(--site-text-muted)] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            role="listbox"
            aria-label="Choose site theme"
            className={`glass-surface absolute top-[calc(100%+8px)] z-50 w-64 max-w-[calc(100vw-2rem)] rounded-xl p-1.5 shadow-xl ${
              popoverAlign === 'left' ? 'left-0' : 'right-0'
            }`}
          >
            {(['Light', 'Dark'] as const).map((groupName, gIdx) => (
              <div
                key={groupName}
                className={gIdx > 0 ? 'mt-1.5 border-t border-[var(--site-divider)] pt-1.5' : ''}
              >
                <div className="px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--site-text-muted)]">
                  {groupName}
                </div>
                <div className="space-y-0.5">
                  {SITE_THEMES.filter((t) => t.mode === groupName).map((theme) => {
                    const selected = theme.id === siteTheme;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onChangeSiteTheme(theme.id);
                          setOpen(false);
                        }}
                        className={`flex min-h-[42px] w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-1.5 text-left transition-colors touch-manipulation ${
                          selected
                            ? 'bg-[var(--site-control-hover)] text-[var(--site-text)]'
                            : 'text-[var(--site-text-secondary)] hover:bg-[var(--site-control-bg)] hover:text-[var(--site-text)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            aria-hidden="true"
                            className="relative h-5 w-5 shrink-0 overflow-hidden rounded-[5px] border border-[var(--site-control-border)]"
                            style={{ backgroundColor: theme.canvasSwatch }}
                          >
                            <span
                              className="absolute right-0 bottom-0 h-2.5 w-2.5"
                              style={{ backgroundColor: theme.accentSwatch }}
                            />
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold leading-tight text-[var(--site-text)]">
                              {theme.label}
                            </div>
                            <div className="truncate text-[10px] text-[var(--site-text-muted)]">
                              {theme.description}
                            </div>
                          </div>
                        </div>
                        {selected && (
                          <Check
                            className="h-3.5 w-3.5 shrink-0 text-[var(--site-accent-soft)]"
                            aria-hidden="true"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
