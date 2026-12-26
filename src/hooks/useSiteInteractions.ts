import { useEffect } from 'react';
import emailjs from '@emailjs/browser';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_r6j5zbl';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_wcczm6i';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'TS2QgRasTMNpMwFqd';

type FieldKey = 'name' | 'email' | 'phone' | 'company' | 'service' | 'message';
type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

/**
 * Ports the exact static site's interaction script into React.
 * The effect is cleanup-safe and idempotent under React StrictMode:
 * headline splitting is guarded, while listeners/observers/timers are removed.
 */
export function useSiteInteractions(routeKey = '/') {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const cleanups: Array<() => void> = [];
    const timers = new Set<number>();
    const frames = new Set<number>();

    const later = (callback: () => void, delay: number) => {
      const id = window.setTimeout(() => {
        timers.delete(id);
        callback();
      }, delay);
      timers.add(id);
      return id;
    };
    const nextFrame = (callback: FrameRequestCallback) => {
      const id = requestAnimationFrame((time) => {
        frames.delete(id);
        callback(time);
      });
      frames.add(id);
      return id;
    };
    const on = <K extends keyof WindowEventMap>(
      target: Window,
      type: K,
      listener: (event: WindowEventMap[K]) => void,
      options?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, listener as EventListener, options);
      cleanups.push(() => target.removeEventListener(type, listener as EventListener, options));
    };
    const onElement = (
      target: EventTarget,
      type: string,
      listener: EventListener,
      options?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, listener, options);
      cleanups.push(() => target.removeEventListener(type, listener, options));
    };

    nextFrame(() => {
      nextFrame(() => document.body.classList.add('loaded'));
    });

    /* ---------- Split headlines into rising words ---------- */
    document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
      if (el.dataset.splitDone === 'true') {
        el.classList.add('split');
        return;
      }
      let index = 0;
      const wrapWords = (node: Node) => {
        Array.from(node.childNodes).forEach((child) => {
          if (child.nodeType === Node.TEXT_NODE) {
            const frag = document.createDocumentFragment();
            (child.textContent ?? '').split(/(\s+)/).forEach((part) => {
              if (!part) return;
              if (/^\s+$/.test(part)) {
                frag.appendChild(document.createTextNode(' '));
                return;
              }
              const word = document.createElement('span');
              word.className = 'w';
              const inner = document.createElement('span');
              inner.style.setProperty('--i', String(index++));
              inner.textContent = part;
              word.appendChild(inner);
              frag.appendChild(word);
            });
            node.replaceChild(frag, child);
          } else if (child.nodeType === Node.ELEMENT_NODE) {
            wrapWords(child);
          }
        });
      };
      wrapWords(el);
      el.dataset.splitDone = 'true';
      el.classList.add('split');
    });

    /* ---------- Hero video: respect reduced motion ---------- */
    const pauseHeroVideo = () => {
      const v = document.getElementById('hero-video') as HTMLVideoElement | null;
      if (v && reduced) { v.removeAttribute('autoplay'); v.pause(); }
    };
    pauseHeroVideo();
    const heroVideoObserver = new MutationObserver(pauseHeroVideo);
    heroVideoObserver.observe(document.body, { childList: true, subtree: true });
    cleanups.push(() => heroVideoObserver.disconnect());

    /* ---------- Header morph + hero parallax ---------- */
    const header = document.getElementById('site-header');
    const heroVideo = () => document.getElementById('hero-video') as HTMLVideoElement | null;
    let ticking = false;
    const onScroll = () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 40);
      const video = heroVideo();
      if (!reduced && video && y < window.innerHeight * 1.2) {
        if (y > 0) {
          video.classList.add('parallax');
          video.style.transform = `scale(1.04) translateY(${y * 0.04}px)`;
        } else {
          video.classList.remove('parallax');
          video.style.transform = '';
        }
      }
      ticking = false;
    };
    on(window, 'scroll', () => {
      if (!ticking) {
        ticking = true;
        nextFrame(onScroll);
      }
    }, { passive: true });
    onScroll();

    /* ---------- Full-screen menu ---------- */
    const menuBtn = document.getElementById('menu-btn') as HTMLButtonElement | null;
    const overlay = document.getElementById('menu-overlay');
    let menuOpen = false;
    const setMenu = (open: boolean) => {
      if (!menuBtn || !overlay) return;
      menuOpen = open;
      if (open) {
        overlay.hidden = false;
        nextFrame(() => overlay.classList.add('open'));
        document.body.classList.add('menu-open');
        overlay.querySelector<HTMLAnchorElement>('a')?.focus({ preventScroll: true });
      } else {
        overlay.classList.remove('open');
        document.body.classList.remove('menu-open');
        later(() => {
          if (!menuOpen) overlay.hidden = true;
        }, reduced ? 0 : 760);
        menuBtn.focus({ preventScroll: true });
      }
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    if (menuBtn && overlay) {
      onElement(menuBtn, 'click', () => setMenu(!menuOpen));
      onElement(overlay, 'click', (event) => {
        if ((event.target as Element).closest('a')) setMenu(false);
      });
      onElement(document, 'keydown', (event) => {
        const keyboardEvent = event as KeyboardEvent;
        if (!menuOpen) return;
        if (keyboardEvent.key === 'Escape') {
          setMenu(false);
          return;
        }
        if (keyboardEvent.key === 'Tab') {
          const focusables = [menuBtn, ...Array.from(overlay.querySelectorAll<HTMLAnchorElement>('a'))];
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (keyboardEvent.shiftKey && document.activeElement === first) {
            keyboardEvent.preventDefault();
            last.focus();
          } else if (!keyboardEvent.shiftKey && document.activeElement === last) {
            keyboardEvent.preventDefault();
            first.focus();
          }
        }
      });
    }

    /* ---------- Scroll reveals ---------- */
    const revealEls = document.querySelectorAll<HTMLElement>('.rv, .split');
    if ('IntersectionObserver' in window && !reduced) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '80px 0px 18% 0px' });
      revealEls.forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    } else {
      revealEls.forEach((el) => el.classList.add('in'));
    }

    /* ---------- Active nav link ---------- */
    const navLinks = document.querySelectorAll<HTMLElement>('[data-nav]');
    const sections = ['services', 'projects', 'about', 'sectors', 'partners']
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));
    if ('IntersectionObserver' in window && sections.length) {
      const navIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.dataset.nav === entry.target.id);
            });
          }
        });
      }, { rootMargin: '-38% 0px -52% 0px' });
      sections.forEach((section) => navIO.observe(section));
      cleanups.push(() => navIO.disconnect());
    }

    /* ---------- Expanding service panels ---------- */
    const panels = Array.from(document.querySelectorAll<HTMLElement>('.panel'));
    let hoverSuppressedPanel: HTMLElement | null = null;
    let focusActivatedPanel: HTMLElement | null = null;
    let focusActivatedAt = 0;
    const setActivePanel = (panel: HTMLElement | null) => {
      panels.forEach((candidate) => {
        const isActive = candidate === panel;
        candidate.classList.toggle('active', isActive);
        candidate.querySelector('.panel-toggle')?.setAttribute(
          'aria-expanded',
          isActive ? 'true' : 'false',
        );
      });
    };
    const activatePanel = (panel: HTMLElement) => setActivePanel(panel);
    panels.forEach((panel) => {
      const toggle = panel.querySelector<HTMLElement>('.panel-toggle');
      if (finePointer) {
        onElement(panel, 'mouseenter', () => {
          if (panel !== hoverSuppressedPanel) activatePanel(panel);
        });
        onElement(panel, 'mouseleave', () => {
          if (hoverSuppressedPanel === panel) hoverSuppressedPanel = null;
        });
      }
      if (toggle) {
        onElement(toggle, 'focus', () => {
          // A click that closes the panel also focuses its toggle. Do not let
          // that same hover/focus state immediately reopen it; a later click,
          // or leaving and re-entering, is an intentional reopen.
          if (!(panel === hoverSuppressedPanel && panel.matches(':hover'))) {
            if (!panel.classList.contains('active')) {
              focusActivatedPanel = panel;
              focusActivatedAt = performance.now();
            }
            activatePanel(panel);
          }
        });
        onElement(toggle, 'click', () => {
          const wasActive = panel.classList.contains('active');
          const justFocusActivated =
            focusActivatedPanel === panel && performance.now() - focusActivatedAt < 700;
          focusActivatedPanel = null;
          if (wasActive && !justFocusActivated) {
            hoverSuppressedPanel = panel;
            setActivePanel(null);
            return;
          }
          hoverSuppressedPanel = null;
          activatePanel(panel);
          if (window.matchMedia('(max-width: 900px)').matches) {
            nextFrame(() => {
              const headerHeight = header?.querySelector('.header-bar')?.getBoundingClientRect().height ?? 84;
              if (panel.getBoundingClientRect().top < headerHeight) {
                panel.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
              }
            });
          }
        });
      }
    });
    document.querySelectorAll<HTMLElement>('[data-activate]').forEach((link) => {
      onElement(link, 'click', () => {
        const target = link.dataset.activate
          ? document.getElementById(link.dataset.activate)
          : null;
        if (target) { hoverSuppressedPanel = null; activatePanel(target); }
      });
    });

    /* ---------- Count-up stats ---------- */
    const countUp = (el: HTMLElement) => {
      const target = Number.parseInt(el.dataset.count ?? '0', 10);
      const pad = Number.parseInt(el.dataset.pad ?? '0', 10);
      const render = (value: number) => {
        el.textContent = String(value).padStart(pad, '0');
      };
      if (reduced) {
        render(target);
        return;
      }
      let start: number | null = null;
      const duration = 1600;
      const step = (timestamp: number) => {
        if (start === null) start = timestamp;
        const progress = Math.min((timestamp - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4);
        render(Math.round(target * eased));
        if (progress < 1) nextFrame(step);
      };
      nextFrame(step);
    };
    const counters = document.querySelectorAll<HTMLElement>('[data-count]');
    if ('IntersectionObserver' in window) {
      const countIO = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            countUp(entry.target as HTMLElement);
            countIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach((el) => countIO.observe(el));
      cleanups.push(() => countIO.disconnect());
    } else {
      counters.forEach(countUp);
    }

    /* ---------- Subtle 3D tilt on service visuals ---------- */
    if (finePointer && !reduced && window.matchMedia('(min-width: 901px)').matches) {
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
        const parent = el.closest<HTMLElement>('.panel');
        if (!parent) return;
        onElement(parent, 'mousemove', (event) => {
          if (!parent.classList.contains('active')) return;
          const mouseEvent = event as MouseEvent;
          const rect = parent.getBoundingClientRect();
          const x = (mouseEvent.clientX - rect.left) / rect.width - 0.5;
          const y = (mouseEvent.clientY - rect.top) / rect.height - 0.5;
          el.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 10}deg) translateZ(14px)`;
        });
        onElement(parent, 'mouseleave', () => {
          el.style.transform = '';
        });
      });
    }

    /* ---------- Enquiry form: send directly via EmailJS ---------- */
    const form = document.getElementById('consult-form') as HTMLFormElement | null;
    const success = document.getElementById('form-success');
    const summary = document.getElementById('success-summary');
    const successTitle = document.getElementById('success-title');
    const copyStatus = document.getElementById('copy-status');
    const mailtoAgain = document.getElementById('mailto-again') as HTMLAnchorElement | null;
    const submitBtn = document.getElementById('submit-btn') as HTMLButtonElement | null;
    const submitLabel = submitBtn?.querySelector<HTMLElement>('.btn-label') ?? null;
    const sendError = document.getElementById('send-error');
    const serviceSelect = document.getElementById('f-service') as HTMLSelectElement | null;
    let lastEnquiry = '';
    let isSubmitting = false;

    const inputs: Record<FieldKey, FieldElement | null> = {
      name: document.getElementById('f-name') as HTMLInputElement | null,
      email: document.getElementById('f-email') as HTMLInputElement | null,
      phone: document.getElementById('f-phone') as HTMLInputElement | null,
      company: document.getElementById('f-company') as HTMLInputElement | null,
      service: serviceSelect,
      message: document.getElementById('f-message') as HTMLTextAreaElement | null,
    };
    const validators: Record<FieldKey, (value: string) => boolean> = {
      name: (value) => value.trim().length >= 2,
      email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
      phone: (value) => {
        const trimmed = value.trim();
        return /^[+\d][\d\s()-]{6,}$/.test(trimmed) && (trimmed.match(/\d/g)?.length ?? 0) >= 7;
      },
      company: () => true,
      service: (value) => value.trim().length > 0,
      message: (value) => {
        const trimmed = value.trim();
        return trimmed.length === 0 || trimmed.length >= 10;
      },
    };
    const fieldWrap = (key: FieldKey) => form?.querySelector(`[data-field="${key}"]`);
    const clearError = (key: FieldKey) => {
      fieldWrap(key)?.classList.remove('invalid');
      inputs[key]?.removeAttribute('aria-invalid');
    };
    const validateField = (key: FieldKey) => {
      const input = inputs[key];
      if (!input) return false;
      const ok = validators[key](input.value);
      fieldWrap(key)?.classList.toggle('invalid', !ok);
      if (ok) input.removeAttribute('aria-invalid');
      else input.setAttribute('aria-invalid', 'true');
      return ok;
    };

    document.querySelectorAll<HTMLElement>('[data-service-link]').forEach((link) => {
      onElement(link, 'click', () => {
        const service = link.dataset.serviceLink;
        if (serviceSelect && service) {
          serviceSelect.value = service;
          clearError('service');
        }
      });
    });

    (Object.keys(inputs) as FieldKey[]).forEach((key) => {
      const input = inputs[key];
      if (!input) return;
      onElement(input, 'input', () => clearError(key));
      onElement(input, 'change', () => clearError(key));
      onElement(input, 'blur', () => {
        if (input.value.trim()) validateField(key);
      });
    });

    const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }[char] ?? char));

    if (form && success && summary && successTitle && copyStatus && mailtoAgain) {
      onElement(form, 'submit', async (event) => {
        event.preventDefault();
        if (isSubmitting) return;
        if (sendError) {
          sendError.hidden = true;
          sendError.textContent = '';
        }

        let firstInvalid: FieldElement | null = null;
        (Object.keys(inputs) as FieldKey[]).forEach((key) => {
          if (!validateField(key) && !firstInvalid) firstInvalid = inputs[key];
        });
        if (firstInvalid) {
          const invalid = firstInvalid as FieldElement;
          invalid.focus();
          invalid.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'center',
          });
          return;
        }

        const name = inputs.name?.value.trim() ?? '';
        const email = inputs.email?.value.trim() ?? '';
        const phone = inputs.phone?.value.trim() ?? '';
        const company = inputs.company?.value.trim() ?? '';
        const service = inputs.service?.value.trim() ?? '';
        const message = inputs.message?.value.trim() ?? '';
        const firstName = name.split(/\s+/)[0];
        const rows: Array<[string, string]> = [
          ['Name', name],
          ['Business email', email],
          ['Contact number', phone],
          ['Company', company],
          ['Service needed', service],
          ['About the project', message],
        ];
        const completedRows = rows.filter((row) => row[1]);

        lastEnquiry = `BR Technology: project enquiry\n${completedRows
          .map((row) => `${row[0]}: ${row[1]}`)
          .join('\n')}`;

        const subject = `Project enquiry: ${service}${company ? ` (${company})` : ''}`;
        mailtoAgain.href = `mailto:baiju@brtme.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lastEnquiry)}`;

        isSubmitting = true;
        if (submitBtn) submitBtn.disabled = true;
        if (submitLabel) submitLabel.textContent = 'Sending enquiry...';

        try {
          if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
            throw new Error('EmailJS environment variables are not configured.');
          }
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            {
              name,
              from_name: name,
              email,
              from_email: email,
              reply_to: email,
              phone,
              contact_number: phone,
              company: company || 'Not provided',
              service,
              message: message || 'No additional details provided.',
              subject,
              to_email: 'baiju@brtme.com',
              summary: lastEnquiry,
            },
            { publicKey: EMAILJS_PUBLIC_KEY },
          );

          successTitle.textContent = `Thanks, ${firstName}. Your enquiry has been sent.`;
          summary.innerHTML = completedRows
            .map((row) => `<div><b>${escapeHtml(row[0])}:</b> ${escapeHtml(row[1])}</div>`)
            .join('');
          copyStatus.textContent = '';
          form.hidden = true;
          success.hidden = false;
          success.focus();
        } catch (error) {
          const detail =
            typeof error === 'object' && error !== null
              ? ((error as { text?: string; message?: string }).text ||
                (error as { message?: string }).message ||
                '')
              : '';
          console.error('EmailJS send failed:', detail || error);
          if (sendError) {
            sendError.textContent = detail
              ? `Could not send (${detail}). Please try again or email baiju@brtme.com directly.`
              : 'Could not send right now. Please try again or email baiju@brtme.com directly.';
            sendError.hidden = false;
            sendError.style.display = 'block';
          }
        } finally {
          isSubmitting = false;
          if (submitBtn) submitBtn.disabled = false;
          if (submitLabel) submitLabel.textContent = 'Send enquiry';
        }
      });

      const copyButton = document.getElementById('copy-enquiry');
      if (copyButton) {
        onElement(copyButton, 'click', () => {
          const done = (ok: boolean) => {
            copyStatus.textContent = ok
              ? 'Copied. Paste it into an email to baiju@brtme.com to send your enquiry.'
              : 'Copying was blocked by the browser. Select the summary above and copy it manually.';
          };
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(lastEnquiry).then(
              () => done(true),
              () => done(false),
            );
          } else {
            const textarea = document.createElement('textarea');
            textarea.value = lastEnquiry;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            let ok = false;
            try {
              ok = document.execCommand('copy');
            } catch {
              ok = false;
            }
            document.body.removeChild(textarea);
            done(ok);
          }
        });
      }

      const sendAnother = document.getElementById('send-another');
      if (sendAnother) {
        onElement(sendAnother, 'click', () => {
          form.reset();
          (Object.keys(inputs) as FieldKey[]).forEach(clearError);
          success.hidden = true;
          form.hidden = false;
          inputs.name?.focus();
        });
      }
    }

    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      frames.forEach((id) => cancelAnimationFrame(id));
      cleanups.forEach((cleanup) => cleanup());
      document.body.classList.remove('loaded', 'menu-open');
      if (overlay) {
        overlay.classList.remove('open');
        overlay.hidden = true;
      }
      menuBtn?.setAttribute('aria-expanded', 'false');
      menuBtn?.setAttribute('aria-label', 'Open menu');
    };
  }, [routeKey]);
}
