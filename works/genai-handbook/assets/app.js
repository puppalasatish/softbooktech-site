/* ============================================
   Gen AI Knowledge Portal - Application JavaScript
   Version: 2.0 | Last Updated: May 2026
   ============================================ */

(function() {
  'use strict';

  // ========== Theme Management ==========
  const ThemeManager = {
    init() {
      const saved = localStorage.getItem('genai-theme') || 'light';
      this.setTheme(saved);
      this.bindToggle();
    },

    setTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('genai-theme', theme);
      const btn = document.querySelector('.theme-toggle');
      if (btn) {
        btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
        btn.setAttribute('title', theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode');
      }
    },

    bindToggle() {
      const btn = document.querySelector('.theme-toggle');
      if (btn) {
        btn.addEventListener('click', () => {
          const current = document.documentElement.getAttribute('data-theme');
          this.setTheme(current === 'dark' ? 'light' : 'dark');
        });
      }
    }
  };

  // ========== Mermaid Diagram Manager ==========
  const MermaidManager = {
    init() {
      if (!window.mermaid) return;
      // Render diagrams in currently expanded sections
      this.renderVisible();
    },

    renderVisible() {
      if (!window.mermaid) return;
      // Find unprocessed mermaid diagrams in expanded sections (or not inside any content-section)
      document.querySelectorAll('.mermaid').forEach(el => {
        if (el.getAttribute('data-mermaid-processed')) return;
        const section = el.closest('.content-section');
        // Render if: not in a content-section, OR in an expanded one
        if (!section || section.classList.contains('expanded')) {
          this.renderOne(el);
        }
      });
    },

    renderOne(el) {
      if (!window.mermaid || el.getAttribute('data-mermaid-processed')) return;
      try {
        el.setAttribute('data-mermaid-processed', 'true');
        window.mermaid.run({ nodes: [el] });
      } catch (e) {
        console.warn('Mermaid render error:', e);
      }
    },

    renderInSection(section) {
      if (!window.mermaid) return;
      section.querySelectorAll('.mermaid').forEach(el => {
        if (el.getAttribute('data-mermaid-processed')) return;
        this.renderOne(el);
      });
    }
  };

  // ========== Collapsible Sections ==========
  const CollapsibleSections = {
    init() {
      document.querySelectorAll('.content-section__header').forEach(header => {
        header.addEventListener('click', () => {
          const section = header.closest('.content-section');
          section.classList.toggle('expanded');
          // Render mermaid diagrams when section is expanded
          if (section.classList.contains('expanded')) {
            // Small delay to let CSS display:block take effect
            setTimeout(() => MermaidManager.renderInSection(section), 50);
          }
        });
      });
    }
  };

  // ========== Search Functionality ==========
  const Search = {
    init() {
      const input = document.querySelector('.search-box input');
      if (!input) return;

      input.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        this.filterContent(query);
      });

      // Keyboard shortcut: Ctrl+K or Cmd+K
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
          e.preventDefault();
          input.focus();
        }
      });
    },

    filterContent(query) {
      if (!query) {
        document.querySelectorAll('.card, .content-section, .topic-block, .cheat-card, .cheat-item').forEach(el => {
          el.style.display = '';
        });
        return;
      }

      // Filter cards
      document.querySelectorAll('.card').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });

      // Filter sections
      document.querySelectorAll('.content-section').forEach(section => {
        const text = section.textContent.toLowerCase();
        if (text.includes(query)) {
          section.style.display = '';
          section.classList.add('expanded');
          // Render mermaid diagrams in newly expanded section
          setTimeout(() => MermaidManager.renderInSection(section), 50);
        } else {
          section.style.display = 'none';
        }
      });

      // Filter topic blocks
      document.querySelectorAll('.topic-block').forEach(block => {
        const text = block.textContent.toLowerCase();
        block.style.display = text.includes(query) ? '' : 'none';
      });

      // Filter cheat cards and items
      document.querySelectorAll('.cheat-card, .cheat-item').forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? '' : 'none';
      });
    }
  };

  // ========== Back to Top ==========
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

  // ========== Copy Buttons ==========
  const CopyButtons = {
    init() {
      document.querySelectorAll('.code-block__copy').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.closest('.code-block').querySelector('pre').textContent;
          navigator.clipboard.writeText(code).then(() => {
            const original = btn.textContent;
            btn.textContent = '✓ Copied';
            btn.style.color = '#10b981';
            setTimeout(() => {
              btn.textContent = original;
              btn.style.color = '';
            }, 2000);
          });
        });
      });
    }
  };

  // ========== Tab Navigation ==========
  const Tabs = {
    init() {
      document.querySelectorAll('.tabs').forEach(tabContainer => {
        const tabs = tabContainer.querySelectorAll('.tabs__tab');
        const contents = tabContainer.querySelectorAll('.tabs__content');

        tabs.forEach(tab => {
          tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-tab');

            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            tab.classList.add('active');
            const targetContent = tabContainer.querySelector(`[data-tab-content="${target}"]`);
            if (targetContent) targetContent.classList.add('active');
          });
        });
      });
    }
  };

  // ========== Sidebar Navigation ==========
  const Sidebar = {
    init() {
      // Active state based on scroll
      const sections = document.querySelectorAll('[data-section-id]');
      const navItems = document.querySelectorAll('.sidebar__nav-item[data-target]');

      if (sections.length === 0 || navItems.length === 0) return;

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-section-id');
            navItems.forEach(item => {
              item.classList.toggle('active', item.getAttribute('data-target') === id);
            });
          }
        });
      }, { rootMargin: '-20% 0px -80% 0px' });

      sections.forEach(section => observer.observe(section));

      // Click to scroll
      navItems.forEach(item => {
        item.addEventListener('click', () => {
          const target = item.getAttribute('data-target');
          const section = document.querySelector(`[data-section-id="${target}"]`);
          if (section) {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });

      // Mobile sidebar toggle
      const toggle = document.querySelector('.sidebar-toggle');
      const sidebar = document.querySelector('.sidebar');
      if (toggle && sidebar) {
        toggle.addEventListener('click', () => {
          sidebar.classList.toggle('open');
        });
      }
    }
  };

  // ========== Filter Buttons ==========
  const Filters = {
    init() {
      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const group = btn.closest('.filter-bar');
          const filter = btn.getAttribute('data-filter');

          // Toggle active state
          if (filter === 'all') {
            group.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
          } else {
            group.querySelector('[data-filter="all"]')?.classList.remove('active');
            btn.classList.toggle('active');
          }

          // Apply filters
          const activeFilters = Array.from(group.querySelectorAll('.filter-btn.active'))
            .map(b => b.getAttribute('data-filter'));

          const targetContainer = document.querySelector(group.getAttribute('data-target'));
          if (!targetContainer) return;

          targetContainer.querySelectorAll('[data-category]').forEach(item => {
            if (activeFilters.includes('all') || activeFilters.length === 0) {
              item.style.display = '';
            } else {
              const categories = item.getAttribute('data-category').split(',');
              const match = categories.some(c => activeFilters.includes(c.trim()));
              item.style.display = match ? '' : 'none';
            }
          });
        });
      });
    }
  };

  // ========== Smooth Anchor Links ==========
  const SmoothAnchors = {
    init() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
          const target = document.querySelector(anchor.getAttribute('href'));
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }
  };

  // ========== Reading Progress ==========
  const ReadingProgress = {
    init() {
      const bar = document.querySelector('.reading-progress');
      if (!bar) return;

      window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        bar.style.width = `${Math.min(progress, 100)}%`;
      });
    }
  };

  // ========== Hash Navigation (cross-page section linking) ==========
  const HashNav = {
    init() {
      // Add id attributes to all elements with data-section-id for hash navigation
      document.querySelectorAll('[data-section-id]').forEach(el => {
        if (!el.id) {
          el.id = el.getAttribute('data-section-id');
        }
      });

      const hash = window.location.hash.slice(1);
      if (!hash) return;

      // Try standard id first
      let target = document.getElementById(hash);

      // If not found, try data-section-id
      if (!target) {
        target = document.querySelector(`[data-section-id="${hash}"]`);
      }

      if (target) {
        // Expand if collapsible
        if (target.classList.contains('content-section')) {
          target.classList.add('expanded');
          // Render mermaid diagrams in the expanded section
          setTimeout(() => MermaidManager.renderInSection(target), 50);
        }
        // Scroll after a brief delay for Mermaid rendering
        setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 300);
      }
    }
  };

  // ========== Initialize All ==========
  function init() {
    ThemeManager.init();
    CollapsibleSections.init();
    Search.init();
    BackToTop.init();
    CopyButtons.init();
    Tabs.init();
    Sidebar.init();
    Filters.init();
    SmoothAnchors.init();
    ReadingProgress.init();
    HashNav.init();
    MermaidManager.init();
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
