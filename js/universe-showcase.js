/**
 * universe-showcase.js v2.0 — Exact User-Directed Projects Universe
 * --------------------------------------------------------------------------
 * Every single card, badge, link, screenshot, and mini-demo follows the
 * user's project-by-project specification:
 *   - Neuroviai        : Live embedded neuroviai.dev frame (click -> site)
 *   - Mr. Memecredible : Real stage1..9 PNG demo + Marketplace link
 *   - CraftingBrain    : Live embedded craftingbrain.com frame
 *   - Sangramjeet CLI  : Real `npx sangramjeet` NPM CLI demo + Copy button
 *   - AIExamTool       : Private FAISS/RAG exam pipeline
 *   - Virtual Therapist: Calm breathing frequency orb + text prompt replies
 *                        (no robotic TTS, clearly labeled GitHub / no license)
 *   - CNN Summarizer   : Early learning milestone + Hugging Face link
 *   - Sebastian        : Real matrix-LED face screenshot (face.png) + caps
 *   - Genesis          : Real hub.png + toggle to topology-mode.png + caps
 *   - Job Application  : Animated Chrome -> wellfound.com -> auto-apply flow
 *   - Video Pipeline   : Animated photos -> AI timeline -> YouTube upload
 *   - Cold Mails       : Draft-only private email generator demo
 *   - LinkedIn Outreach: Animated profile search -> DM -> reply check
 *   - Streak Guardian  : GitHub contribution grid + FOR SALE badge
 *   - All Agents       : Explicitly tagged FOR SALE / Available to buy
 *   - No "GENESIS:" prefixes anywhere. No removed projects anywhere.
 */
(function () {
    'use strict';

    var ACCENT_CYCLE = [''];
    var mounted = false;
    var activeFilter = 'all';
    var searchTerm = '';

    function esc(s) {
        return String(s || '').replace(/[&<>"']/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    function badgeClass(status) {
        if (status === 'LIVE') return 'is-live';
        if (status === 'MARKETPLACE') return 'is-market';
        if (status === 'GITHUB') return 'is-github';
        if (status === 'OPEN SOURCE') return 'is-oss';
        if (status === 'NPM CLI') return 'is-oss';
        if (status === 'FOR SALE') return 'is-sale';
        if (status === 'BUILDING') return 'is-building';
        return 'is-private';
    }

    function badgeLabel(status) {
        if (status === 'FOR SALE') return 'FOR SALE';
        if (status === 'BUILDING') return 'BUILDING';
        if (status === 'MARKETPLACE') return 'VS CODE MARKETPLACE';
        if (status === 'GITHUB') return 'GITHUB';
        if (status === 'OPEN SOURCE') return 'OPEN SOURCE · MIT';
        return status || 'PRIVATE';
    }

    /* Inline brand SVG icons (Python, GitHub, React, Next.js, Node.js, TypeScript, Docker, FastAPI) */
    function techIconSvg(name) {
        var n = String(name || '').toLowerCase();
        if (n.indexOf('python') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#3776AB" d="M11.9 2C7.4 2 7.7 4 7.7 4v2.1h4.4v.6H6S3 6.4 3 11s2.6 4.4 2.6 4.4h1.6v-2.1s-.1-2.6 2.5-2.6h4.4s2.4 0 2.4-2.4V4.5S16.9 2 11.9 2zm-2.4 1.5a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"/><path fill="#FFD43B" d="M12.1 22c4.5 0 4.2-2 4.2-2v-2.1h-4.4v-.6H18s3 .3 3-4.3-2.6-4.4-2.6-4.4h-1.6v2.1s.1 2.6-2.5 2.6H9.9s-2.4 0-2.4 2.4v3.8S7.1 22 12.1 22zm2.4-1.5a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"/></svg>';
        }
        if (n.indexOf('github') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" fill="#e2e8f0" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.68.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>';
        }
        if (n.indexOf('react') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="2.1" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/></svg>';
        }
        if (n.indexOf('next') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="#111" stroke="#fff" stroke-width="1.2"/><path d="M8.5 16V8l7.5 10M15.5 8v4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>';
        }
        if (n.indexOf('node') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#5FA04E" d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z"/></svg>';
        }
        if (n.indexOf('typescript') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6"/><text x="12" y="16" font-size="10" font-weight="700" fill="#fff" text-anchor="middle" font-family="sans-serif">TS</text></svg>';
        }
        if (n.indexOf('fastapi') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#009688"/><path fill="#fff" d="M13 5L7.5 13H12l-1 6 5.5-8H12l1-6z"/></svg>';
        }
        if (n.indexOf('docker') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><path fill="#2496ED" d="M3 13h18c-.2 3.2-2.6 6-7 6-4.5 0-8-2.2-11-6zm3-4h3v3H6V9zm4 0h3v3h-3V9zm4 0h3v3h-3V9z"/></svg>';
        }
        if (n.indexOf('tauri') !== -1 || n.indexOf('rust') !== -1) {
            return '<svg class="us-tech-ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="#24C8DB" stroke-width="2"/><circle cx="12" cy="12" r="3" fill="#FFC131"/></svg>';
        }
        return '';
    }

    /* Female natural voice selector — strictly prefers female human-like voices */
    function pickBestVoice(langPrefix) {
        if (!('speechSynthesis' in window)) return null;
        var voices = window.speechSynthesis.getVoices() || [];
        var maleBan = /\b(david|mark|george|ravi|prabhat|daniel|alex|fred|paul|tom|guy|andrew|brian|ryan|eric|steffan)\b/i;
        var femaleGood = /\b(aria|jenny|sonia|neerja|samantha|zira|eva|natasha|libby|emma|ava|maya|swara|lekha|veena|karen|moira|tessa|victoria|female|google uk english female|google us english|google हिन्दी)\b/i;

        var candidates = voices.filter(function (v) {
            return !maleBan.test(v.name || '');
        });
        var langMatches = candidates.filter(function (v) {
            return (v.lang || '').toLowerCase().indexOf(langPrefix) === 0;
        });
        var best = langMatches.find(function (v) { return femaleGood.test(v.name || '') && /natural|neural|online|google/i.test(v.name || ''); })
            || langMatches.find(function (v) { return femaleGood.test(v.name || ''); })
            || candidates.find(function (v) { return femaleGood.test(v.name || ''); })
            || langMatches[0]
            || candidates[0]
            || null;
        return best;
    }

    function speakText(text, lang, onStart, onDone) {
        if (onStart) onStart();
        if ('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
                var utt = new SpeechSynthesisUtterance(text);
                utt.lang = lang || 'en-US';
                utt.rate = 0.94;
                utt.pitch = 1.08; // warmer female register fallback
                var voice = pickBestVoice((lang || 'en').slice(0, 2).toLowerCase());
                if (voice) utt.voice = voice;
                var finished = false;
                var finish = function () {
                    if (finished) return;
                    finished = true;
                    if (onDone) onDone();
                };
                utt.onend = finish;
                utt.onerror = finish;
                window.speechSynthesis.speak(utt);
                setTimeout(finish, Math.max(2600, text.length * 72));
                return true;
            } catch (e) {}
        }
        setTimeout(function () { if (onDone) onDone(); }, 2200);
        return false;
    }

    function getAllProjects() {
        return (window.UNIVERSE_DATA && Array.isArray(window.UNIVERSE_DATA.projects))
            ? window.UNIVERSE_DATA.projects.slice()
            : [];
    }

    function renderHandles(tag, dim) {
        return (
            '<span class="us-handle tl"></span><span class="us-handle tr"></span>' +
            '<span class="us-handle bl"></span><span class="us-handle br"></span>' +
            '<span class="us-node-tag"># ' + esc(tag) + '</span>' +
            '<span class="us-dim-pill">' + esc(dim) + '</span>'
        );
    }

    /* ======================================================================
       EXACT PER-PROJECT DEMOS
       ====================================================================== */
    function buildLiveFrame(url, displayHost, useScreenshot) {
        var inner = useScreenshot
            ? '<img class="live-frame-shot" src="https://api.microlink.io/?url=' + encodeURIComponent(url) + '&screenshot=true&meta=false&embed=screenshot.url" alt="' + esc(displayHost) + ' live site preview" loading="lazy" onerror="this.style.display=\'none\';">'
            : '<iframe src="' + esc(url) + '" title="' + esc(displayHost) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade" sandbox="allow-scripts allow-same-origin"></iframe>';

        return (
            '<div class="demo-live-frame">' +
            '  <div class="live-frame-bar">' +
            '    <span class="live-frame-dots"><i></i><i></i><i></i></span>' +
            '    <span>' + esc(displayHost) + '</span>' +
            '    <span style="margin-left:auto;color:#4ade80;">● LIVE</span>' +
            '  </div>' +
            '  <div class="live-frame-wrap">' +
            '    ' + inner +
            '    <a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer" class="live-frame-click">' +
            '      <span class="live-frame-cta">Open Live Site ↗</span>' +
            '    </a>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildMemecredibleDemo() {
        var lines = [
            'const user = fetchProfile();',
            'let tokens: any = response;',
            'if (tokens = null) return;',
            'console.log(unusedVar);',
            'await riskyCall() // no try/catch',
            'eval(userInput); // critical!'
        ];
        return (
            '<div class="demo-meme">' +
            '  <div class="meme-editor">' +
            '    <div class="meme-editor-bar"><span>extension.ts</span><span>&lt;16ms</span></div>' +
            '    <div class="meme-code">' +
            lines.map(function (ln, i) {
                return '<div class="meme-line" data-i="' + i + '"><span class="meme-ln">' + (i + 1) + '</span><span>' + esc(ln) + '</span></div>';
            }).join('') +
            '    </div>' +
            '    <div class="meme-controls">' +
            '      <button type="button" id="memeAddBtn">+ Bug</button>' +
            '      <button type="button" id="memeFixBtn">✓ Fix</button>' +
            '    </div>' +
            '  </div>' +
            '  <div class="meme-panel">' +
            '    <img src="./images/demos/memecredible/stage1.png" alt="Mr. Memecredible stage" class="meme-face" id="memeFace">' +
            '    <span class="meme-stage-lbl" id="memeStageLbl">Stage 1 / 9</span>' +
            '    <span class="meme-err-cnt" id="memeErrCnt">0 errors · Zen</span>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildNpmCliDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="npm-box">' +
            '    <div class="npm-steps">' +
            '      <div><b>Step 1:</b> Open <b>Command Prompt (CMD)</b>, PowerShell, or Terminal</div>' +
            '      <div><b>Step 2:</b> Paste the command below &amp; press Enter (requires Node.js):</div>' +
            '    </div>' +
            '    <div class="npm-cmd"><span>$ npx sangramjeet</span><button type="button" class="us-btn" id="copyNpmBtn" style="padding:2px 7px;font-size:9px;">Copy</button></div>' +
            '    <div style="border:1px solid rgba(13,153,255,0.42);border-radius:6px;padding:8px 10px;background:rgba(13,153,255,0.06);">' +
            '      <div style="color:#7cc9ff;font-weight:700;margin-bottom:3px;">Sangramjeet Ghosh (@JeetInTech)</div>' +
            '      <div>AI &amp; Full-Stack Developer (2026)</div>' +
            '      <div>Python · FastAPI · Next.js · RAG</div>' +
            '      <div style="color:#93c5fd;">Founder @ neuroviai.dev</div>' +
            '    </div>' +
            '  </div>' +
            '  <div class="mini-term-line">Shortcut alias: <b>npx jeet</b> — opens my live developer card in any terminal.</div>' +
            '</div>'
        );
    }

    function buildVirtualTherapistDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="vt-chat-box">' +
            '    <div class="vt-calm-wave" id="vtWave"><i></i><i></i><i></i><i></i></div>' +
            '    <div class="vt-bubble" id="vtReply">Hi, I’m here to listen. Tap a feeling below for calm text + gentle voice guidance.</div>' +
            '  </div>' +
            '  <div class="seb-quick" id="vtPrompts">' +
            '    <button type="button" data-vt="low">I’m not feeling well</button>' +
            '    <button type="button" data-vt="stress">Feeling stressed</button>' +
            '    <button type="button" data-vt="focus">Can’t focus</button>' +
            '  </div>' +
            '  <div style="font-size:9px;color:#94a3b8;">Source on GitHub (no OSS license) · Calm breathing chat</div>' +
            '</div>'
        );
    }

    function buildCnnDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="mini-term-line"><b>Early Learning Milestone</b> — built while first learning NLP &amp; transformer summarization on CNN/DailyMail news data.</div>' +
            '  <div class="pipe-flow">' +
            '    <span class="pipe-step is-on">News Article (500 words)</span>' +
            '    <span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Transformer</span>' +
            '    <span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step is-on">3-line Summary</span>' +
            '  </div>' +
            '  <div class="mini-term-line">Kept honestly as a milestone showing where my AI journey began.</div>' +
            '</div>'
        );
    }

    function buildAiExamDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow">' +
            '    <span class="pipe-step is-on">Syllabus PDF</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step is-on">FAISS Index</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">RAG Check</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step is-on">Graded Answer</span>' +
            '  </div>' +
            '  <div class="mini-term-line">Strictly grounded in uploaded syllabus notes — private academic evaluation system.</div>' +
            '</div>'
        );
    }

    function buildSebastianDemo() {
        return (
            '<div class="demo-shot">' +
            '  <img class="is-full-ui" src="./images/demos/genesis/sebastian-ui.jpg" alt="Sebastian Desktop HUD" loading="lazy">' +
            '  <div class="demo-shot-cap">' +
            '    <span><b>54K+ lines Python</b> · 199 modules · <b>114 tools</b> · Silero VAD + Whisper + Kokoro TTS · pgvector · Offline Ollama.</span>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildGenesisDemo() {
        return (
            '<div class="demo-shot">' +
            '  <img class="is-full-ui" src="./images/demos/genesis/genesis-command.jpg" alt="Genesis Central Command particle face UI" loading="lazy">' +
            '  <div class="demo-shot-cap">' +
            '    <span><b>Central Command</b> · Monitors 10 live agents, attention queue &amp; voice lock. <b>More screenshots inside Details ↗</b></span>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildJobAgentDemo() {
        return (
            '<div class="demo-pad" id="demoJobAgent">' +
            '  <div class="npm-box" style="margin:0;">' +
            '    <div class="npm-cmd" style="margin-bottom:5px;"><span>Chrome → wellfound.com/jobs</span><span id="jaStepLbl" style="color:#4ade80;">Ready</span></div>' +
            '    <div id="jaLog" style="font-size:9.3px;color:#cbd5e1;">Click run to simulate opening Chrome, searching Wellfound &amp; applying.</div>' +
            '  </div>' +
            '  <button type="button" class="us-btn primary" id="jaRunBtn" style="align-self:flex-start;">▶ Run Wellfound Auto-Apply</button>' +
            '</div>'
        );
    }

    function buildVideoPipelineDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow" id="vpSteps">' +
            '    <span class="pipe-step is-on">Photos / Frames</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">AI Sequence</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Render MP4</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">YouTube Upload</span>' +
            '  </div>' +
            '  <div class="mini-term-line" id="vpStatus">Assembles photos &amp; real clips into a finished video automatically (~1h end-to-end pipeline).</div>' +
            '  <button type="button" class="us-btn" id="vpPlayBtn" style="align-self:flex-start;">▶ Animate Pipeline</button>' +
            '</div>'
        );
    }

    function buildColdMailsDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="npm-box" style="margin:0;">' +
            '    <div style="color:#fbbf24;margin-bottom:4px;">● PRIVATE DRAFT (Never blind-sent)</div>' +
            '    <div><b>To:</b> founder@startup.ai</div>' +
            '    <div><b>Subj:</b> Quick AI automation idea for your team</div>' +
            '    <div style="color:#94a3b8;margin-top:4px;">“Hi — noticed your team is scaling content workflows…”</div>' +
            '  </div>' +
            '  <div class="mini-term-line">Researches target &amp; saves personalized <b>email drafts</b> for human review before send.</div>' +
            '</div>'
        );
    }

    function buildLinkedInOutreachDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow" id="liSteps">' +
            '    <span class="pipe-step is-on">Open LinkedIn</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Search People</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Send DM</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Check Replies</span>' +
            '  </div>' +
            '  <div class="mini-term-line" id="liStatus">Tracks outbound DMs &amp; checks inbox responses inside SQLite CRM logs.</div>' +
            '  <button type="button" class="us-btn" id="liPlayBtn" style="align-self:flex-start;">▶ Simulate Outreach</button>' +
            '</div>'
        );
    }

    function buildStreakDemo() {
        var cells = '';
        for (var i = 0; i < 30; i++) {
            var cls = (i % 7 === 0) ? 'hi' : ((i % 2 === 0 || i > 18) ? 'on' : '');
            cells += '<i class="' + cls + '"></i>';
        }
        return (
            '<div class="demo-pad">' +
            '  <div class="streak-grid">' + cells + '</div>' +
            '  <div class="mini-term-line"><b>Streak Guardian:</b> Checks GitHub daily via Ollama + verifies contribution commit. <b>Available to buy.</b></div>' +
            '</div>'
        );
    }

    function buildMultiLlmDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow">' +
            '    <span class="pipe-step is-on">Logical</span>' +
            '    <span class="pipe-step">Creative</span>' +
            '    <span class="pipe-step">Skeptical</span>' +
            '    <span class="pipe-step">Practical</span>' +
            '    <span class="pipe-step is-on">Synthesizer</span>' +
            '  </div>' +
            '  <div class="mini-term-line">5 distinct LLM agents debate one question and converge on one final answer.</div>' +
            '</div>'
        );
    }

    function buildSocialDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow">' +
            '    <span class="pipe-step is-on">1 Brief</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">LinkedIn</span>' +
            '    <span class="pipe-step">X</span>' +
            '    <span class="pipe-step">Instagram</span>' +
            '    <span class="pipe-step">YouTube</span>' +
            '  </div>' +
            '  <div class="mini-term-line">Adapts formatting, tone &amp; schedule across platforms automatically.</div>' +
            '</div>'
        );
    }

    function buildSanaDemo() {
        return (
            '<div class="demo-pad" style="align-items:center;text-align:center;">' +
            '  <button type="button" class="sana-ring-btn" id="sanaRingBtn" title="Click to talk to SANA">' +
            '    <span class="sana-waves"><i></i><i></i><i></i><i></i><i></i></span>' +
            '  </button>' +
            '  <div class="mini-term-line" id="sanaText" style="width:100%;">Click the glowing ring or a prompt — SANA replies with text &amp; voice.</div>' +
            '  <div class="seb-quick" style="justify-content:center;" id="sanaChips">' +
            '    <button type="button" data-st="en">“Hi Sana”</button>' +
            '    <button type="button" data-st="status">“Status”</button>' +
            '    <button type="button" data-st="hi">“Namaste”</button>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildUltronDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="npm-box" style="margin:0;">' +
            '    <div style="color:#fbbf24;font-weight:600;margin-bottom:4px;">● Ctrl+Alt+Space · Wake: “Hey Ultron”</div>' +
            '    <div id="ultronOut" style="color:#cbd5e1;">Local <b>Qwen3-VL 2B</b> + <b>llama.cpp CUDA 12.4</b> — zero cloud quota.</div>' +
            '  </div>' +
            '  <div class="seb-quick" id="ultronPrompts">' +
            '    <button type="button" data-u="screen">Total on screen?</button>' +
            '    <button type="button" data-u="remind">Remind in 5m</button>' +
            '    <button type="button" data-u="seb">Turn on Sebastian</button>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildCodingHubDemo() {
        return (
            '<div class="demo-shot">' +
            '  <img class="is-full-ui" src="./images/demos/apps/coding-hub.jpg" alt="Coding Hub workspace UI" loading="lazy">' +
            '  <div class="demo-shot-cap">' +
            '    <span>Videos from <b>anywhere on the internet</b>, Tech &amp; AI Pulse, DSA Bank, System Design &amp; Offline Vault. <b>For Sale.</b></span>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildNovelReaderDemo() {
        return (
            '<div class="demo-shot">' +
            '  <img class="is-full-ui" src="./images/demos/apps/novel-reader.png" alt="Novel Reader Studio UI" loading="lazy">' +
            '  <div class="demo-shot-cap">' +
            '    <span>Drop <b>any PDF novel or document</b> — reads aloud in a warm, natural human-sounding neural voice with MP3/M4B export.</span>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildNeuroTubeDemo() {
        return (
            '<div class="demo-shot">' +
            '  <img class="is-full-ui" src="./images/demos/apps/neurotube.jpg" alt="NeuroTube universal media downloader UI" loading="lazy">' +
            '  <div class="demo-shot-cap">' +
            '    <span>Download <b>YouTube, Instagram, X/Twitter, TikTok &amp; 1,000+ sites</b> as MP4 (1080p–360p) or MP3. <b>For Sale.</b></span>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildOfflineImageDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="oi-canvas" id="oiCanvas" style="background:linear-gradient(135deg,#1e3a8a,#4c1d95);">' +
            '    <span id="oiEmoji" style="font-size:28px;">🐱</span>' +
            '    <span id="oiLabel">Preset: Cozy Cat (Local GPU)</span>' +
            '  </div>' +
            '  <div class="seb-quick" id="oiPresets">' +
            '    <button type="button" data-e="🐱" data-l="Preset: Cozy Cat" data-bg="linear-gradient(135deg,#1e3a8a,#4c1d95)">Cat</button>' +
            '    <button type="button" data-e="🐶" data-l="Preset: Golden Dog" data-bg="linear-gradient(135deg,#78350f,#b45309)">Dog</button>' +
            '    <button type="button" data-e="🏠" data-l="Preset: Modern House" data-bg="linear-gradient(135deg,#064e3b,#0f766e)">House</button>' +
            '    <button type="button" data-e="🗼" data-l="Preset: City Landmark" data-bg="linear-gradient(135deg,#7f1d1d,#9f1239)">Landmark</button>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildVideoEditorDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="ve-tracks" id="veTracks">' +
            '    <div class="ve-track"><span class="ve-seg"></span><span class="ve-seg dead"></span><span class="ve-seg"></span><span class="ve-seg dead"></span><span class="ve-seg"></span></div>' +
            '  </div>' +
            '  <button type="button" class="us-btn" id="veCutBtn" style="align-self:flex-start;">✂ Toggle Cut Dead Air</button>' +
            '  <div class="mini-term-line" id="veInfo">Raw: <b>04:18</b> (red blocks = silence &amp; retakes)</div>' +
            '</div>'
        );
    }

    function buildYtClipDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow">' +
            '    <span class="pipe-step is-on">Real Long Video</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Rank Moments</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step is-on">9:16 + Captions</span>' +
            '  </div>' +
            '  <div class="mini-term-line">No AI footage — cuts real moments out of real recordings and uploads automatically.</div>' +
            '</div>'
        );
    }

    function buildPhotoEnhancerDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pe-stage">' +
            '    <div class="pe-layer pe-blur">1x LOW RES</div>' +
            '    <div class="pe-layer pe-sharp" id="peSharp">4x HD SHARP</div>' +
            '    <div class="pe-line" id="peLine"></div>' +
            '  </div>' +
            '  <input type="range" min="10" max="90" value="50" id="peRange" style="width:100%;accent-color:#0d99ff;">' +
            '</div>'
        );
    }

    function buildDataAnalystDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow" id="daSteps">' +
            '    <span class="pipe-step is-on">CSV Upload</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Profile &amp; Clean</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Feature Eng</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Train ML</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Charts</span>' +
            '  </div>' +
            '  <div class="mini-term-line">Multi-agent PySide6 desktop pipeline — explains every step end to end.</div>' +
            '</div>'
        );
    }

    function buildLinkedInPubDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="pipe-flow" id="lpSteps">' +
            '    <span class="pipe-step is-on">Crawl</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Draft</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Media</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Review</span><span class="pipe-arrow">→</span>' +
            '    <span class="pipe-step">Publish</span>' +
            '  </div>' +
            '  <button type="button" class="us-btn" id="lpPlayBtn" style="align-self:flex-start;">▶ Animate Publishing</button>' +
            '</div>'
        );
    }

    function buildChatterboxDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="mini-bars" id="cbBars"><i style="height:38%"></i><i style="height:75%"></i><i style="height:92%"></i><i style="height:50%"></i><i style="height:84%"></i><i style="height:44%"></i></div>' +
            '  <input type="range" min="0.6" max="1.6" step="0.1" value="1" id="cbSpeed" style="width:100%;accent-color:#a259ff;">' +
            '  <div class="mini-term-line" id="cbInfo">Voice clone synth · speed <b>1.0x</b></div>' +
            '</div>'
        );
    }

    function buildSoloLevelingDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="npm-box" style="margin:0;">' +
            '    <div style="color:#c4b5fd;font-weight:700;">PLAYER: JEET · LVL 42</div>' +
            '    <div style="height:7px;border-radius:99px;background:rgba(255,255,255,0.1);margin:6px 0;overflow:hidden;"><div style="width:76%;height:100%;background:linear-gradient(90deg,#a259ff,#0d99ff);"></div></div>' +
            '    <div style="font-size:9px;color:#94a3b8;">Daily Quests: 4/5 complete · Rank S</div>' +
            '  </div>' +
            '</div>'
        );
    }

    function buildLocalCortexDemo() {
        return (
            '<div class="demo-pad">' +
            '  <div class="seb-quick" id="lcModels">' +
            '    <button type="button" data-m="llama3.2" style="border-color:#0d99ff;color:#7cc9ff;">llama3.2</button>' +
            '    <button type="button" data-m="qwen2.5-coder">qwen2.5-coder</button>' +
            '    <button type="button" data-m="mistral">mistral</button>' +
            '  </div>' +
            '  <div class="mini-term-line" id="lcOut"><b>[local:llama3.2]</b> Tauri + Rust + Ollama RAG · MIT Open Source.</div>' +
            '</div>'
        );
    }

    function renderCard(p, idx) {
        var theme = ACCENT_CYCLE[idx % ACCENT_CYCLE.length];
        var span = 'span-4';
        var dim = '380 × 280';
        var featured = false;
        var demo = '';

        switch (p.id) {
            case 'neuroviai': span = 'span-8'; theme = ''; featured = true; dim = '780 × 410'; demo = buildLiveFrame('https://neuroviai.dev/', 'neuroviai.dev', true); break;
            case 'memecredible': span = 'span-4'; theme = 'is-violet'; featured = true; dim = '420 × 380'; demo = buildMemecredibleDemo(); break;
            case 'craftingbrain': span = 'span-6'; theme = ''; featured = true; dim = '580 × 360'; demo = buildLiveFrame('https://craftingbrain.com/', 'craftingbrain.com'); break;
            case 'npm-sangramjeet': span = 'span-6'; theme = 'is-emerald'; featured = true; dim = '580 × 300'; demo = buildNpmCliDemo(); break;
            case 'virtual-therapist': span = 'span-4'; theme = 'is-emerald'; demo = buildVirtualTherapistDemo(); break;
            case 'cnn-summarization': span = 'span-4'; theme = 'is-amber'; demo = buildCnnDemo(); break;
            case 'aiexamtool': span = 'span-4'; theme = 'is-red'; demo = buildAiExamDemo(); break;
            case 'sebastian': span = 'span-6'; theme = 'is-emerald'; featured = true; dim = '580 × 360'; demo = buildSebastianDemo(); break;
            case 'genesis': span = 'span-6'; theme = ''; featured = true; dim = '580 × 360'; demo = buildGenesisDemo(); break;
            case 'job-application-agent': demo = buildJobAgentDemo(); break;
            case 'video-pipeline': demo = buildVideoPipelineDemo(); break;
            case 'cold-mails-engine': demo = buildColdMailsDemo(); break;
            case 'linkedin-outreach-agent': demo = buildLinkedInOutreachDemo(); break;
            case 'streak-guardian': demo = buildStreakDemo(); break;
            case 'multi-llm-arena': demo = buildMultiLlmDemo(); break;
            case 'social-automation': demo = buildSocialDemo(); break;
            case 'sana': demo = buildSanaDemo(); break;
            case 'ai-video-editor': demo = buildVideoEditorDemo(); break;
            case 'offline-image': demo = buildOfflineImageDemo(); break;
            case 'yt-clip-master': demo = buildYtClipDemo(); break;
            case 'photo-enhancer': demo = buildPhotoEnhancerDemo(); break;
            case 'chatterbox': demo = buildChatterboxDemo(); break;
            case 'ai-data-analyst': demo = buildDataAnalystDemo(); break;
            case 'linkedin-publisher': demo = buildLinkedInPubDemo(); break;
            case 'solo-leveling': demo = buildSoloLevelingDemo(); break;
            case 'local-cortex': demo = buildLocalCortexDemo(); break;
            case 'ultron': span = 'span-4'; theme = ''; demo = buildUltronDemo(); break;
            case 'coding-hub': span = 'span-6'; theme = ''; featured = true; dim = '580 × 360'; demo = buildCodingHubDemo(); break;
            case 'novel-reader': span = 'span-6'; theme = ''; featured = true; dim = '580 × 360'; demo = buildNovelReaderDemo(); break;
            case 'neurotube': span = 'span-6'; theme = ''; featured = true; dim = '580 × 360'; demo = buildNeuroTubeDemo(); break;
            default: demo = '<div class="demo-pad"><div class="mini-term-line">' + esc(p.what) + '</div></div>';
        }

        var actionUrl = p.url || p.repo;
        var isLiveSite = p.status === 'LIVE' && !!p.url;
        var actionLabel = p.status === 'MARKETPLACE'
            ? 'Marketplace ↗'
            : (isLiveSite ? 'Open Live ↗' : (p.repo ? (techIconSvg('github') + ' GitHub ↗') : ''));
        var primaryTech = (p.tech && p.tech[0]) || p.world;

        return (
            '<article class="us-card ' + span + (featured ? ' is-featured' : '') + '" data-world="' + esc(p.world) + '" data-pid="' + esc(p.id) + '" data-live-url="' + esc(isLiveSite ? p.url : '') + '" data-live-title="' + esc(p.name) + '">' +
            renderHandles(p.name, dim) +
            '  <div class="us-card-head">' +
            '    <div>' +
            '      <h3 class="us-card-title">' + esc(p.name) + '</h3>' +
            '      <p class="us-card-sub">' + esc(p.blurb) + '</p>' +
            '    </div>' +
            '    <span class="us-badge ' + badgeClass(p.status) + '">' + (p.status === 'GITHUB' ? techIconSvg('github') + ' ' : '') + esc(badgeLabel(p.status)) + '</span>' +
            '  </div>' +
            '  <div class="us-demo">' + demo + '</div>' +
            '  <div class="us-card-foot">' +
            '    <div class="us-metrics-mini">' +
            (p.status === 'FOR SALE' ? '<span class="us-pill" style="color:#fde047;border-color:rgba(250,204,21,0.35);">Available to buy</span>' : '') +
            '<span class="us-pill">' + techIconSvg(primaryTech) + '<span>' + esc(primaryTech) + '</span></span>' +
            '    </div>' +
            '    <div class="us-card-actions">' +
            (actionUrl ? '<a href="' + esc(actionUrl) + '" target="_blank" rel="noopener noreferrer" class="us-btn" style="display:inline-flex;align-items:center;gap:5px;">' + actionLabel + '</a>' : '') +
            (isLiveSite ? '' : '<button type="button" class="us-btn primary" data-open-dossier="' + esc(p.id) + '">Details ↗</button>') +
            '    </div>' +
            '  </div>' +
            '</article>'
        );
    }

    function animateStepLoop(containerSelector, statusEl, messages) {
        var box = document.querySelector(containerSelector);
        if (!box) return;
        var steps = Array.from(box.querySelectorAll('.pipe-step'));
        steps.forEach(function (s, i) {
            setTimeout(function () {
                steps.forEach(function (x, j) { x.classList.toggle('is-on', j <= i); });
                if (statusEl && messages[i]) statusEl.textContent = messages[i];
            }, i * 520);
        });
    }

    function bindDemos(root) {
        // Mr. Memecredible real stage1..9
        var memeErrors = new Set();
        var memeFace = root.querySelector('#memeFace');
        var memeLbl = root.querySelector('#memeStageLbl');
        var memeCnt = root.querySelector('#memeErrCnt');
        var moods = ['Zen', 'Mild', 'Hmm', 'Worried', 'Stressed', 'Panic', 'Chaos', 'Meltdown', 'RIP Prod'];
        function updateMeme() {
            var stage = Math.max(1, Math.min(9, Math.round(1 + (memeErrors.size / 6) * 8)));
            if (memeFace) memeFace.src = './images/demos/memecredible/stage' + stage + '.png';
            if (memeLbl) memeLbl.textContent = 'Stage ' + stage + ' / 9';
            if (memeCnt) memeCnt.textContent = memeErrors.size + ' error' + (memeErrors.size === 1 ? '' : 's') + ' · ' + moods[stage - 1];
        }
        root.querySelectorAll('.meme-line').forEach(function (ln) {
            ln.addEventListener('click', function () {
                var i = ln.dataset.i;
                if (memeErrors.has(i)) { memeErrors.delete(i); ln.classList.remove('is-err'); }
                else { memeErrors.add(i); ln.classList.add('is-err'); }
                updateMeme();
            });
        });
        var addB = root.querySelector('#memeAddBtn'), fixB = root.querySelector('#memeFixBtn');
        if (addB) addB.addEventListener('click', function () {
            for (var i = 0; i < 6; i++) {
                if (!memeErrors.has(String(i))) {
                    memeErrors.add(String(i));
                    var l = root.querySelector('.meme-line[data-i="' + i + '"]');
                    if (l) l.classList.add('is-err');
                    break;
                }
            }
            updateMeme();
        });
        if (fixB) fixB.addEventListener('click', function () {
            memeErrors.clear();
            root.querySelectorAll('.meme-line.is-err').forEach(function (l) { l.classList.remove('is-err'); });
            updateMeme();
        });

        // Copy NPM CLI command
        var copyNpm = root.querySelector('#copyNpmBtn');
        if (copyNpm) copyNpm.addEventListener('click', function () {
            if (navigator.clipboard) navigator.clipboard.writeText('npx sangramjeet');
            copyNpm.textContent = 'Copied!';
            setTimeout(function () { copyNpm.textContent = 'Copy'; }, 1400);
        });

        // Virtual Therapist calm text + gentle speech replies
        var vtReply = root.querySelector('#vtReply');
        var vtWave = root.querySelector('#vtWave');
        var vtMsgs = {
            low: 'I hear you. Take one slow breath — in for 4 seconds, hold for 4, out for 6. You do not have to fix everything right now.',
            stress: 'Let us shrink the noise. Pick just one tiny step for the next 10 minutes, and pause the rest.',
            focus: 'Try resetting your space: close extra tabs, drink a sip of water, and start one 5-minute task.'
        };
        root.querySelectorAll('#vtPrompts button').forEach(function (b) {
            b.addEventListener('click', function () {
                var txt = vtMsgs[b.dataset.vt] || vtMsgs.low;
                if (vtReply) vtReply.textContent = txt;
                speakText(txt, 'en-US',
                    function () { if (vtWave) vtWave.classList.add('speaking'); },
                    function () { if (vtWave) vtWave.classList.remove('speaking'); }
                );
            });
        });

        // Ultron interactive prompts
        var uOut = root.querySelector('#ultronOut');
        var uMsgs = {
            screen: 'Qwen3-VL 2B scanned active window → “Invoice total on screen: ₹12,480.00.”',
            remind: 'Reminder saved locally in reminders.json → “Drink water in 5 minutes.”',
            seb: 'Launching Sebastian background service via local sebastian-path.txt...'
        };
        root.querySelectorAll('#ultronPrompts button').forEach(function (b) {
            b.addEventListener('click', function () { if (uOut) uOut.textContent = uMsgs[b.dataset.u] || ''; });
        });

        // Coding Hub tabs
        var chInfo = root.querySelector('#chInfo');
        root.querySelectorAll('#chTabs button').forEach(function (b) {
            b.addEventListener('click', function () {
                root.querySelectorAll('#chTabs button').forEach(function (x) { x.style.borderColor = ''; x.style.color = ''; });
                b.style.borderColor = '#0d99ff'; b.style.color = '#7cc9ff';
                if (chInfo) chInfo.textContent = b.dataset.ch;
            });
        });

        // Job Application Agent simulation -> Chrome -> wellfound.com -> Apply
        var jaBtn = root.querySelector('#jaRunBtn');
        var jaLbl = root.querySelector('#jaStepLbl');
        var jaLog = root.querySelector('#jaLog');
        if (jaBtn && jaLog && jaLbl) {
            jaBtn.addEventListener('click', function () {
                var steps = [
                    ['Opening Chrome', 'Launching Playwright browser context...'],
                    ['wellfound.com', 'Searching AI Engineer roles on wellfound.com...'],
                    ['Scoring Match', 'Evaluating JD match: 92% fit (Python + FastAPI + RAG)...'],
                    ['Applied ✓', 'Resume attached & application submitted (logged in SQLite).']
                ];
                steps.forEach(function (s, idx) {
                    setTimeout(function () { jaLbl.textContent = s[0]; jaLog.textContent = s[1]; }, idx * 650);
                });
            });
        }

        // Video Pipeline animation
        var vpBtn = root.querySelector('#vpPlayBtn');
        if (vpBtn) vpBtn.addEventListener('click', function () {
            animateStepLoop('#vpSteps', root.querySelector('#vpStatus'), [
                'Loading curated photos & source frames...',
                'AI sequencing shots, timing & voice track...',
                'Rendering final MP4 via FFmpeg...',
                'Uploaded directly to YouTube ✓'
            ]);
        });

        // LinkedIn Outreach animation
        var liBtn = root.querySelector('#liPlayBtn');
        if (liBtn) liBtn.addEventListener('click', function () {
            animateStepLoop('#liSteps', root.querySelector('#liStatus'), [
                'Opening LinkedIn session...',
                'Finding founders & hiring leads...',
                'Sending personalized intro DM...',
                'Checking inbox for replies & logging CRM ✓'
            ]);
        });

        // LinkedIn Publisher animation
        var lpBtn = root.querySelector('#lpPlayBtn');
        if (lpBtn) lpBtn.addEventListener('click', function () {
            animateStepLoop('#lpSteps', null, []);
        });

        // SANA text + reliable voice reply
        var sanaText = root.querySelector('#sanaText');
        var sanaRing = root.querySelector('#sanaRingBtn');
        var sanaReplies = {
            en: { text: 'Hello Sangramjeet! SANA is online on Gemini 2.5 Flash Live and ready to help.', lang: 'en-US' },
            status: { text: 'All systems look healthy. Six FastAPI services running smoothly.', lang: 'en-US' },
            hi: { text: 'Namaste! Main SANA hoon, aapki Hindi aur English AI assistant.', lang: 'en-IN' }
        };
        function triggerSana(key) {
            var rep = sanaReplies[key] || sanaReplies.en;
            if (sanaText) sanaText.textContent = '“' + rep.text + '”';
            speakText(rep.text, rep.lang,
                function () { if (sanaRing) sanaRing.classList.add('speaking'); },
                function () { if (sanaRing) sanaRing.classList.remove('speaking'); }
            );
        }
        if (sanaRing) sanaRing.addEventListener('click', function () { triggerSana('en'); });
        root.querySelectorAll('#sanaChips button').forEach(function (b) {
            b.addEventListener('click', function () { triggerSana(b.dataset.st); });
        });

        // Offline Image Workstation presets
        var oiEmoji = root.querySelector('#oiEmoji'), oiLabel = root.querySelector('#oiLabel'), oiCanvas = root.querySelector('#oiCanvas');
        root.querySelectorAll('#oiPresets button').forEach(function (b) {
            b.addEventListener('click', function () {
                if (oiEmoji) oiEmoji.textContent = b.dataset.e;
                if (oiLabel) oiLabel.textContent = b.dataset.l + ' (Local GPU)';
                if (oiCanvas) oiCanvas.style.background = b.dataset.bg;
            });
        });

        // Video Editor auto-cut
        var veTracks = root.querySelector('#veTracks'), veBtn = root.querySelector('#veCutBtn'), veInfo = root.querySelector('#veInfo');
        if (veBtn && veTracks) veBtn.addEventListener('click', function () {
            var cut = veTracks.classList.toggle('cut');
            if (veInfo) veInfo.innerHTML = cut ? 'Trimmed: <b>02:51</b> (removed silence &amp; retakes)' : 'Raw: <b>04:18</b> (red blocks = silence &amp; retakes)';
        });

        // Photo Enhancer slider
        var peRange = root.querySelector('#peRange'), peSharp = root.querySelector('#peSharp'), peLine = root.querySelector('#peLine');
        if (peRange && peSharp && peLine) peRange.addEventListener('input', function () {
            peSharp.style.clipPath = 'inset(0 ' + (100 - peRange.value) + '% 0 0)';
            peLine.style.left = peRange.value + '%';
        });

        // Chatterbox slider
        var cbSpeed = root.querySelector('#cbSpeed'), cbInfo = root.querySelector('#cbInfo');
        if (cbSpeed && cbInfo) cbSpeed.addEventListener('input', function () {
            cbInfo.innerHTML = 'Voice clone synth · speed <b>' + Number(cbSpeed.value).toFixed(1) + 'x</b>';
        });

        // Local Cortex model switch
        var lcOut = root.querySelector('#lcOut');
        root.querySelectorAll('#lcModels button').forEach(function (b) {
            b.addEventListener('click', function () {
                root.querySelectorAll('#lcModels button').forEach(function (x) { x.style.borderColor = ''; x.style.color = ''; });
                b.style.borderColor = '#0d99ff'; b.style.color = '#7cc9ff';
                if (lcOut) lcOut.innerHTML = '<b>[local:' + esc(b.dataset.m) + ']</b> Active offline runtime · MIT Open Source.';
            });
        });

        // Dossier buttons + click ANYWHERE on a card!
        var liveModal = document.getElementById('usLiveModal');
        function openLiveModal(title, url) {
            if (!liveModal) return;
            liveModal.querySelector('#usLiveTitle').textContent = title + ' — ' + url.replace(/^https?:\/\//, '');
            var goBtn = liveModal.querySelector('#usLiveGo');
            goBtn.href = url;
            var body = liveModal.querySelector('#usLiveBody');
            if (url.indexOf('neuroviai.dev') !== -1) {
                body.innerHTML = '<img src="https://api.microlink.io/?url=' + encodeURIComponent(url) + '&screenshot=true&meta=false&embed=screenshot.url" alt="' + esc(title) + '">';
            } else {
                body.innerHTML = '<iframe src="' + esc(url) + '" title="' + esc(title) + '" sandbox="allow-scripts allow-same-origin"></iframe>';
            }
            liveModal.hidden = false;
        }

        root.querySelectorAll('[data-open-dossier]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                location.hash = '#/project/' + btn.dataset.openDossier;
            });
        });

        root.querySelectorAll('.us-card').forEach(function (card) {
            card.addEventListener('click', function (e) {
                // Ignore clicks on inner interactive controls so demos stay playable
                if (e.target.closest('button, a, input, select, textarea, .meme-line, .gen-row')) return;
                var liveUrl = card.dataset.liveUrl;
                if (liveUrl) {
                    openLiveModal(card.dataset.liveTitle || 'Live Site', liveUrl);
                } else {
                    location.hash = '#/project/' + card.dataset.pid;
                }
            });
        });
    }

    function applyFilter(root) {
        var q = searchTerm.trim().toLowerCase();
        root.querySelectorAll('.us-card').forEach(function (card) {
            var worldOk = activeFilter === 'all' || card.dataset.world === activeFilter;
            var textOk = !q || card.textContent.toLowerCase().indexOf(q) !== -1;
            card.style.display = (worldOk && textOk) ? 'flex' : 'none';
        });
    }

    function mountShowcase() {
        if (mounted) return;
        var universe = document.getElementById('universe');
        if (!universe) return;
        mounted = true;
        document.body.classList.add('us-active');

        var projects = getAllProjects();
        var live = projects.filter(function (p) { return p.world === 'live'; });
        var agents = projects.filter(function (p) { return p.world === 'agents'; });
        var gens = projects.filter(function (p) { return p.world === 'generators'; });
        var exps = projects.filter(function (p) { return p.world === 'experiments'; });

        var container = document.createElement('div');
        container.id = 'u-showcase';
        container.hidden = true;
        container.innerHTML =
            '<div class="us-topbar">' +
            '  <div class="us-topbar-left">' +
            '    <a href="#/" class="us-exit-btn" id="usExitBtn">← Back to Projects</a>' +
            '    <span class="us-breadcrumb"><strong>Projects Universe</strong> · ' + projects.length + ' Curated Systems</span>' +
            '  </div>' +
            '  <div class="us-filters">' +
            '    <button type="button" class="us-filter active" data-f="all">All (' + projects.length + ')</button>' +
            '    <button type="button" class="us-filter" data-f="live">Live (' + live.length + ')</button>' +
            '    <button type="button" class="us-filter" data-f="agents">Agents · For Sale (' + agents.length + ')</button>' +
            '    <button type="button" class="us-filter" data-f="generators">Pipelines (' + gens.length + ')</button>' +
            '    <button type="button" class="us-filter" data-f="experiments">Apps (' + exps.length + ')</button>' +
            '  </div>' +
            '  <div class="us-search-wrap"><span class="us-search-icon">⌕</span><input type="search" class="us-search" id="usSearch" placeholder="Search projects..."></div>' +
            '</div>' +
            '<div class="us-inner">' +
            '  <header class="us-header">' +
            '    <div>' +
            '      <div class="us-eyebrow"><span class="us-eyebrow-dot"></span>CURATED SYSTEMS · REAL DEMOS</div>' +
            '      <h1 class="us-title">Projects <span>Universe</span></h1>' +
            '      <p class="us-subtitle">Live sites, Marketplace software, real screenshots of Sebastian &amp; Genesis, and interactive demos. All autonomous agents are available to license / buy.</p>' +
            '    </div>' +
            '    <div class="us-status-cluster"><span class="us-status-dots"><i></i><i></i><i></i></span><span>' + projects.length + ' VERIFIED BUILDS</span></div>' +
            '  </header>' +
            '  <div class="us-grid">' +
            '    <div class="us-divider">01 · LIVE, MARKETPLACE &amp; PUBLISHED</div>' +
            live.map(renderCard).join('') +
            '    <div class="us-divider">02 · AI AGENTS (ALL AVAILABLE TO BUY)</div>' +
            agents.map(renderCard).join('') +
            '    <div class="us-divider">03 · MEDIA &amp; AI PIPELINES</div>' +
            gens.map(renderCard).join('') +
            '    <div class="us-divider">04 · EXPERIMENTS &amp; APPS</div>' +
            exps.map(renderCard).join('') +
            '  </div>' +
            '</div>' +
            '<div class="us-float-cursor" style="top:138px;right:6%;--c:#0d99ff;"><svg viewBox="0 0 20 20"><path d="M3 2.5L16.2 9.4L9.8 11.1L7.6 17.5L3 2.5Z" fill="#0d99ff" stroke="#fff" stroke-width="1.3"/></svg><span>Jeet</span></div>' +
            '<div class="us-float-cursor" style="top:460px;left:2.2%;--c:#7cc9ff;animation-delay:1.4s;"><svg viewBox="0 0 20 20"><path d="M3 2.5L16.2 9.4L9.8 11.1L7.6 17.5L3 2.5Z" fill="#0d99ff" stroke="#fff" stroke-width="1.3"/></svg><span>Design</span></div>' +
            '<div class="us-float-cursor" style="top:920px;right:3.5%;--c:#38bdf8;animation-delay:2.8s;"><svg viewBox="0 0 20 20"><path d="M3 2.5L16.2 9.4L9.8 11.1L7.6 17.5L3 2.5Z" fill="#38bdf8" stroke="#fff" stroke-width="1.3"/></svg><span>Motion</span></div>' +
            '<div class="us-float-cursor" style="top:1480px;left:4%;--c:#0284c7;animation-delay:3.7s;"><svg viewBox="0 0 20 20"><path d="M3 2.5L16.2 9.4L9.8 11.1L7.6 17.5L3 2.5Z" fill="#0284c7" stroke="#fff" stroke-width="1.3"/></svg><span>System</span></div>' +
            '<div class="us-float-cursor" style="top:2050px;right:5%;--c:#0d99ff;animation-delay:4.6s;"><svg viewBox="0 0 20 20"><path d="M3 2.5L16.2 9.4L9.8 11.1L7.6 17.5L3 2.5Z" fill="#0d99ff" stroke="#fff" stroke-width="1.3"/></svg><span>Ship</span></div>' +
            '<div class="us-live-modal" id="usLiveModal" hidden>' +
            '  <div class="us-live-modal-box">' +
            '    <div class="us-live-modal-bar"><span id="usLiveTitle">Live Preview</span><button type="button" class="us-btn" id="usLiveClose">Close ×</button></div>' +
            '    <div class="us-live-modal-body" id="usLiveBody"></div>' +
            '    <div class="us-live-modal-foot"><span style="font-size:11px;color:#94a3b8;">Preview — click to open the real live site in a new tab.</span><a href="#" target="_blank" rel="noopener noreferrer" class="us-btn primary" id="usLiveGo">Go to Live Site ↗</a></div>' +
            '  </div>' +
            '</div>';

        universe.appendChild(container);
        var lm = container.querySelector('#usLiveModal');
        if (lm) {
            container.querySelector('#usLiveClose').addEventListener('click', function () { lm.hidden = true; });
            lm.addEventListener('click', function (e) { if (e.target === lm) lm.hidden = true; });
        }
        bindDemos(container);

        container.querySelectorAll('.us-filter').forEach(function (btn) {
            btn.addEventListener('click', function () {
                container.querySelectorAll('.us-filter').forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                activeFilter = btn.dataset.f;
                applyFilter(container);
            });
        });
        var search = container.querySelector('#usSearch');
        if (search) search.addEventListener('input', function () { searchTerm = search.value; applyFilter(container); });

        function syncVisibility() {
            var h = String(location.hash || '');
            var showGrid = h.indexOf('#/universe') === 0 || h.indexOf('#/project/') === 0;
            container.hidden = !showGrid;
            document.body.classList.toggle('us-in-grid', showGrid);
        }
        window.addEventListener('hashchange', syncVisibility);
        syncVisibility();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountShowcase);
    else mountShowcase();
})();
