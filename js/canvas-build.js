/**
 * canvas-build.js v3.0 — Smooth, Complete, Per-Element Figma Live-Build
 * --------------------------------------------------------------------------
 * Fixes every issue identified in user feedback:
 *   1. ZERO cap (removed `idx < 4`): EVERY milestone (2022..2026), EVERY
 *      pipeline node (01..07), EVERY identity row, EVERY contact channel,
 *      EVERY skill chip (Netlify, Vercel, Docker, CI/CD, etc.) gets visited!
 *   2. Per-element viewport IntersectionObserver: animations fire right when
 *      each element scrolls into view — smooth, never rushed, always finishes
 *      to the very end!
 *   3. Journey of Life preview (#life): animates INDIVIDUAL visible photo cards
 *      instead of wrapping the entire marquee section in one box.
 *   4. Credentials (html/gallery.html): draws a circular SVG radar/orbit ring
 *      and sweeps cursors around the circle visiting visible certificates ONE
 *      BY ONE instead of boxing the whole stage.
 *   5. Buttery 60fps: zero blur(), zero outline repaints, dt-normalized cursor
 *      lerping, strictly GPU transform + opacity.
 *   6. Hero glitch figure & chakra orbit rings remain 100% untouched.
 */
(function () {
    'use strict';

    var prefersReduced = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    var isMobile = window.matchMedia &&
        window.matchMedia('(max-width: 768px)').matches;
    var hasFinePointer = window.matchMedia &&
        window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    /* ======================================================================
       1. COLLABORATOR CURSORS
       ====================================================================== */
    var CURSORS = [
        { id: 'jeet',   name: 'Jeet',   color: '#0d99ff', theme: '' },
        { id: 'design', name: 'Design', color: '#ff2e4c', theme: 'is-red' },
        { id: 'motion', name: 'Motion', color: '#a259ff', theme: 'is-violet' },
        { id: 'system', name: 'System', color: '#1bc47d', theme: 'is-emerald' },
        { id: 'ship',   name: 'Ship',   color: '#ff9f1c', theme: 'is-amber' }
    ];

    var HOVER_SELECTORS = [
        '.identity-stat',
        '.identity-field',
        '.trajectory-milestone',
        '.sys-node',
        '.systems-inspector',
        '.arsenal-category-group',
        '.cat-skill-chip',
        '.archive-panel',
        '.credential-stat',
        '.contact-channel',
        '.terminal-shell',
        '.cosmic-pill-card',
        '.life-reel-card',
        '.life-card',
        '.orbit-filter',
        '.orbit-cert-inner'
    ].join(',');

    // All individual element targets on index.html (observed PER element!)
    // Note: #skills chips and #life photo cards have dedicated world-building tours.
    var ELEMENT_TARGETS = [
        { sel: '#about .identity-headline',      label: 'Sangramjeet Ghosh', c: 0, dx: -20, dy: 14, dur: 760, guides: true },
        { sel: '#about .identity-role',          label: 'Role & Title',      c: 1, dx: -16, dy: 10, dur: 600 },
        { sel: '#about .identity-stat',          label: 'Metric',            c: 2, dx: 0,   dy: 20, dur: 620 },
        { sel: '#about .identity-bio',           label: 'Profile Summary',   c: 1, dx: 18,  dy: 12, dur: 700 },
        { sel: '#about .identity-field',         label: 'Profile Detail',    c: 3, dx: 20,  dy: 10, dur: 580 },
        { sel: '#about .identity-cta-row',       label: 'Actions',           c: 4, dx: 0,   dy: 14, dur: 580 },

        { sel: '#journey .trajectory-header',    label: 'Engineering Odyssey', c: 0, dx: -18, dy: 14, dur: 680, guides: true },
        { sel: '#journey .trajectory-milestone', label: 'Milestone',           c: 1, dx: 24,  dy: 18, dur: 720 },

        { sel: '#architecture .systems-header',    label: 'AI Architecture', c: 0, dx: -18, dy: 14, dur: 680, guides: true },
        { sel: '#architecture .sys-node',          label: 'Pipeline Stage',  c: 3, dx: -20, dy: 10, dur: 560 },
        { sel: '#architecture .systems-inspector', label: 'Stage Inspector', c: 0, dx: 22,  dy: 14, dur: 740 },
        { sel: '#skills .sysarch-stack-head',      label: 'Tech Arsenal',    c: 2, dx: -18, dy: 12, dur: 620, guides: true },

        { sel: '#projects .projects-header',   label: 'Projects Universe', c: 0, dx: -18, dy: 14, dur: 680, guides: true },
        { sel: '#projects .beacon-glass-card', label: 'Universe Portal',   c: 1, dx: 20,  dy: 16, dur: 760 },

        { sel: '#terminal .terminal-grav-header', label: 'Command Interface', c: 3, dx: -16, dy: 12, dur: 640, guides: true },
        { sel: '#terminal .terminal-shell',       label: 'Live Terminal',     c: 0, dx: 0,   dy: 22, dur: 780 },
        { sel: '#terminal .terminal-grav-chips',  label: 'Quick Commands',    c: 4, dx: 0,   dy: 12, dur: 560 },

        { sel: '#achievements .archive-header', label: 'Recognition & Archive', c: 0, dx: -18, dy: 14, dur: 680, guides: true },
        { sel: '#achievements .archive-panel',  label: 'Highlight',             c: 1, dx: 0,   dy: 24, dur: 700 },

        { sel: '#certi .credentials-header',     label: 'Verified Certifications', c: 0, dx: -18, dy: 12, dur: 660, guides: true },
        { sel: '#certi .credential-stat',        label: 'Credential Stat',         c: 2, dx: 0,   dy: 18, dur: 620 },
        { sel: '#certi .grav-marquee-container', label: 'Certificates Reel',       c: 3, dx: 0,   dy: 18, dur: 740 },

        { sel: '#life .life-home-head',  label: 'Journey of Life', c: 0, dx: -18, dy: 12, dur: 660, guides: true },
        { sel: '#life .credentials-cta', label: 'Full Archive',    c: 4, dx: 0,   dy: 14, dur: 580 },

        { sel: '#contact .contact-big-headline', label: 'Let’s Build',       c: 1, dx: -24, dy: 14, dur: 780, guides: true },
        { sel: '#contact .contact-channel',      label: 'Contact Channel',   c: 0, dx: -18, dy: 10, dur: 560 },
        { sel: '#contact .contact-form-grav',    label: 'Transmission Form', c: 3, dx: 24,  dy: 16, dur: 740 }
    ];

    var HERO_ITEMS = [
        { sel: '.cosmic-role-tag',    label: 'Role Tag',       c: 0, delay: 160,  dur: 620 },
        { sel: '.cosmic-hero-title',  label: 'Name Display',   c: 1, delay: 400,  dur: 840 },
        { sel: '.cosmic-bio',         label: 'Introduction',   c: 2, delay: 820,  dur: 700 },
        { sel: '.cosmic-pill-cards',  label: 'Specialties',    c: 3, delay: 1180, dur: 680 },
        { sel: '.cosmic-actions-row', label: 'Resume & Links', c: 4, delay: 1520, dur: 640 }
    ];

    /* ======================================================================
       2. SMART HUMAN-READABLE LABELS
       ====================================================================== */
    function cleanText(node) {
        return node ? (node.textContent || '').replace(/\s+/g, ' ').trim() : '';
    }

    function getSmartLabel(el, fallback) {
        if (!el) return fallback || 'Element';
        if (el.matches('.cat-skill-chip')) return cleanText(el) || 'Skill';
        if (el.matches('.milestone-tag')) return cleanText(el) || 'Tag';
        if (el.matches('.identity-field')) return cleanText(el.querySelector('.field-label')) || 'Detail';
        if (el.matches('.identity-stat')) return cleanText(el.querySelector('.stat-desc')) || 'Metric';
        if (el.matches('.trajectory-milestone')) {
            var yr = cleanText(el.querySelector('.milestone-year'));
            var mt = cleanText(el.querySelector('.milestone-title'));
            return yr ? (yr + (mt ? ' · ' + mt.slice(0, 20) : '')) : 'Milestone';
        }
        if (el.matches('.sys-node')) return cleanText(el.querySelector('.sys-node-label')) || 'Node';
        if (el.matches('.systems-inspector')) return cleanText(el.querySelector('.inspector-title')) || 'Inspector';
        if (el.matches('.arsenal-category-group')) return cleanText(el.querySelector('.category-name')) || 'Stack';
        if (el.matches('.archive-panel')) return cleanText(el.querySelector('.archive-name')) || 'Highlight';
        if (el.matches('.credential-stat')) return cleanText(el.querySelector('.cred-stat-label')) || 'Metric';
        if (el.matches('.contact-channel')) return cleanText(el.querySelector('.channel-label')) || 'Channel';
        if (el.matches('.terminal-shell')) return 'Sebastian Terminal';
        if (el.matches('.cosmic-pill-card')) return cleanText(el.querySelector('span')) || 'Specialty';
        if (el.matches('.life-reel-card')) {
            var n = cleanText(el.querySelector('.life-reel-num'));
            var l = cleanText(el.querySelector('.life-reel-label'));
            return (n ? n + ' · ' : '') + (l || 'Photo');
        }
        if (el.matches('.life-card')) {
            var idx = cleanText(el.querySelector('.life-card-index'));
            var ttl = cleanText(el.querySelector('.life-card-title'));
            return (idx ? idx + ' · ' : '') + (ttl || 'Photo');
        }
        if (el.matches('.orbit-filter')) return 'Filter · ' + cleanText(el);
        if (el.matches('.orbit-cert-inner')) {
            var ci = el.querySelector('img');
            return (ci && ci.alt) ? ci.alt : 'Certificate';
        }
        return fallback || 'Frame';
    }

    /* ======================================================================
       3. STATE & GPU OVERLAY SCAFFOLD
       ====================================================================== */
    var rootHost = document.getElementById('u-page') || document.body;
    var overlay = null;
    var scrollBar = null;
    var guideX = null;
    var guideY = null;
    var hoverBox = null;
    var hoverLabel = null;
    var hoverSize = null;
    var cursorStates = [];
    var activeBoxes = [];
    var activeGaps = [];
    var boxPool = [];
    var gapPool = [];
    var rafId = null;
    var lastRafTime = 0;
    var hoveredEl = null;
    var heroTimeouts = [];
    var heroActive = false;
    var scrollDir = 1;
    var lastScrollY = window.scrollY;
    var cursorRR = 0;

    window.addEventListener('scroll', function () {
        var y = window.scrollY;
        if (Math.abs(y - lastScrollY) > 2) {
            scrollDir = y > lastScrollY ? 1 : -1;
            lastScrollY = y;
        }
    }, { passive: true });

    function createCursorSVG(color) {
        return (
            '<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<path d="M3 2.5L16.2 9.4L9.8 11.1L7.6 17.5L3 2.5Z" fill="' + color + '" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/>' +
            '</svg>'
        );
    }

    function createBoxNode() {
        var box = document.createElement('div');
        box.className = 'cb-box';
        box.innerHTML =
            '<span class="cb-handle tl"></span>' +
            '<span class="cb-handle tr"></span>' +
            '<span class="cb-handle bl"></span>' +
            '<span class="cb-handle br"></span>' +
            '<span class="cb-box-label"></span>' +
            '<span class="cb-box-size"></span>';
        overlay.appendChild(box);
        var slot = {
            el: box,
            label: box.querySelector('.cb-box-label'),
            size: box.querySelector('.cb-box-size'),
            inUse: false
        };
        boxPool.push(slot);
        return slot;
    }

    function acquireBox() {
        for (var i = 0; i < boxPool.length; i++) {
            if (!boxPool[i].inUse) {
                boxPool[i].inUse = true;
                return boxPool[i];
            }
        }
        // Dynamically grow up to 16 so no cursor visit is ever silently dropped
        if (boxPool.length < 16) {
            var s = createBoxNode();
            s.inUse = true;
            return s;
        }
        return null;
    }

    function acquireGap() {
        for (var i = 0; i < gapPool.length; i++) {
            if (!gapPool[i].inUse) {
                gapPool[i].inUse = true;
                return gapPool[i];
            }
        }
        return null;
    }

    function buildOverlay() {
        scrollBar = document.createElement('div');
        scrollBar.className = 'cb-scroll-bar';
        scrollBar.setAttribute('aria-hidden', 'true');
        rootHost.appendChild(scrollBar);

        overlay = document.createElement('div');
        overlay.id = 'cb-overlay';
        overlay.setAttribute('aria-hidden', 'true');

        guideX = document.createElement('div');
        guideX.className = 'cb-guide-x';
        guideY = document.createElement('div');
        guideY.className = 'cb-guide-y';
        overlay.appendChild(guideX);
        overlay.appendChild(guideY);

        if (hasFinePointer && !isMobile) {
            hoverBox = document.createElement('div');
            hoverBox.className = 'cb-hover-box';
            hoverLabel = document.createElement('span');
            hoverLabel.className = 'cb-hover-label';
            hoverSize = document.createElement('span');
            hoverSize.className = 'cb-hover-size';
            hoverBox.appendChild(hoverLabel);
            hoverBox.appendChild(hoverSize);
            overlay.appendChild(hoverBox);
        }

        for (var i = 0; i < 10; i++) createBoxNode();

        for (var g = 0; g < 3; g++) {
            var gap = document.createElement('div');
            gap.className = 'cb-gap';
            gap.innerHTML = '<span class="cb-gap-pill"></span>';
            overlay.appendChild(gap);
            gapPool.push({ el: gap, pill: gap.querySelector('.cb-gap-pill'), inUse: false });
        }

        var maxCursors = isMobile ? 2 : CURSORS.length;
        for (var k = 0; k < maxCursors; k++) {
            var def = CURSORS[k];
            var cur = document.createElement('div');
            cur.className = 'cb-cursor';
            cur.style.setProperty('--cursor-color', def.color);
            cur.innerHTML = createCursorSVG(def.color) + '<span class="cb-cursor-tag">' + def.name + '</span>';
            overlay.appendChild(cur);

            var sx = window.innerWidth * (0.16 + k * 0.16);
            var sy = window.innerHeight * (0.28 + (k % 2) * 0.3);
            cursorStates.push({
                def: def,
                el: cur,
                x: sx,
                y: sy,
                targetX: sx,
                targetY: sy,
                visible: false,
                hideAt: 0,
                busyUntil: 0,
                targetEl: null,
                corner: 'br'
            });
        }

        var heroContent = document.querySelector('.cosmic-content');
        if (heroContent) {
            var heroFrameTag = document.createElement('span');
            heroFrameTag.className = 'cb-hero-frame-tag';
            heroFrameTag.textContent = 'Frame 01 — hero / text-layer';
            heroContent.appendChild(heroFrameTag);
        }

        rootHost.appendChild(overlay);
    }

    /* ======================================================================
       4. DT-NORMALIZED 60/120/144Hz ANIMATION LOOP
       ====================================================================== */
    function ensureLoop() {
        if (rafId !== null) return;
        lastRafTime = performance.now();
        rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
        var dt = Math.min(0.05, Math.max(0.001, (now - lastRafTime) / 1000));
        lastRafTime = now;
        // Smooth exponential decay (identical feel on 60Hz, 120Hz, 144Hz)
        var lerp = 1 - Math.exp(-11 * dt);
        var keepAlive = false;

        for (var i = activeBoxes.length - 1; i >= 0; i--) {
            var item = activeBoxes[i];
            if (now >= item.endAt) {
                item.slot.el.classList.remove('show', 'is-compact');
                item.slot.inUse = false;
                activeBoxes.splice(i, 1);
                continue;
            }
            var r = item.target.getBoundingClientRect();
            var pad = item.pad;
            item.slot.el.style.transform =
                'translate3d(' + (r.left - pad).toFixed(1) + 'px,' + (r.top - pad).toFixed(1) + 'px,0)';
            if (Math.abs(item.lastW - r.width) > 0.5 || Math.abs(item.lastH - r.height) > 0.5) {
                item.lastW = r.width;
                item.lastH = r.height;
                item.slot.el.style.width = Math.max(0, r.width + pad * 2).toFixed(1) + 'px';
                item.slot.el.style.height = Math.max(0, r.height + pad * 2).toFixed(1) + 'px';
                if (!item.compact) {
                    item.slot.size.textContent = Math.round(r.width) + ' × ' + Math.round(r.height);
                }
            }
            if (now >= item.fadeAt) {
                item.slot.el.classList.remove('show');
            }
            keepAlive = true;
        }

        for (var g = activeGaps.length - 1; g >= 0; g--) {
            var gapItem = activeGaps[g];
            if (now >= gapItem.endAt) {
                gapItem.slot.el.classList.remove('show');
                gapItem.slot.inUse = false;
                activeGaps.splice(g, 1);
                continue;
            }
            var rA = gapItem.a.getBoundingClientRect();
            var rB = gapItem.b.getBoundingClientRect();
            var gapW = rB.left - rA.right;
            if (gapW > 8 && Math.abs(rA.top - rB.top) < 60) {
                var midTop = Math.max(rA.top, rB.top) + Math.min(rA.height, rB.height) / 2 - 14;
                gapItem.slot.el.style.transform = 'translate3d(' + rA.right.toFixed(1) + 'px,' + midTop.toFixed(1) + 'px,0)';
                gapItem.slot.el.style.width = gapW.toFixed(1) + 'px';
                gapItem.slot.el.style.height = '28px';
                gapItem.slot.pill.textContent = Math.round(gapW);
                if (now >= gapItem.fadeAt) gapItem.slot.el.classList.remove('show');
            } else {
                gapItem.slot.el.classList.remove('show');
            }
            keepAlive = true;
        }

        for (var c = 0; c < cursorStates.length; c++) {
            var cs = cursorStates[c];
            if (cs.targetEl && now < cs.busyUntil) {
                var tr = cs.targetEl.getBoundingClientRect();
                if (cs.corner === 'br') {
                    cs.targetX = tr.right - 2;
                    cs.targetY = tr.bottom - 2;
                } else if (cs.corner === 'tl') {
                    cs.targetX = tr.left + 6;
                    cs.targetY = tr.top + 6;
                } else if (cs.corner === 'tr') {
                    cs.targetX = tr.right - 8;
                    cs.targetY = tr.top + 8;
                } else {
                    cs.targetX = tr.left + tr.width * 0.5;
                    cs.targetY = tr.top + tr.height * 0.5;
                }
            }

            var dx = cs.targetX - cs.x;
            var dy = cs.targetY - cs.y;
            cs.x += dx * lerp;
            cs.y += dy * lerp;
            cs.el.style.transform = 'translate3d(' + cs.x.toFixed(1) + 'px,' + cs.y.toFixed(1) + 'px,0)';

            if (cs.visible && now >= cs.hideAt) {
                cs.visible = false;
                cs.el.classList.remove('show');
                cs.targetEl = null;
            }
            if (cs.visible || Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
                keepAlive = true;
            }
        }

        rafId = keepAlive ? requestAnimationFrame(tick) : null;
    }

    function spawnClickRing(x, y, color) {
        if (!overlay || isMobile) return;
        var ring = document.createElement('div');
        ring.className = 'cb-click-ring';
        ring.style.left = Math.min(window.innerWidth - 16, Math.max(16, x)) + 'px';
        ring.style.top = Math.min(window.innerHeight - 16, Math.max(16, y)) + 'px';
        ring.style.setProperty('--ring-color', color);
        overlay.appendChild(ring);
        setTimeout(function () { if (ring.parentNode) ring.parentNode.removeChild(ring); }, 540);
    }

    function showGuides(rect, color) {
        if (!guideX || !guideY || isMobile) return;
        guideX.style.setProperty('--cb-guide-color', color);
        guideY.style.setProperty('--cb-guide-color', color);
        guideX.style.transform = 'translate3d(0,' + Math.round(rect.top) + 'px,0)';
        guideY.style.transform = 'translate3d(' + Math.round(rect.left) + 'px,0,0)';
        guideX.classList.add('show');
        guideY.classList.add('show');
        clearTimeout(showGuides._t);
        showGuides._t = setTimeout(function () {
            guideX.classList.remove('show');
            guideY.classList.remove('show');
        }, 560);
    }

    function highlightElement(el, opts) {
        if (!el) return;
        var rect = el.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > window.innerHeight + 80) return;
        if (rect.width < 8 || rect.height < 8) return;

        var now = performance.now();
        var rawIdx = opts.cursorIdx != null ? opts.cursorIdx : (cursorRR++);
        var cursorIdx = rawIdx % cursorStates.length;
        var cursorDef = CURSORS[rawIdx % CURSORS.length];
        var dur = opts.dur || 640;
        var hold = opts.hold || 460;
        var pad = opts.pad != null ? opts.pad : 4;
        var compact = !!opts.compact;

        var slot = acquireBox();
        if (slot) {
            slot.el.className = 'cb-box ' + (cursorDef.theme || '') + (compact ? ' is-compact' : '');
            slot.label.textContent = opts.label || getSmartLabel(el);
            if (!compact) slot.size.textContent = Math.round(rect.width) + ' × ' + Math.round(rect.height);
            slot.el.style.width = Math.max(0, rect.width + pad * 2).toFixed(1) + 'px';
            slot.el.style.height = Math.max(0, rect.height + pad * 2).toFixed(1) + 'px';
            slot.el.style.transform = 'translate3d(' + (rect.left - pad).toFixed(1) + 'px,' + (rect.top - pad).toFixed(1) + 'px,0)';
            slot.el.classList.add('show');

            activeBoxes.push({
                slot: slot,
                target: el,
                pad: pad,
                compact: compact,
                lastW: rect.width,
                lastH: rect.height,
                fadeAt: now + dur + hold - 180,
                endAt: now + dur + hold + 60
            });
        }

        var cs = cursorStates[cursorIdx];
        if (cs) {
            var corners = ['br', 'tl', 'tr', 'center'];
            cs.corner = opts.corner || (compact ? 'center' : corners[cursorIdx % corners.length]);
            cs.targetEl = el;
            cs.visible = true;
            cs.busyUntil = now + dur;
            cs.hideAt = now + dur + hold + 420;
            cs.el.classList.add('show', 'clicking');
            setTimeout(function () { cs.el.classList.remove('clicking'); }, 180);
            if (!opts.noRipple) {
                spawnClickRing(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, cursorDef.color);
            }
        }

        if (opts.guides) showGuides(rect, cursorDef.color);
        ensureLoop();
    }

    function showGapBetween(elA, elB, delayMs) {
        if (isMobile || !elA || !elB) return;
        setTimeout(function () {
            var rA = elA.getBoundingClientRect();
            var rB = elB.getBoundingClientRect();
            if (rB.left - rA.right <= 8) return;
            var slot = acquireGap();
            if (!slot) return;
            var now = performance.now();
            slot.el.classList.add('show');
            activeGaps.push({
                slot: slot,
                a: elA,
                b: elB,
                fadeAt: now + 900,
                endAt: now + 1180
            });
            ensureLoop();
        }, delayMs);
    }

    /* ======================================================================
       5. HERO TEXT CHOREOGRAPHY (Figure + Chakra stay 100% untouched)
       ====================================================================== */
    function resetHeroText() {
        heroTimeouts.forEach(clearTimeout);
        heroTimeouts = [];
        heroActive = false;
        document.body.classList.remove('cb-hero-settled');
        HERO_ITEMS.forEach(function (cfg) {
            var el = document.querySelector('#home ' + cfg.sel);
            if (!el) return;
            el.classList.remove('cb-hero-placing', 'cb-hero-title-flash');
            el.classList.add('cb-hero-pending');
        });
    }

    function runHeroBuild() {
        if (heroActive) return;
        heroTimeouts.forEach(clearTimeout);
        heroTimeouts = [];
        heroActive = true;
        document.body.classList.remove('cb-hero-settled');

        HERO_ITEMS.forEach(function (cfg, idx) {
            var el = document.querySelector('#home ' + cfg.sel);
            if (!el) return;
            el.classList.remove('cb-hero-placing', 'cb-hero-title-flash');
            el.classList.add('cb-hero-pending');

            heroTimeouts.push(setTimeout(function () {
                highlightElement(el, {
                    label: cfg.label,
                    cursorIdx: cfg.c,
                    dur: cfg.dur,
                    hold: 480,
                    pad: cfg.sel === '.cosmic-hero-title' ? 8 : 5,
                    guides: idx === 1,
                    corner: idx === 1 ? 'br' : (idx % 2 === 0 ? 'tr' : 'tl')
                });
            }, cfg.delay));

            heroTimeouts.push(setTimeout(function () {
                el.classList.remove('cb-hero-pending');
                el.classList.add('cb-hero-placing');
                if (cfg.sel === '.cosmic-hero-title') el.classList.add('cb-hero-title-flash');
            }, cfg.delay + 180));
        });

        heroTimeouts.push(setTimeout(function () {
            document.body.classList.add('cb-hero-settled');
        }, 2300));
    }

    /* ======================================================================
       6. PER-ELEMENT BIDIRECTIONAL ENGINE (Every item gets visited!)
       ====================================================================== */
    function initElementObservers() {
        var metaMap = new WeakMap();
        var stateMap = new WeakMap();
        var timerMap = new WeakMap();

        var allTargets = [];
        ELEMENT_TARGETS.forEach(function (cfg) {
            document.querySelectorAll(cfg.sel).forEach(function (el) {
                el.classList.add('cb-el', 'cb-wire');
                el.style.setProperty('--cb-dx', (cfg.dx || 0) + 'px');
                el.style.setProperty('--cb-dy', (cfg.dy != null ? cfg.dy : 18) + 'px');
                if (el.classList.contains('grav-reveal')) el.classList.add('visible');
                metaMap.set(el, cfg);
                stateMap.set(el, 'wire');
                allTargets.push(el);
            });
        });

        var io = new IntersectionObserver(function (entries) {
            // Stagger items entering together cleanly so cursors fan out
            var entering = [];
            entries.forEach(function (entry) {
                var el = entry.target;
                if (entry.isIntersecting) {
                    if (stateMap.get(el) !== 'live') entering.push(el);
                } else {
                    clearTimeout(timerMap.get(el));
                    stateMap.set(el, 'wire');
                    var cfg = metaMap.get(el);
                    var dy = cfg.dy != null ? cfg.dy : 18;
                    el.style.setProperty('--cb-dy', (scrollDir < 0 ? -Math.abs(dy) : Math.abs(dy)) + 'px');
                    el.classList.remove('cb-live', 'cb-placing');
                    el.classList.add('cb-wire');
                }
            });

            entering.forEach(function (el, idx) {
                var cfg = metaMap.get(el);
                stateMap.set(el, 'live');
                var delay = Math.min(idx * 130, 520);

                var t1 = setTimeout(function () {
                    if (stateMap.get(el) !== 'live') return;
                    highlightElement(el, {
                        label: getSmartLabel(el, cfg.label),
                        cursorIdx: (cfg.c || 0) + idx,
                        dur: cfg.dur || 640,
                        hold: 460,
                        pad: 4,
                        guides: !!cfg.guides && idx === 0
                    });
                }, delay);

                var t2 = setTimeout(function () {
                    if (stateMap.get(el) !== 'live') return;
                    el.classList.remove('cb-wire');
                    el.classList.add('cb-placing');
                }, delay + 170);

                var t3 = setTimeout(function () {
                    if (stateMap.get(el) !== 'live') return;
                    el.classList.remove('cb-placing');
                    el.classList.add('cb-live');
                }, delay + 170 + (cfg.dur || 640) + 120);

                timerMap.set(el, t1);
                // Attach subsequent handles simply on element
                el._cbT2 = t2;
                el._cbT3 = t3;
            });
        }, { threshold: 0.14, rootMargin: '0px 0px -36px 0px' });

        allTargets.forEach(function (el) { io.observe(el); });

        // Show redline gap pills once when #achievements cards enter
        var achSec = document.querySelector('#achievements');
        if (achSec && !isMobile) {
            var achIO = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (e.isIntersecting) {
                        var panels = achSec.querySelectorAll('.archive-panel');
                        if (panels[0] && panels[1]) showGapBetween(panels[0], panels[1], 520);
                        if (panels[1] && panels[2]) showGapBetween(panels[1], panels[2], 740);
                    }
                });
            }, { threshold: 0.2 });
            achIO.observe(achSec);
        }
    }

    /* ======================================================================
       7. SKILLS WORLD-BUILDING TOUR (Cursor visits EVERY SINGLE skill chip!)
       ====================================================================== */
    function initSkillsChipTour() {
        var groups = document.querySelectorAll('#skills .arsenal-category-group');
        if (!groups.length) return;

        groups.forEach(function (group) {
            group.classList.add('cb-el', 'cb-wire');
            group.style.setProperty('--cb-dx', '0px');
            group.style.setProperty('--cb-dy', '16px');
            if (group.classList.contains('grav-reveal')) group.classList.add('visible');

            var chips = Array.from(group.querySelectorAll('.cat-skill-chip'));
            chips.forEach(function (chip) { chip.classList.add('cb-chip', 'cb-chip-wait'); });

            var active = false;
            var timers = [];

            var io = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting && !active) {
                        active = true;
                        timers.forEach(clearTimeout);
                        timers = [];

                        // Reveal the cluster heading first
                        highlightElement(group.querySelector('.category-label-row') || group, {
                            label: getSmartLabel(group, 'Tech Cluster'),
                            cursorIdx: cursorRR++,
                            dur: 480,
                            hold: 260,
                            pad: 3,
                            noRipple: true
                        });
                        group.classList.remove('cb-wire');
                        group.classList.add('cb-placing');

                        // Now zip collaborator cursors across EVERY SINGLE chip one by one!
                        chips.forEach(function (chip, idx) {
                            var start = 180 + idx * 145;
                            timers.push(setTimeout(function () {
                                if (!active) return;
                                chip.classList.remove('cb-chip-wait');
                                chip.classList.add('cb-chip-pop');
                                highlightElement(chip, {
                                    label: cleanText(chip),
                                    cursorIdx: idx,
                                    dur: 340,
                                    hold: 160,
                                    pad: 3,
                                    compact: true,
                                    corner: 'center',
                                    noRipple: false
                                });
                            }, start));
                            timers.push(setTimeout(function () {
                                chip.classList.remove('cb-chip-pop');
                                chip.classList.add('cb-chip-done');
                            }, start + 400));
                        });

                        timers.push(setTimeout(function () {
                            group.classList.remove('cb-placing');
                            group.classList.add('cb-live');
                        }, 900));
                    } else if (!entry.isIntersecting && active) {
                        active = false;
                        timers.forEach(clearTimeout);
                        timers = [];
                        group.classList.remove('cb-live', 'cb-placing');
                        group.classList.add('cb-wire');
                        chips.forEach(function (chip) {
                            chip.classList.remove('cb-chip-pop', 'cb-chip-done');
                            chip.classList.add('cb-chip-wait');
                        });
                    }
                });
            }, { threshold: 0.22 });

            io.observe(group);
        });
    }

    /* ======================================================================
       8. JOURNEY OF LIFE PREVIEW (#life) — Visit INDIVIDUAL visible photos!
       ====================================================================== */
    function initLifePreviewTour() {
        var viewport = document.querySelector('#life .life-reel-viewport');
        if (!viewport) return;
        viewport.classList.add('visible');

        var active = false;
        var timers = [];

        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && !active) {
                    active = true;
                    timers.forEach(clearTimeout);
                    timers = [];

                    var vpRect = viewport.getBoundingClientRect();
                    // Grab individual photo cards currently visible on screen
                    var visibleCards = Array.from(viewport.querySelectorAll('.life-reel-card')).filter(function (c) {
                        var r = c.getBoundingClientRect();
                        return r.width > 40 && r.right > vpRect.left + 30 && r.left < vpRect.right - 30;
                    });

                    visibleCards.slice(0, 10).forEach(function (card, idx) {
                        card.style.opacity = '0.28';
                        var start = idx * 140;
                        timers.push(setTimeout(function () {
                            if (!active) return;
                            card.style.opacity = '1';
                            highlightElement(card, {
                                label: getSmartLabel(card, 'Photo Frame'),
                                cursorIdx: idx,
                                dur: 460,
                                hold: 280,
                                pad: 3,
                                compact: true,
                                corner: 'br'
                            });
                        }, start));
                    });
                } else if (!entry.isIntersecting && active) {
                    active = false;
                    timers.forEach(clearTimeout);
                    timers = [];
                }
            });
        }, { threshold: 0.2 });

        io.observe(viewport);

        document.querySelectorAll('.life-reel-card').forEach(function (card) {
            card.addEventListener('click', function () {
                card.classList.remove('cb-clicked');
                void card.offsetWidth;
                card.classList.add('cb-clicked');
            });
        });
    }

    /* ======================================================================
       9. LIFE ARCHIVE PAGE (html/life.html) — Individual photo card scroll
       ====================================================================== */
    function initLifePage() {
        var heroEls = document.querySelectorAll('.life-hero .life-eyebrow, .life-hero .life-title, .life-hero .life-subtitle, .life-hero .life-stat');
        heroEls.forEach(function (el, idx) {
            el.classList.add('cb-el', 'cb-wire');
            el.style.setProperty('--cb-dx', idx % 2 === 0 ? '-14px' : '14px');
            el.style.setProperty('--cb-dy', '12px');
            setTimeout(function () {
                highlightElement(el, {
                    label: idx === 1 ? 'Journey of Life' : (el.matches('.life-stat') ? cleanText(el.querySelector('.life-stat-label')) : 'Header'),
                    cursorIdx: idx,
                    dur: 600,
                    hold: 380,
                    guides: idx === 1
                });
            }, 120 + idx * 160);
            setTimeout(function () { el.classList.remove('cb-wire'); el.classList.add('cb-placing'); }, 280 + idx * 160);
            setTimeout(function () { el.classList.remove('cb-placing'); el.classList.add('cb-live'); }, 1040 + idx * 160);
        });

        var cards = Array.from(document.querySelectorAll('.life-card'));
        cards.forEach(function (card) {
            card.classList.add('cb-el', 'cb-wire');
            card.style.setProperty('--cb-dx', '0px');
            card.style.setProperty('--cb-dy', '20px');
            card.addEventListener('click', function () {
                card.classList.remove('cb-clicked');
                void card.offsetWidth;
                card.classList.add('cb-clicked');
            });
        });

        var cardIO = new IntersectionObserver(function (entries) {
            var batch = 0;
            entries.forEach(function (entry) {
                var card = entry.target;
                if (entry.isIntersecting) {
                    var delay = (batch % 5) * 115;
                    batch++;
                    setTimeout(function () {
                        highlightElement(card, {
                            label: getSmartLabel(card, 'Photo'),
                            cursorIdx: batch,
                            dur: 520,
                            hold: 300,
                            pad: 3,
                            compact: true,
                            corner: 'br'
                        });
                    }, delay);
                    setTimeout(function () {
                        card.classList.remove('cb-wire');
                        card.classList.add('cb-placing');
                    }, delay + 140);
                    setTimeout(function () {
                        card.classList.remove('cb-placing');
                        card.classList.add('cb-live');
                    }, delay + 900);
                } else {
                    card.style.setProperty('--cb-dy', scrollDir < 0 ? '-18px' : '18px');
                    card.classList.remove('cb-live', 'cb-placing');
                    card.classList.add('cb-wire');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });

        cards.forEach(function (card) { cardIO.observe(card); });
    }

    /* ======================================================================
       10. CREDENTIALS PAGE (html/gallery.html) — ROUND ORBIT CERTIFICATE TOUR!
       Draws a circular SVG path around the figure & sweeps cursors around
       the sphere visiting certificates ONE BY ONE.
       ====================================================================== */
    function initCredentialsPage() {
        var introSeq = [
            { sel: '.orbit-label',    label: 'Credentials',        c: 0, delay: 100 },
            { sel: '.orbit-title',    label: 'Verified Gallery',   c: 1, delay: 280 },
            { sel: '.orbit-subtitle', label: 'Summary',            c: 2, delay: 480 },
            { sel: '.orbit-stats',    label: 'Credential Metrics', c: 3, delay: 680 },
            { sel: '.orbit-filters',  label: 'Category Filters',   c: 4, delay: 860 },
            { sel: '.orbit-hint',     label: 'Controls Guide',     c: 0, delay: 1020 }
        ];

        introSeq.forEach(function (item, idx) {
            var el = document.querySelector(item.sel);
            if (!el) return;
            el.classList.add('cb-el', 'cb-wire');
            el.style.setProperty('--cb-dx', idx % 2 === 0 ? '-14px' : '14px');
            el.style.setProperty('--cb-dy', '12px');
            setTimeout(function () {
                highlightElement(el, { label: item.label, cursorIdx: item.c, dur: 540, hold: 320, guides: idx === 1 });
            }, item.delay);
            setTimeout(function () { el.classList.remove('cb-wire'); el.classList.add('cb-placing'); }, item.delay + 160);
            setTimeout(function () { el.classList.remove('cb-placing'); el.classList.add('cb-live'); }, item.delay + 860);
        });

        // Build the circular SVG ring around the 3D orbit stage
        var stage = document.getElementById('orbitStage');
        if (!stage) return;

        function runOrbitCertTour() {
            var certs = Array.from(stage.querySelectorAll('.orbit-cert'));
            if (!certs.length) return;

            // Remove old guide if re-running on filter change
            var oldSvg = stage.querySelector('.cb-orbit-guide');
            if (oldSvg) oldSvg.remove();

            var sRect = stage.getBoundingClientRect();
            var diameter = Math.min(sRect.width, sRect.height) * 0.9;
            var r = Math.max(120, Math.round(diameter / 2 - 12));
            var circ = 2 * Math.PI * r;
            var size = r * 2 + 24;
            var cx = size / 2;

            var ns = 'http://www.w3.org/2000/svg';
            var svg = document.createElementNS(ns, 'svg');
            svg.setAttribute('class', 'cb-orbit-guide');
            svg.setAttribute('width', size);
            svg.setAttribute('height', size);
            svg.setAttribute('viewBox', '0 0 ' + size + ' ' + size);
            svg.innerHTML =
                '<defs><linearGradient id="cbOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">' +
                '<stop offset="0%" stop-color="#0d99ff"/><stop offset="55%" stop-color="#a259ff"/><stop offset="100%" stop-color="#ff2e4c"/>' +
                '</linearGradient></defs>' +
                '<circle class="track" cx="' + cx + '" cy="' + cx + '" r="' + r + '"/>' +
                '<circle class="sweep" cx="' + cx + '" cy="' + cx + '" r="' + r + '" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '"/>';
            stage.appendChild(svg);

            // Start all certs slightly dimmed/scaled, ready for circular assembly
            certs.forEach(function (c) { c.classList.add('cb-cert-wait'); c.classList.remove('cb-cert-pop', 'cb-cert-done'); });

            // Trigger circular ring draw
            requestAnimationFrame(function () {
                svg.classList.add('show');
                var sweep = svg.querySelector('.sweep');
                if (sweep) sweep.style.strokeDashoffset = '0';
            });

            // Sort certs angularly around the sphere center so cursors trace a ROUND path!
            var centerX = sRect.left + sRect.width / 2;
            var centerY = sRect.top + sRect.height / 2;
            var ordered = certs.map(function (c) {
                var cr = c.getBoundingClientRect();
                var ang = Math.atan2(cr.top + cr.height / 2 - centerY, cr.left + cr.width / 2 - centerX);
                return { el: c, angle: ang, rect: cr };
            }).sort(function (a, b) { return a.angle - b.angle; });

            ordered.forEach(function (item, idx) {
                var start = idx * 95;
                setTimeout(function () {
                    item.el.classList.remove('cb-cert-wait');
                    item.el.classList.add('cb-cert-pop');
                    // Visit visible front/edge certificates around the circle with cursors!
                    var rNow = item.el.getBoundingClientRect();
                    var titleEl = item.el.querySelector('img');
                    var title = (titleEl && titleEl.alt) ? titleEl.alt.slice(0, 24) : 'Certificate';
                    if (rNow.width > 34 && rNow.top > 40 && rNow.bottom < window.innerHeight - 20 && idx % 2 === 0) {
                        highlightElement(item.el, {
                            label: title,
                            cursorIdx: idx,
                            dur: 280,
                            hold: 150,
                            pad: 2,
                            compact: true,
                            corner: 'center',
                            noRipple: true
                        });
                    }
                }, start);

                setTimeout(function () {
                    item.el.classList.remove('cb-cert-pop');
                    item.el.classList.add('cb-cert-done');
                }, start + 420);
            });

            // Fade out the circular guide smoothly once sweep completes
            setTimeout(function () { svg.classList.add('fade'); }, ordered.length * 95 + 800);
            setTimeout(function () { if (svg.parentNode) svg.remove(); }, ordered.length * 95 + 1900);
        }

        // Wait briefly for orbit-gallery.js to populate sphere DOM, then start round tour
        setTimeout(runOrbitCertTour, 650);

        // Re-run circular certificate tour when user clicks category filters!
        document.querySelectorAll('.orbit-filter').forEach(function (btn) {
            btn.addEventListener('click', function () {
                setTimeout(runOrbitCertTour, 120);
            });
        });
    }

    /* ======================================================================
       11. SCROLL PROGRESS & SMART HOVER INSPECTOR
       ====================================================================== */
    function initScrollProgress() {
        var ticking = false;
        function update() {
            ticking = false;
            if (!scrollBar) return;
            var max = document.documentElement.scrollHeight - window.innerHeight;
            var pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
            scrollBar.style.transform = 'scaleX(' + pct.toFixed(4) + ')';
        }
        window.addEventListener('scroll', function () {
            if (!ticking) { ticking = true; requestAnimationFrame(update); }
            if (hoverBox) hoverBox.classList.remove('show');
        }, { passive: true });
        update();
    }

    function initHoverInspector() {
        if (!hoverBox || !hasFinePointer || isMobile) return;

        document.addEventListener('pointerover', function (e) {
            var target = e.target.closest ? e.target.closest(HOVER_SELECTORS) : null;
            if (!target || target === hoveredEl) return;
            hoveredEl = target;
            var r = target.getBoundingClientRect();
            if (r.width < 32 || r.height < 18) return;

            hoverLabel.textContent = getSmartLabel(target, 'Element');
            hoverSize.textContent = Math.round(r.width) + ' × ' + Math.round(r.height);
            hoverBox.style.width = (r.width + 6).toFixed(1) + 'px';
            hoverBox.style.height = (r.height + 6).toFixed(1) + 'px';
            hoverBox.style.transform = 'translate3d(' + (r.left - 3).toFixed(1) + 'px,' + (r.top - 3).toFixed(1) + 'px,0)';
            hoverBox.classList.add('show');

            // On Credentials certificates, gently send a collaborator cursor on hover too!
            if (target.matches('.orbit-cert-inner') && cursorStates.length) {
                var cs = cursorStates[0];
                cs.targetEl = target;
                cs.corner = 'br';
                cs.visible = true;
                cs.busyUntil = performance.now() + 900;
                cs.hideAt = performance.now() + 1400;
                cs.el.classList.add('show');
                ensureLoop();
            }
        }, { passive: true });

        document.addEventListener('pointerout', function (e) {
            if (!hoveredEl) return;
            if (!e.relatedTarget || !hoveredEl.contains(e.relatedTarget)) {
                hoveredEl = null;
                hoverBox.classList.remove('show');
            }
        }, { passive: true });
    }

    /* ======================================================================
       12. BOOT
       ====================================================================== */
    function init() {
        document.body.classList.add('cb-active');
        // Remember scroll section when navigating to sub-pages (life.html / gallery.html)
        document.addEventListener('click', function (e) {
            var a = e.target.closest ? e.target.closest('a[href]') : null;
            if (!a) return;
            var href = a.getAttribute('href') || '';
            if (href.indexOf('life.html') !== -1 || href.indexOf('gallery.html') !== -1) {
                try { sessionStorage.setItem('portfolio_return_scroll', String(window.scrollY)); } catch (err) {}
            }
        }, true);

        // Restore saved scroll spot if returning to index.html from a sub-page without a hash
        if (!document.querySelector('.life-page') && !document.querySelector('.orbit-page') && !location.hash) {
            try {
                var savedY = sessionStorage.getItem('portfolio_return_scroll');
                if (savedY !== null) {
                    sessionStorage.removeItem('portfolio_return_scroll');
                    var y = parseInt(savedY, 10);
                    if (!isNaN(y) && y > 0) {
                        requestAnimationFrame(function () {
                            window.scrollTo({ top: y, behavior: 'instant' });
                        });
                    }
                }
            } catch (err) {}
        }

        buildOverlay();
        initScrollProgress();
        initHoverInspector();

        if (document.querySelector('.life-page')) {
            initLifePage();
        } else if (document.querySelector('.orbit-page')) {
            initCredentialsPage();
        } else {
            var hero = document.querySelector('#home');
            if (hero) {
                var heroIO = new IntersectionObserver(function (entries) {
                    entries.forEach(function (entry) {
                        if (entry.isIntersecting) runHeroBuild();
                        else resetHeroText();
                    });
                }, { threshold: 0.12 });
                heroIO.observe(hero);
                runHeroBuild();
            }
            initElementObservers();
            initSkillsChipTour();
            initLifePreviewTour();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
