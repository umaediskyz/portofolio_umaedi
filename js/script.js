(() => {
  'use strict';

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const prefersReducedMotion = () => reducedMotionQuery.matches;

  /* ==================== DATA SERTIFIKAT & PENGHARGAAN ==================== */
  const certificates = [
    {
      category: 'Sertifikat',
      title: 'Sertifikat Praktek Kerja Lapangan (PKL)',
      issuer: 'Pemerintah Desa Nambo Udik (Kepala Desa: Juhri)',
      date: '1 November 2025 • Periode PKL: 1 September – 1 November 2025',
      description:
        'Bukti penyelesaian Program Praktek Kerja Lapangan (PKL) di Balai Desa Nambo Udik, Kecamatan Cikande, Kabupaten Serang, sebagai apresiasi atas partisipasi aktif serta peningkatan kompetensi selama magang.',
      pdfSrc: 'assets/certificates/sertifikat-pkl.pdf',
      customPreviewUrl: '',
      customFileName: '',
      pdfStatus: 'unknown'
    },
    {
      category: 'Sertifikat',
      title: 'Sertifikat Khatam Juz 30',
      issuer: 'Yayasan Nur El-Khoir Al-Malisi (MTs Nurel Khoir, Bandung)',
      date: '25 Maret 2023 • Angkatan 19 (TP. 2022/2023)',
      description:
        'Sertifikat penghargaan atas keberhasilan dalam Program Tahfidz Juz 30 dengan predikat "Khatam Juz 30" (Kepala Madrasah: Drs. Sibromalisi), mencerminkan ketekunan, kedisiplinan, dan konsistensi.',
      pdfSrc: 'assets/certificates/sertifikat-juz-30.pdf',
      customPreviewUrl: '',
      customFileName: '',
      pdfStatus: 'unknown'
    },
    {
      category: 'Penghargaan',
      title: 'Piagam Penghargaan — Peringkat 1 di Kelas 12',
      issuer: "SMK Miftahussa'adah (Cikande)",
      date: '19 Desember 2025 • Semester Ganjil Tahun Ajaran 2025–2026',
      description:
        "Piagam penghargaan atas prestasi meraih Peringkat 1 di Kelas 12 pada Semester Ganjil Tahun Ajaran 2025–2026 di SMK Miftahussa'adah (Kepala Sekolah: Sahlani, S.Pd; Wali Kelas: Hermawati, S.Pd).",
      pdfSrc: 'assets/certificates/penghargaan-peringkat-1.pdf',
      customPreviewUrl: '',
      customFileName: '',
      pdfStatus: 'unknown'
    },
    {
      category: 'Sertifikat',
      title: "Certificate of Participation — Rich's Better Our Communities",
      issuer: "Rich's (Plant Manager: Zakaria Helmi)",
      date: '[Tanggal / Tahun Penerbitan] • Tema: "Shape Your Skill – Build Your Tomorrow"',
      description:
        "Sertifikat partisipasi pada program Rich's Better Our Communities dengan materi: (1) Safe, Clean & Halal: Best Practices in Food Manufacturing, (2) The Future is in the Hands of Technology, (3) Kick Start Your Career with Confidence, (4) TCCS Production Overview, dan (5) HSE: The Top Priority in the Workplace.",
      pdfSrc: 'assets/certificates/sertifikat-richs.pdf',
      customPreviewUrl: '',
      customFileName: '',
      pdfStatus: 'unknown'
    }
  ];

  /* ==================== TOAST ANNOUNCER ==================== */
  const toastRegion = document.getElementById('toast-region');
  let toastTimer = null;

  function showToast(message) {
    if (!toastRegion) return;
    window.clearTimeout(toastTimer);
    toastRegion.innerHTML = '';

    const pill = document.createElement('div');
    pill.className = 'toast-pill';
    pill.textContent = message;
    toastRegion.appendChild(pill);

    toastTimer = window.setTimeout(() => {
      toastRegion.innerHTML = '';
    }, 3000);
  }

  /* ==================== CLIPBOARD HELPER ==================== */
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  /* ==================== DIALOG LIGHT-DISMISS FALLBACK ==================== */
  function attachLightDismissFallback(dialog) {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (event) => {
      pressedOutside = isOutside(event);
    });
    dialog.addEventListener('pointerup', (event) => {
      if (pressedOutside && isOutside(event)) {
        dialog.close();
      }
      pressedOutside = false;
    });
  }

  /* ==================== PAGE LOADER & HERO ENTRANCE ==================== */
  function initPageLoader() {
    const loader = document.getElementById('page-loader');
    const finishLoader = () => {
      document.body.classList.add('is-ready');
      if (!loader) return;
      loader.classList.add('is-done');
      window.setTimeout(() => {
        loader.remove();
      }, 500);
    };

    if (prefersReducedMotion()) {
      finishLoader();
      return;
    }

    const delay = document.readyState === 'complete' ? 220 : 380;
    window.setTimeout(finishLoader, delay);
  }

  /* ==================== TYPING EFFECT ==================== */
  function initTypingEffect() {
    const target = document.getElementById('typing-role');
    if (!target) return;

    const fullText = target.dataset.text || target.textContent.trim();
    if (prefersReducedMotion()) {
      target.textContent = fullText;
      return;
    }

    target.textContent = '';
    let index = 0;

    const step = () => {
      index += 1;
      target.textContent = fullText.slice(0, index);
      if (index < fullText.length) {
        window.setTimeout(step, 26);
      }
    };

    window.setTimeout(step, 460);
  }

  /* ==================== HEADER, SCROLL PROGRESS & BACK TO TOP ==================== */
  function initScrollChrome() {
    const header = document.getElementById('site-header');
    const progressEl = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');
    const nativeScrollTimeline = CSS.supports('animation-timeline: scroll()');

    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > 24);
      }

      if (backToTopBtn) {
        backToTopBtn.hidden = scrollY < 420;
      }

      if (progressEl && !nativeScrollTimeline) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
        progressEl.style.setProperty('--scroll-progress', ratio.toFixed(4));
      }

      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion() ? 'auto' : 'smooth'
        });
      });
    }

    update();
  }

  /* ==================== SCROLLSPY NAVIGATION ==================== */
  function initScrollspy() {
    const navLinks = Array.from(document.querySelectorAll('#desktop-nav-list .nav-link'));
    const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav-list .mobile-nav-link'));
    const sections = Array.from(document.querySelectorAll('main > section[id]'));

    if (!navLinks.length || !sections.length) return;

    const setActiveSection = (id) => {
      const hash = `#${id}`;
      for (const link of navLinks) {
        const isCurrent = link.getAttribute('href') === hash;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      }
      for (const link of mobileLinks) {
        const isCurrent = link.getAttribute('href') === hash;
        link.classList.toggle('is-active', isCurrent);
      }
    };

    const supportsScrollTargetGroup = CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncNative = () => {
        const current = document.querySelector('#desktop-nav-list a:target-current');
        if (current) {
          const href = current.getAttribute('href') || '';
          if (href.startsWith('#')) {
            setActiveSection(href.slice(1));
          }
        }
      };
      syncNative();
      document.addEventListener('scrollend', syncNative, { passive: true });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-38% 0px -48% 0px',
        threshold: [0, 0.15, 0.4]
      }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ==================== MOBILE NAVIGATION DRAWER ==================== */
  function initMobileDrawer() {
    const drawer = document.getElementById('mobile-drawer');
    const menuToggle = document.getElementById('menu-toggle');
    const closeBtn = document.getElementById('close-drawer-btn');
    const drawerCvBtn = document.getElementById('drawer-cv-btn');

    if (!drawer || !menuToggle) return;

    attachLightDismissFallback(drawer);

    const openDrawer = () => {
      if (drawer.open) return;
      drawer.showModal();
      menuToggle.setAttribute('aria-expanded', 'true');
    };

    const closeDrawer = () => {
      if (!drawer.open) return;
      drawer.close();
    };

    menuToggle.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

    drawer.addEventListener('close', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
    });

    drawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });

    if (drawerCvBtn) {
      drawerCvBtn.addEventListener('click', () => {
        closeDrawer();
        const cvModal = document.getElementById('cv-modal');
        if (cvModal && !cvModal.open) cvModal.showModal();
      });
    }
  }

  /* ==================== SCROLL REVEAL & TIMELINES ==================== */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('[data-reveal]');
    const timelines = document.querySelectorAll('[data-timeline]');

    if (prefersReducedMotion()) {
      revealEls.forEach((el) => el.classList.add('is-revealed'));
      timelines.forEach((tl) => tl.classList.add('is-animated'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const delay = entry.target.dataset.revealDelay;
          if (delay) {
            entry.target.style.transitionDelay = `${delay}ms`;
          }
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const timelineObserver = new IntersectionObserver(
      (entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-animated');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.25 }
    );

    timelines.forEach((tl) => timelineObserver.observe(tl));
  }

  /* ==================== CARD HOVER SPOTLIGHT ==================== */
  function initCardSpotlight() {
    if (!window.matchMedia('(hover: hover)').matches || prefersReducedMotion()) return;

    document.querySelectorAll('.glass-card').forEach((card) => {
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }

  /* ==================== AMBIENT PARTICLES CANVAS ==================== */
  function initAmbientParticles() {
    const canvas = document.getElementById('bg-particles');
    if (!canvas || prefersReducedMotion()) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animId = null;
    const count = window.innerWidth < 768 ? 16 : 28;
    const particles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      for (let i = 0; i < count; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 1 + Math.random() * 1.4,
          vx: (Math.random() - 0.5) * 0.24,
          vy: (Math.random() - 0.5) * 0.24,
          cyan: i % 3 === 0
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan ? 'rgba(66, 217, 245, 0.36)' : 'rgba(49, 133, 255, 0.34)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(66, 217, 245, ${(1 - dist / 130) * 0.08})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(draw);
    };

    resize();
    seed();
    draw();

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && !animId && !prefersReducedMotion()) {
        draw();
      }
    });
  }

  /* ==================== IMAGE FALLBACK & LOCAL PREVIEW ==================== */
  function bindImageFallback(img, fallbackEl) {
    if (!img || !fallbackEl) return;

    const showImage = () => {
      img.classList.remove('is-hidden');
      fallbackEl.classList.add('is-hidden');
    };

    const showFallback = () => {
      img.classList.add('is-hidden');
      fallbackEl.classList.remove('is-hidden');
    };

    if (img.complete) {
      if (img.naturalWidth > 0) showImage();
      else showFallback();
    }

    img.addEventListener('load', () => {
      if (img.naturalWidth > 0) showImage();
    });
    img.addEventListener('error', showFallback);
  }

  function initProfilePhoto() {
    const photo = document.getElementById('profile-photo');
    const placeholder = document.getElementById('profile-placeholder');
    const fileInput = document.getElementById('profile-preview-input');

    bindImageFallback(photo, placeholder);

    if (fileInput && photo && placeholder) {
      fileInput.addEventListener('change', (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const objectUrl = URL.createObjectURL(file);
        photo.src = objectUrl;
        photo.classList.remove('is-hidden');
        placeholder.classList.add('is-hidden');
        showToast('Pratinjau foto profil lokal ditampilkan.');
      });
    }
  }

  /* ==================== CERTIFICATES FILTER & PDF LIGHTBOX MODAL ==================== */
  function initCertificates() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
    const certCards = Array.from(document.querySelectorAll('.cert-card'));
    const canProbeHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';

    const updateCardStatus = (index, label, ready) => {
      const statusEl = document.querySelector(`[data-cert-status="${index}"]`);
      if (!statusEl) return;
      statusEl.textContent = label;
      statusEl.classList.toggle('is-ready', Boolean(ready));
    };

    if (canProbeHttp) {
      certificates.forEach(async (cert, index) => {
        try {
          const response = await fetch(cert.pdfSrc, { method: 'HEAD' });
          cert.pdfStatus = response.ok ? 'ready' : 'missing';
          updateCardStatus(
            index,
            response.ok ? 'PDF Tersedia' : 'Menunggu File PDF',
            response.ok
          );
        } catch {
          cert.pdfStatus = 'unknown';
        }
      });
    }

    // Category filter
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const selected = btn.dataset.filter;
        filterButtons.forEach((item) => {
          const active = item === btn;
          item.classList.toggle('is-active', active);
          item.setAttribute('aria-pressed', String(active));
        });

        certCards.forEach((card) => {
          const matches = selected === 'all' || card.dataset.category === selected;
          card.hidden = !matches;
        });
      });
    });

    // Modal PDF Viewer
    const modal = document.getElementById('certificate-modal');
    if (!modal) return;

    attachLightDismissFallback(modal);

    const modalCategory = document.getElementById('cert-modal-category');
    const modalTitle = document.getElementById('cert-modal-title');
    const modalIssuer = document.getElementById('cert-modal-issuer');
    const modalDate = document.getElementById('cert-modal-date');
    const modalDesc = document.getElementById('cert-modal-desc');
    const modalPdfFrame = document.getElementById('cert-modal-pdf');
    const modalFallback = document.getElementById('cert-modal-fallback');
    const modalPath = document.getElementById('cert-modal-path');
    const openTabLink = document.getElementById('cert-open-tab-link');
    const downloadLink = document.getElementById('cert-download-link');
    const previewInput = document.getElementById('cert-preview-input');
    const prevBtn = document.getElementById('cert-prev-btn');
    const nextBtn = document.getElementById('cert-next-btn');
    const closeTopBtn = document.getElementById('cert-modal-close');
    const closeFooterBtn = document.getElementById('cert-close-footer');

    let currentIndex = 0;

    const setActionLinks = (href, fileName, enabled) => {
      [openTabLink, downloadLink].forEach((link) => {
        if (!link) return;
        if (enabled && href) {
          link.setAttribute('href', href);
          link.removeAttribute('aria-disabled');
        } else {
          link.setAttribute('href', '#');
          link.setAttribute('aria-disabled', 'true');
        }
      });

      if (downloadLink) {
        if (enabled && fileName) {
          downloadLink.setAttribute('download', fileName);
        } else {
          downloadLink.removeAttribute('download');
        }
      }
    };

    [openTabLink, downloadLink].forEach((link) => {
      if (!link) return;
      link.addEventListener('click', (event) => {
        if (link.getAttribute('aria-disabled') === 'true') {
          event.preventDefault();
          showToast('File PDF belum tersedia. Unggah ke assets/certificates/ atau gunakan Preview PDF Lokal.');
        }
      });
    });

    const renderModal = (index) => {
      currentIndex = (index + certificates.length) % certificates.length;
      const cert = certificates[currentIndex];
      const defaultFileName = cert.pdfSrc.split('/').pop() || 'sertifikat.pdf';
      const activeSrc = cert.customPreviewUrl || cert.pdfSrc;
      const activeFileName = cert.customFileName || defaultFileName;
      const shouldEmbed = Boolean(cert.customPreviewUrl) || cert.pdfStatus === 'ready' || !canProbeHttp;

      modalCategory.textContent = cert.category;
      modalTitle.textContent = cert.title;
      modalIssuer.textContent = cert.issuer;
      modalDate.textContent = cert.date;
      modalDesc.textContent = cert.description;
      modalPath.textContent = cert.customFileName ? `Pratinjau Lokal: ${cert.customFileName}` : cert.pdfSrc;

      if (shouldEmbed) {
        modalPdfFrame.title = `Pratinjau PDF — ${cert.title}`;
        modalPdfFrame.src = activeSrc;
        modalPdfFrame.classList.remove('is-hidden');
        modalFallback.classList.add('is-hidden');
        setActionLinks(activeSrc, activeFileName, true);
      } else {
        modalPdfFrame.src = 'about:blank';
        modalPdfFrame.classList.add('is-hidden');
        modalFallback.classList.remove('is-hidden');
        setActionLinks('', '', false);
      }
    };

    document.querySelectorAll('.cert-view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number.parseInt(btn.dataset.certIndex || '0', 10);
        renderModal(idx);
        modal.showModal();
      });
    });

    modal.addEventListener('close', () => {
      if (modalPdfFrame) modalPdfFrame.src = 'about:blank';
    });

    if (prevBtn) {
      prevBtn.addEventListener('click', () => renderModal(currentIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => renderModal(currentIndex + 1));
    }

    if (closeTopBtn) closeTopBtn.addEventListener('click', () => modal.close());
    if (closeFooterBtn) closeFooterBtn.addEventListener('click', () => modal.close());

    if (previewInput) {
      previewInput.addEventListener('change', (event) => {
        const file = event.target.files?.[0];
        if (!file) return;
        const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
        if (!isPdf) {
          showToast('Pilih file berformat PDF (.pdf).');
          previewInput.value = '';
          return;
        }

        const prevUrl = certificates[currentIndex].customPreviewUrl;
        if (prevUrl) URL.revokeObjectURL(prevUrl);

        certificates[currentIndex].customPreviewUrl = URL.createObjectURL(file);
        certificates[currentIndex].customFileName = file.name;
        updateCardStatus(currentIndex, `Pratinjau: ${file.name}`, true);
        renderModal(currentIndex);
        previewInput.value = '';
        showToast(`PDF "${file.name}" berhasil dimuat.`);
      });
    }
  }

  /* ==================== CV & CONTACT MODALS ==================== */
  function initDialogsAndContact() {
    const cvModal = document.getElementById('cv-modal');
    const openCvBtn = document.getElementById('open-cv-btn');
    const closeCvTop = document.getElementById('cv-modal-close');
    const closeCvFooter = document.getElementById('cv-close-footer');
    const printCvBtn = document.getElementById('print-cv-btn');

    if (cvModal) {
      attachLightDismissFallback(cvModal);
      if (openCvBtn) openCvBtn.addEventListener('click', () => cvModal.showModal());
      if (closeCvTop) closeCvTop.addEventListener('click', () => cvModal.close());
      if (closeCvFooter) closeCvFooter.addEventListener('click', () => cvModal.close());

      if (printCvBtn) {
        printCvBtn.addEventListener('click', () => {
          cvModal.close();
          window.setTimeout(() => window.print(), 120);
        });
      }
    }

    const contactModal = document.getElementById('contact-modal');
    const letsWorkBtn = document.getElementById('lets-work-btn');
    const closeContactTop = document.getElementById('contact-modal-close');
    const closeContactFooter = document.getElementById('contact-close-footer');
    const hrdForm = document.getElementById('hrd-message-form');

    if (contactModal) {
      attachLightDismissFallback(contactModal);
      if (letsWorkBtn) letsWorkBtn.addEventListener('click', () => contactModal.showModal());
      if (closeContactTop) closeContactTop.addEventListener('click', () => contactModal.close());
      if (closeContactFooter) closeContactFooter.addEventListener('click', () => contactModal.close());

      if (hrdForm) {
        hrdForm.addEventListener('submit', async (event) => {
          event.preventDefault();
          const formData = new FormData(hrdForm);
          const company = String(formData.get('company') || '').trim();
          const role = String(formData.get('role') || '').trim();
          const note = String(formData.get('note') || '').trim();

          const draft = [
            'Halo Umaedi,',
            `Kami dari ${company} tertarik mengundang Anda untuk proses seleksi posisi ${role}.`,
            note ? `Catatan tambahan: ${note}` : '',
            'Terima kasih.'
          ]
            .filter(Boolean)
            .join('\n');

          try {
            await copyText(draft);
            showToast('Draf pesan HRD berhasil disalin ke clipboard.');
            hrdForm.reset();
            contactModal.close();
          } catch {
            showToast('Tidak dapat menyalin otomatis. Silakan salin manual.');
          }
        });
      }
    }

    // Contact card copy buttons
    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const value = btn.dataset.copy || '';
        try {
          await copyText(value);
          const prevLabel = btn.textContent;
          btn.textContent = 'Tersalin';
          showToast(`Disalin: ${value}`);
          window.setTimeout(() => {
            btn.textContent = prevLabel;
          }, 1800);
        } catch {
          showToast('Gagal menyalin ke clipboard.');
        }
      });
    });
  }

  /* ==================== INIT ALL ==================== */
  document.addEventListener('DOMContentLoaded', () => {
    initPageLoader();
    initTypingEffect();
    initScrollChrome();
    initScrollspy();
    initMobileDrawer();
    initScrollReveal();
    initCardSpotlight();
    initAmbientParticles();
    initProfilePhoto();
    initCertificates();
    initDialogsAndContact();
  });
})();
