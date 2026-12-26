/* ============================================
   DS ALGO & DESIGN KNOWLEDGE PORTAL
   Application JavaScript
   ============================================ */

(function() {
  'use strict';

  // Theme Management
  const ThemeManager = {
    init() {
      const saved = localStorage.getItem('portal-theme') || 'light';
      this.set(saved);
      document.querySelector('.theme-toggle')?.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        this.set(current === 'dark' ? 'light' : 'dark');
      });
    },
    set(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('portal-theme', theme);
      const btn = document.querySelector('.theme-toggle');
      if (btn) btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
  };

  // Sidebar Management
  const Sidebar = {
    init() {
      const toggle = document.querySelector('.menu-toggle');
      const sidebar = document.querySelector('.sidebar');
      if (toggle && sidebar) {
        toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
        document.addEventListener('click', (e) => {
          if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
            sidebar.classList.remove('open');
          }
        });
      }
      // Active link highlighting
      this.highlightActive();
    },
    highlightActive() {
      const links = document.querySelectorAll('.nav-link');
      const currentHash = window.location.hash;
      links.forEach(link => {
        if (link.getAttribute('href') === currentHash) {
          link.classList.add('active');
        }
      });
    }
  };

  // Accordion
  const Accordion = {
    init() {
      document.querySelectorAll('.accordion-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
          const content = trigger.nextElementSibling;
          const isOpen = content.classList.contains('open');
          
          // Close all in same accordion
          const accordion = trigger.closest('.accordion');
          if (accordion && !accordion.classList.contains('multi-open')) {
            accordion.querySelectorAll('.accordion-content').forEach(c => c.classList.remove('open'));
            accordion.querySelectorAll('.accordion-trigger').forEach(t => t.classList.remove('active'));
          }
          
          if (!isOpen) {
            content.classList.add('open');
            trigger.classList.add('active');
          } else {
            content.classList.remove('open');
            trigger.classList.remove('active');
          }
        });
      });
    }
  };

  // Tabs
  const Tabs = {
    init() {
      document.querySelectorAll('.tabs').forEach(tabContainer => {
        const buttons = tabContainer.querySelectorAll('.tab-btn');
        const parent = tabContainer.parentElement;
        
        buttons.forEach(btn => {
          btn.addEventListener('click', () => {
            const target = btn.getAttribute('data-tab');
            buttons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            parent.querySelectorAll('.tab-content').forEach(content => {
              content.classList.toggle('active', content.id === target);
            });
          });
        });
      });
    }
  };

  // Code Copy
  const CodeCopy = {
    init() {
      document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.closest('.code-block').querySelector('pre').textContent;
          navigator.clipboard.writeText(code).then(() => {
            const original = btn.textContent;
            btn.textContent = '✓ Copied!';
            setTimeout(() => btn.textContent = original, 2000);
          });
        });
      });
    }
  };

  // Back to Top
  const BackToTop = {
    init() {
      const btn = document.querySelector('.back-to-top');
      if (!btn) return;
      
      window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 300);
      });
      
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  };

  // Search
  const Search = {
    init() {
      const input = document.querySelector('.search-input');
      if (!input) return;

      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
          this.clearHighlights();
          this.showAll();
          return;
        }
        this.filter(query);
      });
    },
    filter(query) {
      const sections = document.querySelectorAll('.topic-card, .card, .accordion-item');
      sections.forEach(section => {
        const text = section.textContent.toLowerCase();
        const match = text.includes(query);
        section.style.display = match ? '' : 'none';
      });
    },
    showAll() {
      document.querySelectorAll('.topic-card, .card, .accordion-item').forEach(el => {
        el.style.display = '';
      });
    },
    clearHighlights() {
      document.querySelectorAll('.search-highlight').forEach(el => {
        el.outerHTML = el.textContent;
      });
    }
  };

  // Smooth scroll for anchor links
  const SmoothScroll = {
    init() {
      document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
          const target = document.querySelector(link.getAttribute('href'));
          if (target) {
            e.preventDefault();
            const offset = 80;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
            history.pushState(null, '', link.getAttribute('href'));
          }
        });
      });
    }
  };

  // Progress Tracking (localStorage based)
  const Progress = {
    init() {
      this.load();
      document.querySelectorAll('[data-progress-toggle]').forEach(toggle => {
        toggle.addEventListener('click', () => {
          const topic = toggle.getAttribute('data-progress-toggle');
          this.toggle(topic);
        });
      });
    },
    load() {
      const data = JSON.parse(localStorage.getItem('portal-progress') || '{}');
      this.data = data;
      this.updateUI();
    },
    toggle(topic) {
      this.data[topic] = !this.data[topic];
      localStorage.setItem('portal-progress', JSON.stringify(this.data));
      this.updateUI();
    },
    updateUI() {
      document.querySelectorAll('[data-progress-toggle]').forEach(el => {
        const topic = el.getAttribute('data-progress-toggle');
        el.classList.toggle('completed', !!this.data[topic]);
      });
      // Update progress bars
      document.querySelectorAll('[data-progress-bar]').forEach(bar => {
        const section = bar.getAttribute('data-progress-bar');
        const total = document.querySelectorAll(`[data-progress-toggle^="${section}"]`).length;
        const done = Object.keys(this.data).filter(k => k.startsWith(section) && this.data[k]).length;
        const pct = total ? Math.round((done / total) * 100) : 0;
        bar.style.width = pct + '%';
        const label = bar.parentElement.parentElement.querySelector('.progress-label');
        if (label) label.textContent = pct + '% Complete';
      });
    }
  };

  // Mermaid initialization
  const Diagrams = {
    init() {
      if (typeof mermaid !== 'undefined') {
        const theme = document.documentElement.getAttribute('data-theme');
        mermaid.initialize({
          startOnLoad: true,
          theme: theme === 'dark' ? 'dark' : 'default',
          securityLevel: 'loose',
          flowchart: { useMaxWidth: true, htmlLabels: true },
          sequence: { useMaxWidth: true },
        });
      }
    }
  };

  // Initialize all modules on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    ThemeManager.init();
    Sidebar.init();
    Accordion.init();
    Tabs.init();
    CodeCopy.init();
    BackToTop.init();
    Search.init();
    SmoothScroll.init();
    Progress.init();
    Diagrams.init();
  });

})();
