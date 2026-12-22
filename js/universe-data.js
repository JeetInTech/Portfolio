/* ============================================================================
 * universe-data.js — Curated Projects Inventory (Exact User-Approved List)
 * 26 projects across 4 worlds. Zero removed projects. Accurate status badges:
 *   LIVE / MARKETPLACE / GITHUB / OPEN SOURCE / NPM CLI / PRIVATE / FOR SALE
 * ========================================================================== */

window.UNIVERSE_DATA = {
    worlds: [
        {
            id: 'live',
            index: '01',
            title: 'LIVE & PUBLISHED',
            sub: 'Deployed web platforms, Marketplace extension, CLI package & early milestones.',
            accent: '#0d99ff',
            accent2: '#60a5fa',
            blurb: 'Production websites, published developer tools, and selected GitHub builds.'
        },
        {
            id: 'agents',
            index: '02',
            title: 'AI AGENTS (FOR SALE)',
            sub: 'Autonomous multi-agent fleets, voice assistants, and outreach agents — available to license/buy.',
            accent: '#1bc47d',
            accent2: '#34d399',
            blurb: 'Custom-built desktop and cloud agents engineered for real workflows.'
        },
        {
            id: 'generators',
            index: '03',
            title: 'MEDIA & AI PIPELINES',
            sub: 'Local video editors, image workstations, clip extractors, AutoML & publishing pipelines.',
            accent: '#ff2e4c',
            accent2: '#fb7185',
            blurb: 'Automated pipelines transforming raw media, audio, and data.'
        },
        {
            id: 'experiments',
            index: '04',
            title: 'EXPERIMENTS & APPS',
            sub: 'Offline AI desktop workspace and gamified mobile systems.',
            accent: '#a259ff',
            accent2: '#c084fc',
            blurb: 'Open-source local tooling and focused experimental apps.'
        }
    ],

    projects: [
        /* ======================== 01. LIVE & PUBLISHED ======================== */
        {
            id: 'neuroviai',
            world: 'live',
            name: 'NEUROVIAI',
            blurb: 'Live AI content automation SaaS platform — paying users, 99.7% uptime.',
            what: 'Full production SaaS platform combining a Next.js 14 frontend with 6 decoupled FastAPI microservices, a 4-tier LLM fallback cascade, Celery/Redis workers, and Razorpay billing.',
            tech: ['Next.js 14', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Razorpay'],
            status: 'LIVE',
            url: 'https://neuroviai.dev/',
            repo: null
        },
        {
            id: 'memecredible',
            world: 'live',
            name: 'MR. MEMECREDIBLE',
            blurb: 'Published VS Code extension on Microsoft Marketplace (1,000+ installs).',
            what: 'Software extension installed directly in VS Code. Monitors real-time diagnostic health inside a 16ms frame budget and maps errors to a 9-stage uncanny meme meter.',
            tech: ['TypeScript', 'VS Code API', 'Webview IPC', 'Node.js'],
            status: 'MARKETPLACE',
            url: 'https://marketplace.visualstudio.com/items?itemName=SangramjeetGhosh.mr-memecredible',
            repo: null
        },
        {
            id: 'craftingbrain',
            world: 'live',
            name: 'CRAFTINGBRAIN',
            blurb: 'Live digital agency web platform with interactive UI showcases.',
            what: 'Production agency website built with React, styled-components, and responsive service showcases.',
            tech: ['React 18', 'JavaScript', 'Styled Components', 'Responsive UI'],
            status: 'LIVE',
            url: 'https://craftingbrain.com/',
            repo: null
        },
        {
            id: 'npm-sangramjeet',
            world: 'live',
            name: 'SANGRAMJEET CLI (NPM)',
            blurb: 'Interactive NPM package that prints my full developer profile in your terminal.',
            what: 'Run `npx sangramjeet` (or `npx jeet`) in any command prompt to view my bio, core AI skills, tech stack, and links styled with chalk, boxen, and gradient-string.',
            tech: ['Node.js', 'NPM CLI', 'chalk', 'boxen', 'ora'],
            status: 'NPM CLI',
            url: null,
            repo: null
        },
        {
            id: 'aiexamtool',
            world: 'live',
            name: 'AIEXAMTOOL',
            blurb: 'Private syllabus-grounded AI exam evaluation & RAG study system.',
            what: 'Indexes uploaded syllabus PDFs in FAISS to deliver grounded Q&A and automated evaluation without hallucinations.',
            tech: ['Python', 'FastAPI', 'FAISS', 'RAG', 'LLMs'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'virtual-therapist',
            world: 'live',
            name: 'VIRTUAL THERAPIST',
            blurb: 'LangGraph agentic mental-health support demo. Source on GitHub (no OSS license).',
            what: 'Combines LangGraph ReAct orchestration, ChromaDB memory, and safety guardrails to offer calm, supportive text reflections.',
            tech: ['FastAPI', 'LangGraph', 'LangChain', 'ChromaDB', 'Groq'],
            status: 'GITHUB',
            url: null,
            repo: 'https://github.com/JeetInTech/Virtual-Therapist---LangGraph-Agentic-AI-System'
        },
        {
            id: 'cnn-summarization',
            world: 'live',
            name: 'CNN TEXT SUMMARIZATION',
            blurb: 'Early learning milestone — built while learning NLP & deep learning.',
            what: 'An early project from my learning days exploring transformer summarization over the CNN/DailyMail news dataset, hosted on Hugging Face. Kept as a milestone of where I started.',
            tech: ['Python', 'NLP', 'Transformers', 'Hugging Face'],
            status: 'GITHUB',
            url: 'https://huggingface.co/JeetinTechh/CNN-News-data',
            repo: 'https://huggingface.co/JeetinTechh/CNN-News-data'
        },

        /* ======================== 02. AI AGENTS (FOR SALE) ======================== */
        {
            id: 'sebastian',
            world: 'agents',
            name: 'SEBASTIAN',
            blurb: '54K-line Windows AI desktop butler — 199 modules, 114 tools, offline Ollama fallback.',
            what: 'Local-first voice-controlled AI desktop assistant with a PySide6 HUD, FastAPI backend, PostgreSQL + pgvector memory, Silero VAD + Whisper + Kokoro TTS voice pipeline, and dynamic MCP tools.',
            tech: ['Python', 'PySide6', 'FastAPI', 'pgvector', 'Whisper', 'Kokoro TTS', 'MCP'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'genesis',
            world: 'agents',
            name: 'GENESIS',
            blurb: 'Full-screen operations hub monitoring & controlling all 9 autonomous agents.',
            what: 'PySide6/Qt6 central brain with read-only log tailing, SQLite probes, natural-language command router, incident triage, FACE voice mode, TRACE, and TOPOLOGY views.',
            tech: ['Python', 'PySide6', 'Qt 6 / QML', 'SQLite', 'psutil'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'job-application-agent',
            world: 'agents',
            name: 'JOB APPLICATION AGENT',
            blurb: 'Opens Chrome, searches wellfound.com, scores matches & applies to jobs automatically.',
            what: 'Autonomous browser agent using Groq + Playwright to discover startup roles on Wellfound, evaluate fit, tailor resume context, and fill application flows.',
            tech: ['Python', 'Playwright', 'Groq LLM', 'SQLite'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'video-pipeline',
            world: 'agents',
            name: 'VIDEO PIPELINE (YT-AUTO)',
            blurb: 'Long-form automated pipeline assembling real visuals/photos into ready-to-upload YouTube videos.',
            what: 'Orchestrates script/frame assembly, photo sequencing, caption rendering, and automated YouTube publishing over multi-stage runs.',
            tech: ['Python', 'FFmpeg', 'YouTube API', 'Automation'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'cold-mails-engine',
            world: 'agents',
            name: 'COLD MAILS ENGINE',
            blurb: 'Researches targets and writes personalized private email drafts ready for human approval.',
            what: 'Automates source collection, AI personalization, and saving structured private drafts directly in email without reckless blind auto-sending.',
            tech: ['Python', 'LLM', 'Gmail API', 'Automation'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'linkedin-outreach-agent',
            world: 'agents',
            name: 'LINKEDIN OUTREACH AGENT',
            blurb: 'Opens LinkedIn, finds target people, drafts/sends DMs & tracks reply status.',
            what: 'Playwright-backed LinkedIn networking agent that searches relevant profiles, dispatches outreach messages, and logs reply monitoring.',
            tech: ['Python', 'Playwright', 'SQLite', 'CRM Tracking'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'streak-guardian',
            world: 'agents',
            name: 'STREAK GUARDIAN AGENT',
            blurb: 'Monitors daily GitHub activity, verifies commits & protects coding streaks automatically.',
            what: 'Checks GitHub contribution status daily using Ollama + automated checks, commits verified updates when needed, and logs streak confirmations. Available to buy.',
            tech: ['Python', 'Ollama', 'Git Automation', 'GitHub API'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'multi-llm-arena',
            world: 'agents',
            name: 'MULTI-LLM DISCUSSION ARENA',
            blurb: '5 independent AI personas debating one topic to produce sharper synthesized answers.',
            what: 'Runs Logical, Creative, Skeptical, Practical, and Synthesizer agents in structured turns before summarizing the best decision.',
            tech: ['Python', 'Multi-Agent', 'Gemini', 'Groq'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'social-automation',
            world: 'agents',
            name: 'MULTI-PLATFORM SOCIAL AUTOMATION',
            blurb: 'Turns one source brief into formatted posts across LinkedIn, X, Instagram & YouTube.',
            what: 'Automated content fan-out engine adapting tone, sizing, and scheduling across multiple social channels.',
            tech: ['Python', 'Playwright', 'Scheduler', 'LLMs'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'sana',
            world: 'agents',
            name: 'SANA VOICE AI',
            blurb: 'Multilingual voice-first butler (English + Hindi) with holographic visualizer.',
            what: 'Built on React 19, TypeScript, and Gemini 2.5 Flash Live for bidirectional voice conversations.',
            tech: ['React 19', 'TypeScript', 'Vite', 'Gemini 2.5 Live'],
            status: 'GITHUB',
            url: null,
            repo: 'https://github.com/JeetInTech/SANA-MULTILINGUAL-AI-ASSISTANT'
        },

        /* ======================== 03. GENERATORS & PIPELINES ======================== */
        {
            id: 'ai-video-editor',
            world: 'generators',
            name: 'AI LOCAL VIDEO EDITOR',
            blurb: '100% local studio that cuts dead air, filler words & retakes using GPU transcription.',
            what: 'Analyses shots for faces, layout, and on-screen text before applying inspectable, vetoable edits completely locally.',
            tech: ['Python', 'Whisper GPU', 'OpenCV', 'FFmpeg'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'offline-image',
            world: 'generators',
            name: 'OFFLINE IMAGE WORKSTATION',
            blurb: 'Low-GPU local desktop AI image generator with ComfyUI headless workflow presets.',
            what: 'Generates images completely offline using tuned headless Z-Image Turbo workflows on modest Windows GPUs.',
            tech: ['Python', 'ComfyUI', 'Desktop UI', 'Local Diffusion'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'yt-clip-master',
            world: 'generators',
            name: 'YT-CLIP-MASTER',
            blurb: 'Long real video → standalone 9:16 clips with karaoke captions uploaded to YouTube.',
            what: 'Non-AI footage extractor: ranks real moments, crops 9:16, burns karaoke captions, and uploads automatically.',
            tech: ['Python', 'FFmpeg', 'Candidate Ranker', 'YouTube API'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'photo-enhancer',
            world: 'generators',
            name: 'PHOTO ENHANCER & BG REMOVER',
            blurb: 'Earlier utility combining Real-ESRGAN 4x upscaling & Flask/Docker cutout API.',
            what: 'Simple utility app for upscaling low-res images and removing backgrounds; kept as a compact utility showcase.',
            tech: ['Python', 'Flask', 'Real-ESRGAN', 'Docker'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'chatterbox',
            world: 'generators',
            name: 'CHATTERBOX AUDIO STUDIO',
            blurb: 'Experimental local voice-cloning & audio synthesis playground.',
            what: 'Tests custom reference voice synthesis and playback speed controls locally.',
            tech: ['Python', 'Audio Synthesis', 'TTS'],
            status: 'EXPERIMENTAL',
            url: null,
            repo: null
        },
        {
            id: 'ai-data-analyst',
            world: 'generators',
            name: 'AI DATA ANALYST & AUTOML',
            blurb: 'Multi-agent desktop pipeline: CSV → profile → clean → features → ML → charts.',
            what: 'Built in PySide6 (Qt6) — specialist LLM agents backed by Groq, Gemini, or local Ollama automate end-to-end exploratory analysis and modeling.',
            tech: ['Python', 'PySide6', 'Pandas', 'scikit-learn', 'Ollama'],
            status: 'GITHUB',
            url: null,
            repo: 'https://github.com/JeetInTech/Ai-data-analyst'
        },
        {
            id: 'linkedin-publisher',
            world: 'generators',
            name: 'LINKEDIN PUBLISHER',
            blurb: 'Automated content publishing pipeline from trend crawl to scheduled LinkedIn post.',
            what: 'Crawls relevant topics, generates draft posts + media assets, queues human review, and publishes reliably.',
            tech: ['Python', 'SQLite', 'Playwright', 'LLMs'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },

        /* ======================== 04. EXPERIMENTS & APPS ======================== */
        {
            id: 'solo-leveling',
            world: 'experiments',
            name: 'SOLO LEVELING MOBILE APP',
            blurb: 'Private gamified RPG self-improvement & daily quest tracking mobile app.',
            what: 'Turns real-life habits, coding goals, and workouts into XP, levels, ranks, and daily dungeon quests.',
            tech: ['Mobile', 'Backend API', 'Gamification', 'State Engine'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'local-cortex',
            world: 'experiments',
            name: 'LOCAL CORTEX',
            blurb: 'Open-source Windows desktop AI workspace (Tauri + React + Rust + Ollama RAG).',
            what: 'MIT-licensed offline coding & chat workspace combining code editor, file explorer, Git, terminal, and Ollama embeddings.',
            tech: ['Tauri', 'Rust', 'React', 'TypeScript', 'Ollama'],
            status: 'OPEN SOURCE',
            url: null,
            repo: 'https://github.com/JeetInTech/Local-Cortex-your-local-chatgpt-with-built-in-editor'
        },
        {
            id: 'ultron',
            world: 'agents',
            name: 'ULTRON (IN PROGRESS)',
            blurb: 'Local-first Windows voice & screen agent powered by Qwen3-VL 2B on CUDA — wake word "Hey Ultron".',
            what: 'Press Ctrl+Alt+Space or say "Hey Ultron" while hidden. Reads what is on your screen using local Qwen3-VL 2B Instruct Q4_K_M + llama.cpp CUDA 12.4, manages reminders, launches Sebastian, and reviews every action before running.',
            tech: ['Qwen3-VL 2B', 'llama.cpp CUDA', 'Local Voice', 'Desktop Control'],
            status: 'BUILDING',
            url: null,
            repo: null
        },
        {
            id: 'coding-hub',
            world: 'experiments',
            name: 'CODING HUB',
            blurb: 'All-in-one workspace for coders — tutorials from anywhere on the internet, AI pulse, DSA & system design.',
            what: 'Everything a developer needs in one local desktop workspace: videos from YouTube, Bilibili, tech podcasts & direct URLs across 12 categories, plus Tech & AI Pulse, Question Bank & Data, Projects & Startups, Code Arena & SQL Lab, System Design (LLD/HLD), AI Mock & Resume Lab, and Offline Vault. Available to buy.',
            tech: ['Node.js', 'React', 'TypeScript', 'Multi-Source Video'],
            status: 'FOR SALE',
            url: null,
            repo: null
        },
        {
            id: 'novel-reader',
            world: 'experiments',
            name: 'NOVEL READER STUDIO',
            blurb: 'Drop any PDF novel or document — listens aloud in a warm, natural human-sounding neural voice.',
            what: 'Local neural audiobook narrator and read-along studio for any PDF novel or long document. Automatically indexes chapters, joins broken lines into smooth prose, reads offline with natural Kokoro-82M voices, highlights live text, saves bookmarks, and exports MP3/chapterized M4B audiobooks.',
            tech: ['Python', 'Kokoro-82M', 'ONNX', 'FFmpeg'],
            status: 'PRIVATE',
            url: null,
            repo: null
        },
        {
            id: 'neurotube',
            world: 'generators',
            name: 'NEUROTUBE',
            blurb: 'Paste any link — download MP4 (1080p–360p) or MP3 from YouTube, Instagram, X/Twitter & 1,000+ sites.',
            what: 'Smart universal media downloader that automatically detects YouTube & Shorts, Instagram Reels/Photos/Stories, X (Twitter), TikTok, Reddit, SoundCloud, and 1,000+ sites, picks the best format, and downloads in one click. Available to buy.',
            tech: ['Python', 'React', 'yt-dlp', 'FFmpeg'],
            status: 'FOR SALE',
            url: null,
            repo: null
        }
    ]
};
