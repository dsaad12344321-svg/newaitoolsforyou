"use client";

import { useEffect, useMemo, useState } from "react";

type Language = "en" | "ar";
type Tool = {
  id: number; name: string; englishName: string;
  description: Record<Language, string>;
  category: string; url: string; mark: string; accent: string; sourceUrl?: string; openSource?: boolean;
  tags: Record<Language, string[]>; featured?: boolean; resources?: { name: string; url: string }[];
};

const tools: Tool[] = [
  {
    id: 1, name: "NotebookLM", englishName: "Google NotebookLM",
    description: {
      en: "An AI research and writing assistant that works with your sources to summarize information, answer questions, and create audio overviews.",
      ar: "مساعد بحث وكتابة يعتمد على ملفاتك ومصادرك، ويساعدك على تلخيص المعلومات وفهمها وإنشاء ملخصات صوتية."
    },
    category: "research", url: "https://notebook.google.com/", mark: "N", accent: "notebook",
    tags: { en: ["Research", "Summaries", "Learning"], ar: ["بحث", "تلخيص", "دراسة"] }, featured: true
  },
  {
    id: 2, name: "AI Free Forever", englishName: "AI Free Forever",
    description: {
      en: "A directory of AI tools and services, including options you can explore for free without a paid subscription.",
      ar: "منصة تجمع أدوات وخدمات ذكاء اصطناعي مجانية أو تتيح استخدامها دون اشتراك مدفوع."
    },
    category: "directory", url: "https://aifreeforever.com/", mark: "✳", accent: "forever",
    tags: { en: ["Free", "AI tools", "Discovery"], ar: ["مجاني", "أدوات", "اكتشاف"] }, featured: true
  },
  {
    id: 3, name: "OpenCut", englishName: "OpenCut — Open-source Video Editor",
    description: {
      en: "A free, open-source video editor and CapCut alternative. Its upcoming rewrite plans to include an MCP server, allowing AI agents to control video-editing workflows. MCP is planned for the new version; the current website still runs the classic version.",
      ar: "محرر فيديو مجاني ومفتوح المصدر، يُعد بديلاً لـ CapCut. يجري تطوير المشروع من جديد، بينما يعمل الموقع حالياً بالنسخة الكلاسيكية."
    },
    category: "video", url: "https://opencut.app/", sourceUrl: "https://github.com/OpenCut-app/OpenCut",
    openSource: true, mark: "▶", accent: "opencut",
    tags: { en: ["Open source", "MCP", "AI agents", "Video editing", "Free", "MIT license"], ar: ["مفتوح المصدر", "MCP", "وكلاء الذكاء الاصطناعي", "تحرير الفيديو", "مجاني", "ترخيص MIT"] }
  },
  {
    id: 4, name: "Chatwoot", englishName: "Chatwoot — Open-source Customer Support",
    description: {
      en: "An open-source customer support platform that brings website live chat, email, WhatsApp and social messaging into one shared inbox. Includes automation, a help center, reports and APIs; it can also be self-hosted.",
      ar: "منصة مفتوحة المصدر لخدمة العملاء تجمع محادثات الموقع والبريد الإلكتروني وواتساب ورسائل شبكات التواصل في صندوق وارد موحد. توفر الأتمتة ومركز مساعدة وتقارير وواجهات API، ويمكن استضافتها على خادمك الخاص."
    },
    category: "support", url: "https://app.chatwoot.com/app/login",
    sourceUrl: "https://github.com/chatwoot/chatwoot", openSource: true,
    mark: "C", accent: "chatwoot",
    tags: { en: ["Open source", "Customer support", "Live chat", "WhatsApp", "Omnichannel", "MIT license"], ar: ["مفتوح المصدر", "خدمة العملاء", "دردشة مباشرة", "واتساب", "قنوات متعددة", "ترخيص MIT"] }
  },
  {
    id: 5, name: "OpenWhisper", englishName: "OpenWhisper — Voice-to-Text",
    description: {
      en: "A free, open-source voice typing app for Windows and Android. Hold Ctrl+Space, speak, and your words are pasted into the app you're using, such as Word, Gmail, Slack or Notion. Requires your own OpenAI API key.",
      ar: "أداة مجانية ومفتوحة المصدر لتحويل الكلام إلى نص على Windows وAndroid. اضغط Ctrl+Space وتحدث، وسيتم إدراج النص مباشرة في التطبيق الذي تستخدمه مثل Word وGmail وSlack وNotion. تحتاج إلى مفتاح OpenAI API خاص بك."
    },
    category: "voice", url: "https://openwhisper.org/",
    sourceUrl: "https://github.com/JamesHuckle/OpenWhisper",
    mark: "🎙", accent: "openwhisper",
    tags: { en: ["Voice typing", "Speech to text", "Open source", "Windows", "Android", "OpenAI API"], ar: ["الكتابة بالصوت", "تحويل الكلام إلى نص", "مفتوح المصدر", "ويندوز", "أندرويد", "OpenAI API"] }
  },
  {
    id: 6, name: "Cap", englishName: "Cap — Open-source Screen Recorder",
    description: {
      en: "An open-source Loom alternative for recording your screen, camera, and microphone, then editing and sharing polished videos. Includes Instant and Studio modes, AI transcripts and summaries on eligible plans, self-hosting, a CLI, and a local MCP server with 76 tools for AI agents.",
      ar: "بديل مفتوح المصدر لـ Loom لتسجيل الشاشة والكاميرا والميكروفون، ثم تحرير الفيديو ومشاركته. يوفر وضعي Instant وStudio، وتفريغاً وملخصات بالذكاء الاصطناعي في الخطط المدعومة، مع إمكانية الاستضافة الذاتية وCLI وخادم MCP محلي يضم 76 أداة لوكلاء الذكاء الاصطناعي."
    },
    category: "video", url: "https://cap.so/",
    sourceUrl: "https://github.com/CapSoftware/Cap",
    mark: "C", accent: "cap",
    tags: { en: ["Screen recording", "Video editing", "Open source", "MCP", "AI agents", "Loom alternative", "Self-hosted"], ar: ["تسجيل الشاشة", "تحرير الفيديو", "مفتوح المصدر", "MCP", "وكلاء الذكاء الاصطناعي", "بديل Loom", "استضافة ذاتية"] }
  },
  {
    id: 8, name: "AppFlowy", englishName: "AppFlowy — Open-source Notion Alternative",
    description: {
      en: "An open-source workspace for notes, documents, wikis, databases and project management, with grid and Kanban views. Use its desktop and mobile apps, try the hosted cloud option, or self-host it to keep control of your data. AI features are also available, with some capabilities depending on the setup or plan.",
      ar: "مساحة عمل مفتوحة المصدر كبديل لـ Notion، تجمع الملاحظات والمستندات وقواعد المعرفة وقواعد البيانات وإدارة المشاريع، مع طرق عرض مثل Grid وKanban. يمكنك استخدام تطبيقات الكمبيوتر والهاتف، أو تجربة الخدمة السحابية، أو استضافتها بنفسك للتحكم في بياناتك. تتوفر أيضاً مزايا للذكاء الاصطناعي، وقد تختلف حسب طريقة الاستخدام أو الخطة."
    },
    category: "productivity", url: "https://appflowy.com/",
    sourceUrl: "https://github.com/AppFlowy-IO/AppFlowy",
    openSource: true, mark: "A", accent: "appflowy",
    tags: { en: ["Open source", "Notion alternative", "Productivity", "Notes", "Databases", "Kanban", "Self-hosted", "AGPL-3.0"], ar: ["مفتوح المصدر", "بديل Notion", "الإنتاجية", "ملاحظات", "قواعد البيانات", "Kanban", "استضافة ذاتية", "AGPL-3.0"] }
  },
  {
    id: 9, name: "VoiceStudio", englishName: "VoiceStudio — Local AI Voice Studio",
    description: {
      en: "An open-source, local-first AI voice studio for voice cloning and design, video dubbing, dictation, transcription, and audiobook creation. It supports a broad language catalogue (646 languages); actual voice coverage depends on the selected engine. Core local workflows can run on your own device.",
      ar: "استوديو صوتي مفتوح المصدر يعمل محلياً على جهازك، يتيح استنساخ الأصوات وتصميمها ودبلجة الفيديو والإملاء الصوتي والتفريغ النصي وإنشاء الكتب الصوتية. يضم فهرساً يصل إلى 646 لغة، لكن دعم اللغات وجودة الصوت يعتمدان على محرك التشغيل المختار."
    },
    category: "voice", url: "https://voicestudio.sh/",
    sourceUrl: "https://github.com/AiTH-Solutions/VoiceStudio.sh",
    openSource: true, mark: "🎙", accent: "openwhisper",
    tags: { en: ["Open source", "Voice cloning", "Text to speech", "Video dubbing", "Transcription", "Audiobooks", "Local AI"], ar: ["مفتوح المصدر", "استنساخ الصوت", "تحويل النص إلى كلام", "دبلجة الفيديو", "تفريغ صوتي", "كتب صوتية", "ذكاء اصطناعي محلي"] }
  },
  {
    id: 10, name: "Muapi", englishName: "Muapi — Unified Generative Media API",
    description: {
      en: "A unified platform for accessing hundreds of generative AI models through one API, covering image and video generation, editing, audio and music, lip-sync, and 3D. It also offers browser-based tools and a playground. Pricing varies by model and generation; check the current rate before running jobs.",
      ar: "منصة موحدة تتيح الوصول إلى مئات نماذج الذكاء الاصطناعي التوليدي من خلال API واحد، لإنشاء الصور والفيديو وتحريرهما، وتوليد الصوت والموسيقى ومزامنة الشفاه وإنشاء مجسمات ثلاثية الأبعاد. توفر أيضاً أدوات تعمل من المتصفح وPlayground للتجربة. تختلف التكلفة حسب النموذج وعملية التوليد."
    },
    category: "design", url: "https://muapi.ai/",
    mark: "M", accent: "forever",
    tags: { en: ["AI API", "Image generation", "Video generation", "Audio", "Music", "Lip sync", "3D", "Pay per generation"], ar: ["واجهة API", "إنشاء الصور", "إنشاء الفيديو", "الصوت", "الموسيقى", "مزامنة الشفاه", "ثلاثي الأبعاد", "الدفع حسب الاستخدام"] }
  },
  {
    id: 11, name: "Flow", englishName: "Google Flow — AI Filmmaking Tool",
    description: {
      en: "Google's AI filmmaking tool for creating cinematic video clips and scenes from text and images, with tools to build and edit visual stories. Availability and features may vary by region and Google account.",
      ar: "أداة Google لصناعة الفيديو بالذكاء الاصطناعي، تساعدك على إنشاء لقطات ومشاهد سينمائية انطلاقاً من النصوص والصور، مع أدوات لبناء القصص المرئية وتعديلها. قد يختلف توفر الأداة ومزاياها حسب المنطقة وحساب Google."
    },
    category: "video", url: "https://flow.google.com/", mark: "F", accent: "opencut",
    tags: { en: ["Google", "AI video", "Text to video", "Image to video", "Filmmaking", "Video generation"], ar: ["Google", "فيديو بالذكاء الاصطناعي", "تحويل النص إلى فيديو", "تحويل الصور إلى فيديو", "صناعة الأفلام", "توليد الفيديو"] }
  },
  {
    id: 13, name: "Free.ai", englishName: "Free.ai — AI Tools Platform",
    description: {
      en: "An AI platform that helps you discover and use AI-powered tools and services. Explore the available features and access options on its website; availability may vary by account or plan.",
      ar: "منصة للذكاء الاصطناعي تساعدك على اكتشاف واستخدام أدوات وخدمات مدعومة بالذكاء الاصطناعي. يمكنك استكشاف المزايا وطرق الاستخدام المتاحة عبر الموقع، وقد يختلف التوفر حسب الحساب أو الخطة."
    },
    category: "directory", url: "https://free.ai/onboarding/", mark: "✳", accent: "forever",
    tags: { en: ["AI tools", "AI platform", "Discovery", "Free.ai"], ar: ["أدوات الذكاء الاصطناعي", "منصة ذكاء اصطناعي", "اكتشاف الأدوات", "Free.ai"] }
  },
  {
    id: 12, name: "تعلم Claude Code", englishName: "Claude Code — Interactive Learning Guide",
    description: {
      en: "An interactive Arabic learning platform for Claude Code. Follow structured lessons covering installation and setup, slash commands, memory and CLAUDE.md, project setup, skills, hooks, MCP servers, subagents, advanced features, workflows and plugins. Includes hands-on practice, guided examples and knowledge checks.",
      ar: "منصة تعليمية تفاعلية باللغة العربية لتعلّم Claude Code خطوة بخطوة. تضم دروساً عن التثبيت والإعداد، وأوامر Slash، والذاكرة وملف CLAUDE.md، وتجهيز المشاريع، والمهارات Skills، والخطافات Hooks، وخوادم MCP، والوكلاء الفرعيين، وسير العمل والإضافات. وتتضمن ساحة للتجربة وأمثلة تطبيقية واختبارات قصيرة."
    },
    category: "coding", url: "https://claude.nagdy.me/ar/learn/getting-started/",
    mark: "⌘", accent: "notion",
    tags: {
      en: ["Claude Code", "Learning", "Tutorial", "Programming", "CLI", "MCP", "Skills", "Hooks", "AI coding"],
      ar: ["Claude Code", "تعلم", "شرح", "دروس", "برمجة", "سطر الأوامر", "MCP", "مهارات", "Hooks", "وكلاء الذكاء الاصطناعي"]
    }
  },
  {
    id: 14, name: "Big-O Visualizer", englishName: "Byte-Sized Algorithms — Big-O Complexity Visualizer",
    description: {
      en: "An interactive visual guide to Big-O time complexity. Explore algorithm growth rates and compare how different complexities behave as input size increases.",
      ar: "أداة تفاعلية لفهم تعقيد الخوارزميات Big-O بصرياً، واستكشاف معدلات نمو الخوارزميات ومقارنة سلوك التعقيدات المختلفة مع زيادة حجم المدخلات."
    },
    category: "coding", url: "https://byte-sized-algorithms.vercel.app/#/big-o/1",
    mark: "O", accent: "notion",
    tags: {
      en: ["Big-O", "Algorithms", "Time complexity", "Learning", "Programming"],
      ar: ["Big-O", "الخوارزميات", "التعقيد الزمني", "تعلم", "برمجة"]
    }
  },
  {
    id: 16, name: "Potting Bench", englishName: "Potting Bench — Interactive 3D Gardening Guides",
    description: {
      en: "An interactive 3D potting-bench experience with step-by-step guides for six plants that can be tricky to grow: tomatoes, strawberry crowns, avocado from a pit, orchids, succulent cuttings, and lavender. Learn each planting task through clear, visual instructions.",
      ar: "تجربة تفاعلية ثلاثية الأبعاد لتعلّم زراعة 6 نباتات قد تكون زراعتها صعبة، من خلال خطوات مرئية على طاولة زراعة افتراضية. تشمل الطماطم والفراولة والأفوكادو من البذرة والأوركيد والعُقل العصارية واللافندر."
    },
    category: "research", url: "https://potting-bench.vercel.app/#/lavender/2", mark: "🌱", accent: "notebook",
    tags: { en: ["Gardening", "Plant care", "Interactive learning", "3D", "Step-by-step guides", "Lavender", "Orchids"], ar: ["الزراعة", "العناية بالنباتات", "تعلم تفاعلي", "ثلاثي الأبعاد", "دليل خطوة بخطوة", "لافندر", "أوركيد"] }
  },
  {
    id: 19, name: "Forefront AI", englishName: "Forefront — Open-source AI Model Platform",
    description: {
      en: "A developer platform for working with open-source language models: fine-tune models on your datasets, evaluate performance, test in a Playground, and deploy inference through an API. It also supports importing models from Hugging Face and exporting fine-tuned weights for hosting elsewhere. The pricing page lists a free plan with $20 in credits; inference and fine-tuning are usage-priced, so check current rates before running jobs. Forefront's separate chat experience is available at chat.forefront.ai.",
      ar: "منصة للمطورين للعمل مع نماذج اللغة مفتوحة المصدر: تخصيص النماذج ببياناتك، وتقييم الأداء، وتجربتها في Playground، ثم تشغيلها عبر API. تدعم أيضاً استيراد النماذج من Hugging Face وتصدير النماذج التي تم تخصيصها لاستضافتها في مكان آخر. تعرض صفحة الأسعار خطة مجانية تتضمن رصيداً بقيمة 20 دولاراً، بينما تُحاسب عمليات التشغيل والتخصيص حسب الاستخدام؛ لذا تحقق من الأسعار الحالية قبل بدء المهام. وتتوفر تجربة الدردشة المنفصلة عبر chat.forefront.ai."
    },
    category: "coding", url: "https://forefront.ai/", mark: "F", accent: "notebook",
    tags: { en: ["Open-source models", "Fine-tuning", "Model evaluation", "Inference API", "Hugging Face", "Developer tools", "AI infrastructure"], ar: ["نماذج مفتوحة المصدر", "تخصيص النماذج", "تقييم النماذج", "واجهة API", "Hugging Face", "أدوات المطورين", "بنية الذكاء الاصطناعي"] }
  },
  {
    id: 18, name: "OpenSEO", englishName: "OpenSEO — Open-source SEO & AI Agent Toolkit",
    description: {
      en: "An open-source SEO platform and AI-agent toolkit for keyword research, rank tracking, competitor insights, backlink analysis, site audits, and AI visibility. It offers a hosted web app, an MCP server, and reusable agent skills. SEO data requires a DataForSEO API key and is pay-as-you-go; the hosted service has a free entry option and an optional $10/month subscription.",
      ar: "منصة مفتوحة المصدر لتحسين محركات البحث، تجمع البحث عن الكلمات المفتاحية وتتبع ترتيب المواقع وتحليل المنافسين والروابط الخلفية وفحص المواقع وقياس الظهور في إجابات الذكاء الاصطناعي. توفر واجهة ويب وخادم MCP ومهارات جاهزة لوكلاء الذكاء الاصطناعي. الحصول على بيانات SEO يتطلب مفتاح DataForSEO وتُحسب تكلفته حسب الاستخدام؛ كما تتوفر نسخة مستضافة بخيار مجاني واشتراك اختياري بقيمة 10 دولارات شهرياً."
    },
    category: "seo", url: "https://openseo.so/", sourceUrl: "https://github.com/every-app/open-seo",
    openSource: true, mark: "O", accent: "notebook",
    tags: { en: ["SEO", "Keyword research", "Rank tracking", "Competitor analysis", "Backlinks", "Site audit", "AI visibility", "MCP", "AI agents", "Open source"], ar: ["تحسين محركات البحث", "بحث الكلمات المفتاحية", "تتبع الترتيب", "تحليل المنافسين", "الروابط الخلفية", "فحص المواقع", "الظهور في الذكاء الاصطناعي", "MCP", "وكلاء الذكاء الاصطناعي", "مفتوح المصدر"] }
  },
  {
    id: 17, name: "OpenHiggsfield", englishName: "OpenHiggsfield — AI Image & Video Studio",
    description: {
      en: "A browser-based creative studio that brings image and video generation into one prompt composer, with a catalog of models, model-specific controls, media references, and a gallery for finished runs. The studio is free to use, but generation requires your own Higgsfield API key and usage is billed by the API provider. The linked public repository does not show a license file, so reuse and redistribution terms should be checked before forking or republishing.",
      ar: "استوديو إبداعي يعمل من المتصفح ويجمع توليد الصور والفيديو في واجهة واحدة، مع نماذج متعددة وإعدادات خاصة بكل نموذج وإمكانية إضافة صور وفيديوهات مرجعية ومعرض لحفظ النتائج. استخدام الاستوديو نفسه مجاني، لكن التوليد يتطلب مفتاح Higgsfield API خاصاً بك وتُحسب تكلفته وفق استخدام واجهة API. لا يظهر في المستودع ملف ترخيص واضح، لذلك ينبغي مراجعة حقوق الاستخدام وإعادة النشر قبل عمل Fork أو إعادة توزيع المشروع."
    },
    category: "design", url: "https://www.openhiggsfield.ai/", sourceUrl: "https://github.com/wide-trace/open-higgsfield",
    mark: "H", accent: "notebook",
    tags: { en: ["AI image generation", "AI video generation", "Creative studio", "Higgsfield API", "Model catalog", "Gallery", "Bring your own API key"], ar: ["توليد الصور بالذكاء الاصطناعي", "توليد الفيديو", "استوديو إبداعي", "Higgsfield API", "نماذج متعددة", "معرض النتائج", "استخدام مفتاح API الخاص"] }
  },
  {
    id: 15, name: "JellyKit", englishName: "JellyKit — 500+ Free Browser Tools",
    description: {
      en: "A browser-based toolbox with 500+ tools across 12 categories, including image and PDF editing, data conversion, developer utilities, design, files, security, and business tools. JellyKit says its tools process files locally in your browser without uploads, sign-up, or watermarks.",
      ar: "مجموعة تضم أكثر من 500 أداة مجانية تعمل من المتصفح ضمن 12 تصنيفاً، منها تحرير الصور وملفات PDF وتحويل البيانات وأدوات المطورين والتصميم والملفات والأمان والأعمال. يوضح الموقع أن معالجة الملفات تتم محلياً داخل المتصفح دون رفعها إلى خوادمه أو الحاجة إلى حساب."
    },
    category: "utilities", url: "https://jellykit.dev/", mark: "J", accent: "notebook",
    tags: { en: ["Free tools", "Browser-based", "No upload", "PDF", "Image tools", "Developer tools", "Utilities"], ar: ["أدوات مجانية", "من المتصفح", "دون رفع الملفات", "PDF", "تحرير الصور", "أدوات المطورين", "أدوات مساعدة"] }, featured: true
  },
  {
    id: 7, name: "Notion", englishName: "Notion — All-in-one Workspace",
    description: {
      en: "An all-in-one workspace for notes, documents, wikis, project management and databases. Notion AI helps write, summarize and search your workspace, while Notion Agent and MCP connect AI tools and agents to your knowledge and workflows. Free plan available; advanced AI features depend on the plan.",
      ar: "مساحة عمل متكاملة للملاحظات والمستندات وقواعد المعرفة وإدارة المشاريع وقواعد البيانات. يساعد Notion AI في الكتابة والتلخيص والبحث داخل مساحة العمل، بينما يتيح Notion Agent وMCP ربط أدوات ووكلاء الذكاء الاصطناعي بمعلوماتك وسير العمل. تتوفر خطة مجانية، بينما تعتمد مزايا الذكاء الاصطناعي المتقدمة على نوع الاشتراك."
    },
    category: "productivity", url: "https://app.notion.com/",
    mark: "N", accent: "notion",
    tags: { en: ["Productivity", "Notes", "Project management", "Databases", "Notion AI", "MCP", "AI agents"], ar: ["الإنتاجية", "ملاحظات", "إدارة المشاريع", "قواعد البيانات", "Notion AI", "MCP", "وكلاء الذكاء الاصطناعي"] }
  },

  {
    id: 20, name: "Fotor", englishName: "Fotor — AI Photo Editor & Design Tools",
    description: {
      en: "An online photo editor and design toolkit with AI-powered image enhancement, background and object removal, generative image editing, image expansion, filters, retouching, and design assets. Basic photo editing is available for free, while some AI features and premium assets may require credits or a paid plan.",
      ar: "محرر صور وأدوات تصميم تعمل عبر الإنترنت، وتضم تحسين الصور بالذكاء الاصطناعي وإزالة الخلفية والعناصر وتعديل الصور بالأوامر النصية وتوسيع الصور والفلاتر ومعالجة الصور الشخصية وعناصر التصميم. تتوفر أدوات تحرير مجانية، بينما قد تتطلب بعض مزايا الذكاء الاصطناعي والعناصر المتقدمة رصيداً أو اشتراكاً مدفوعاً."
    },
    category: "design", url: "https://www.fotor.com/", mark: "F", accent: "notebook",
    tags: { en: ["Photo editor", "AI photo editing", "Background remover", "Object remover", "Image enhancer", "AI image generation", "Graphic design"], ar: ["تحرير الصور", "تعديل الصور بالذكاء الاصطناعي", "إزالة الخلفية", "إزالة العناصر", "تحسين الصور", "توليد الصور", "التصميم"] }
  },
  {
    id: 21, name: "Clipchamp", englishName: "Microsoft Clipchamp — Online Video Editor",
    description: {
      en: "Microsoft's browser-based video editor for combining clips, images, audio, titles, effects, and stock media. The free personal plan supports unlimited watermark-free exports up to 1080p and includes tools such as trimming, cropping, recording, AI subtitles, voiceovers, and silence removal. Premium assets, brand kit, and 4K exports require an eligible Microsoft 365 plan.",
      ar: "محرر فيديو من Microsoft يعمل عبر المتصفح، يتيح دمج المقاطع والصور والصوت والعناوين والمؤثرات والوسائط الجاهزة. تدعم الخطة الشخصية المجانية تصدير فيديوهات غير محدودة دون علامة مائية بدقة تصل إلى 1080p، وتشمل القص والتعديل والتسجيل والترجمة النصية والتعليق الصوتي وإزالة الصمت بالذكاء الاصطناعي. أما العناصر المميزة وحزمة الهوية البصرية وتصدير 4K فتتطلب خطة Microsoft 365 مؤهلة."
    },
    category: "video", url: "https://clipchamp.com/en/", mark: "▶", accent: "opencut",
    tags: { en: ["Video editing", "Microsoft", "Free video editor", "AI subtitles", "Voiceover", "Screen recording", "1080p export"], ar: ["تحرير الفيديو", "Microsoft", "محرر فيديو مجاني", "ترجمة تلقائية", "تعليق صوتي", "تسجيل الشاشة", "تصدير 1080p"] }
  },
  {
    id: 22, name: "MiniMax", englishName: "MiniMax — Multimodal AI Models & Tools",
    description: {
      en: "A multimodal AI company and platform offering models and products for text, image, video, speech, and music generation. Its ecosystem includes Hailuo AI video creation, MiniMax Audio, AI agents, and a developer API for integrating models into applications. Availability, free credits, and usage-based API pricing vary by product and region.",
      ar: "شركة ومنصة للذكاء الاصطناعي متعدد الوسائط، تقدم نماذج وأدوات لمعالجة النصوص وإنشاء الصور والفيديو والصوت والموسيقى. تشمل منظومتها Hailuo لإنشاء الفيديو وMiniMax Audio والوكلاء الذكيين وواجهة API للمطورين لدمج النماذج في التطبيقات. يختلف توفر الخدمات والأرصدة المجانية وتسعير API حسب المنتج والمنطقة."
    },
    category: "video", url: "https://www.minimax.io/", mark: "M", accent: "forever",
    tags: { en: ["Multimodal AI", "AI video", "Hailuo", "Text to speech", "Voice generation", "AI music", "Image generation", "AI models", "Developer API"], ar: ["ذكاء اصطناعي متعدد الوسائط", "إنشاء الفيديو", "Hailuo", "تحويل النص إلى كلام", "توليد الصوت", "إنشاء الموسيقى", "توليد الصور", "نماذج الذكاء الاصطناعي", "واجهة API للمطورين"] }
  },

  {
    id: 23, name: "Strata", englishName: "Strata — Local AI Inference Engine",
    description: {
      en: "A free, open-source desktop and terminal app for running large AI models locally on your own computer, without needing a cloud account. Its inference engine supports a range of NVIDIA, AMD, Intel, and Apple hardware, and exposes OpenAI- and Anthropic-compatible APIs so you can connect coding assistants and other AI tools. Model performance and the models you can run depend on your GPU, memory, and system configuration; individual model licenses may differ.",
      ar: "تطبيق مجاني ومفتوح المصدر للكمبيوتر وسطر الأوامر لتشغيل نماذج ذكاء اصطناعي كبيرة محلياً على جهازك دون الحاجة إلى حساب سحابي. يدعم محرك التشغيل مجموعة من معالجات الرسوميات من NVIDIA وAMD وIntel وأجهزة Apple، ويوفر واجهات متوافقة مع OpenAI وAnthropic لربط مساعدات البرمجة وأدوات الذكاء الاصطناعي الأخرى. يعتمد أداء النماذج وإمكانية تشغيلها على كرت الشاشة والذاكرة ومواصفات الجهاز، وقد تختلف تراخيص النماذج نفسها."
    },
    category: "coding", url: "https://github.com/Niko1221/Strata", sourceUrl: "https://github.com/Niko1221/Strata",
    openSource: true, mark: "S", accent: "notion",
    tags: { en: ["Local AI", "Open source", "MIT license", "LLM inference", "Self-hosted", "Desktop app", "GPU acceleration", "OpenAI-compatible API", "Anthropic-compatible API", "Coding agents"], ar: ["ذكاء اصطناعي محلي", "مفتوح المصدر", "ترخيص MIT", "تشغيل نماذج اللغة", "استضافة محلية", "تطبيق كمبيوتر", "تسريع GPU", "واجهة متوافقة مع OpenAI", "واجهة متوافقة مع Anthropic", "وكلاء البرمجة"] }
  },

  {
    id: 24, name: "Sculta", englishName: "Sculta — AI-Agent 3D Modeling Engine",
    description: {
      en: "A compact, open-source, pure-Rust 3D modeling engine built for AI-agent workflows. It provides a declarative modeling language, a CLI, WebAssembly package, and MCP server for creating and editing meshes, running boolean operations, rendering previews, and exporting formats such as GLB, STL, OBJ, 3MF, and STEP. It is a headless modeling engine rather than a full desktop 3D editor.",
      ar: "محرك نمذجة ثلاثية الأبعاد مفتوح المصدر ومكتوب بلغة Rust، مصمم للعمل مع وكلاء الذكاء الاصطناعي. يوفر لغة وصفية لبناء المجسمات، وأدوات CLI وحزمة WebAssembly وخادم MCP لإنشاء المجسمات وتعديلها وتنفيذ العمليات الهندسية وعرض معاينات وتصدير ملفات مثل GLB وSTL وOBJ و3MF وSTEP. وهو محرك نمذجة يعمل دون واجهة تحرير مكتبية كاملة."
    },
    category: "design", url: "https://github.com/wrong-nebula/sculta", sourceUrl: "https://github.com/wrong-nebula/sculta",
    openSource: true, mark: "S", accent: "notion",
    tags: { en: ["3D modeling", "AI agents", "CAD", "Open source", "Rust", "MCP server", "CLI", "WebAssembly", "3D printing", "GPL-3.0-or-later"], ar: ["نمذجة ثلاثية الأبعاد", "وكلاء الذكاء الاصطناعي", "CAD", "مفتوح المصدر", "Rust", "خادم MCP", "سطر الأوامر", "WebAssembly", "الطباعة ثلاثية الأبعاد", "GPL-3.0-or-later"] }
  },

  {
    id: 25, name: "Ultimate Web Scraper", englishName: "Ultimate Web Scraper — No-code Website Data Extractor",
    description: {
      en: "A no-code browser extension for extracting website data into structured tables. Select one product, listing, search result or table row and it can collect similar items, handle pagination and infinite scroll, extract page content, images, emails and social links, and export results. Works in Chrome, Edge and Brave. Local scraping is free; some exports, advanced features and cloud scheduling require a paid plan.",
      ar: "إضافة متصفح لاستخراج بيانات المواقع دون كتابة أكواد، وتحويلها إلى جداول منظمة. يمكنك تحديد منتج أو إعلان أو نتيجة بحث واحدة لتجمع العناصر المشابهة، مع دعم التنقل بين الصفحات والتمرير اللانهائي، واستخراج محتوى الصفحات والصور والبريد الإلكتروني وروابط التواصل الاجتماعي. تعمل على Chrome وEdge وBrave. الاستخدام المحلي الأساسي مجاني، بينما تتطلب بعض خيارات التصدير والمزايا المتقدمة والتشغيل السحابي خطة مدفوعة."
    },
    category: "research", url: "https://ultimatewebscraper.com/", sourceUrl: "https://ultimatewebscraper.com/chrome-extension",
    mark: "U", accent: "notion",
    tags: { en: ["Web scraping", "Data extraction", "No-code", "Chrome extension", "Product research", "Lead generation", "CSV", "Google Sheets", "Pagination", "Free local use"], ar: ["استخراج بيانات المواقع", "جمع البيانات", "بدون برمجة", "إضافة Chrome", "بحث المنتجات", "توليد العملاء المحتملين", "CSV", "Google Sheets", "تصفح الصفحات", "استخدام محلي مجاني"] }
  },

  {
    id: 26, name: "FreeAI", englishName: "FreeAI — Free Coding Agent",
    description: {
      en: "A free AI coding agent for building apps, fixing bugs, explaining code and writing tests. It offers access to hundreds of free models, a cloud sandbox for connecting GitHub repositories, running tests and previewing changes, plus projects, scheduled tasks, API tokens, a desktop app and a browser extension. The service says its free-model usage has no daily caps after sign-in; a labeled sponsor ad helps fund the service, and model availability can change.",
      ar: "وكيل برمجي يعمل بالذكاء الاصطناعي لمساعدتك على بناء التطبيقات وإصلاح الأخطاء وشرح الأكواد وكتابة الاختبارات. يتيح الوصول إلى مئات النماذج المجانية، وبيئة سحابية لربط مستودعات GitHub وتشغيل الاختبارات ومعاينة التعديلات، إلى جانب المشاريع والمهام المجدولة ورموز API وتطبيق للكمبيوتر وإضافة للمتصفح. يذكر الموقع أن استخدام النماذج المجانية لا يفرض حداً يومياً بعد تسجيل الدخول، مع وجود إعلان راعٍ واضح لدعم الخدمة، وقد يتغير توفر النماذج."
    },
    category: "coding", url: "https://www.freeai.com/", mark: "F", accent: "notion",
    tags: { en: ["AI coding agent", "Free AI models", "GitHub", "Cloud sandbox", "Code generation", "Bug fixing", "Automated tests", "Scheduled tasks", "API", "Desktop app"], ar: ["وكيل برمجة بالذكاء الاصطناعي", "نماذج مجانية", "GitHub", "بيئة سحابية", "توليد الأكواد", "إصلاح الأخطاء", "اختبارات آلية", "مهام مجدولة", "واجهة API", "تطبيق كمبيوتر"] }
  },

  {
    id: 27, name: "AshnaAI", englishName: "AshnaAI — Multi-Agent AI Workspace & Automation",
    description: {
      en: "A no-code AI-agent workspace for building voice, image, video, text, and coding agents, then automating work across connected apps. It combines multi-model chat and Ashna-X1 orchestration with connectors such as Gmail, Google Drive, GitHub, Slack, Notion, Sheets, WhatsApp Business, and databases. It can create presentations, documents, PDFs, and research visuals, and supports human approval before sending messages, posting, or making irreversible changes. Free to get started; premium features and model usage may have separate limits or costs.",
      ar: "مساحة عمل لبناء وكلاء ذكاء اصطناعي دون برمجة، تشمل الصوت والصور والفيديو والنصوص والبرمجة، مع أتمتة المهام عبر التطبيقات المتصلة. تجمع الدردشة متعددة النماذج مع طبقة التنسيق Ashna-X1، وتدعم تكاملات مثل Gmail وGoogle Drive وGitHub وSlack وNotion وSheets وWhatsApp Business وقواعد البيانات. كما تنشئ العروض التقديمية والمستندات وملفات PDF والمرئيات البحثية، وتتيح موافقة بشرية قبل إرسال الرسائل أو النشر أو تنفيذ التغييرات غير القابلة للتراجع. يمكن البدء مجاناً، بينما قد تخضع المزايا المميزة واستخدام النماذج لحدود أو تكاليف منفصلة."
    },
    category: "productivity", url: "https://www.ashna.ai/", mark: "A", accent: "notion",
    tags: { en: ["AI agents", "Multi-agent orchestration", "Workflow automation", "Multi-model AI", "Voice agents", "Image and video", "Coding agents", "PDF and presentations", "Gmail", "GitHub", "Slack", "Human approval"], ar: ["وكلاء الذكاء الاصطناعي", "تنسيق عدة وكلاء", "أتمتة سير العمل", "نماذج متعددة", "وكلاء صوت", "صور وفيديو", "وكلاء برمجة", "PDF وعروض تقديمية", "Gmail", "GitHub", "Slack", "موافقة بشرية"] }
  },

  {
    id: 28, name: "UI Design Systems & Component Libraries", englishName: "UI Design Systems & Visual Tools — 12 Resources",
    description: {
      en: "A curated collection of twelve UI design systems, component libraries, and visual design tools for modern web interfaces. Explore React components, animation-focused libraries, 3D shader gradients, and customizable generative SVG patterns. Compare capabilities, integrations, and licensing; some resources mix free and paid features.",
      ar: "مجموعة مختارة تضم اثني عشر نظام تصميم ومكتبة مكونات وأداة تصميم بصري لواجهات الويب الحديثة. استكشف مكونات React ومكتبات الحركة وتدرجات Shader ثلاثية الأبعاد وأنماط SVG توليدية قابلة للتخصيص. قارن الإمكانيات والتكاملات والتراخيص؛ بعض الموارد تجمع بين مزايا مجانية ومدفوعة."
    },
    category: "design", url: "https://ui.shadcn.com/", mark: "UI", accent: "notion",
    resources: [
      { name: "shadcn/ui", url: "https://ui.shadcn.com/" },
      { name: "Material UI (MUI)", url: "https://mui.com/material-ui/" },
      { name: "Chakra UI", url: "https://chakra-ui.com/" },
      { name: "Radix UI", url: "https://www.radix-ui.com/" },
      { name: "HeroUI", url: "https://heroui.com/" },
      { name: "Skiper UI", url: "https://skiper-ui.com/" },
      { name: "Vengeance UI", url: "https://www.vengenceui.com/" },
      { name: "Animmaster Lib", url: "https://animmasterlib.dev/" },
      { name: "ShaderGradient", url: "https://shadergradient.co/customize?animate=on&axesHelper=on&bgColor1=%23000000&bgColor2=%23000000&brightness=1.1&cAzimuthAngle=180&cDistance=3.9&cPolarAngle=115&cameraZoom=1&color1=%235606ff&color2=%23fe8989&color3=%23000000&destination=onCanvas&embedMode=off&envPreset=city&format=gif&fov=45&frameRate=10&gizmoHelper=hide&grain=off&lightType=3d&pixelDensity=1&positionX=-0.5&positionY=0.1&positionZ=0&range=disabled&rangeEnd=40&rangeStart=0&reflection=0.1&rotationX=0&rotationY=0&rotationZ=235&shader=defaults&type=waterPlane&uAmplitude=0&uDensity=1.1&uFrequency=5.5&uSpeed=0.1&uStrength=2.4&uTime=0.2&wireframe=false" },
      { name: "Book of Shapes", url: "https://bookofshapes.com/" },
      { name: "UIDrop", url: "https://uidrop.site/" },
      { name: "Ark UI", url: "https://ark-ui.com/" }
    ],
    tags: { en: ["UI components", "Design systems", "React", "Animations", "Accessibility", "Customization", "Frontend"], ar: ["مكونات واجهات", "أنظمة تصميم", "React", "حركات وتأثيرات", "إمكانية الوصول", "التخصيص", "تطوير الواجهات"] }
  },

  {
    id: 29, name: "Juice-1", englishName: "Juice-1 — AI Design Taste Model",
    description: {
      en: "An AI design model and playground that turns written briefs into polished website pages, app screens, dashboards, mobile interfaces, and slide designs. It generates a self-contained HTML design with original images, offers multiple design directions, and lets you copy code or explore community examples. Juice can also be called by coding agents such as Claude Code and Codex through its MCP server and plugin, or integrated through its API. Available as a research preview; usage is credit-based, and costs vary by request.",
      ar: "نموذج ذكاء اصطناعي متخصص في التصميم، يحول وصفك النصي إلى صفحات مواقع وتطبيقات ولوحات تحكم وواجهات موبايل وعروض تقديمية. ينشئ تصميماً مستقلاً بصيغة HTML مع صور أصلية، ويتيح استكشاف اتجاهات تصميم متعددة ونسخ الكود والاستفادة من تصميمات المجتمع. يمكن أيضاً لوكلاء البرمجة مثل Claude Code وCodex استخدامه عبر MCP والإضافة المخصصة، أو دمجه من خلال API. الخدمة متاحة كنسخة تجريبية بحثية وتعتمد على الرصيد، وتختلف التكلفة حسب الطلب."
    },
    category: "design", url: "https://tryjuice.ai/", mark: "J", accent: "notion",
    tags: { en: ["AI design", "Website generation", "UI design", "App screens", "Dashboards", "Slides", "HTML", "MCP", "Coding agents", "API"], ar: ["تصميم بالذكاء الاصطناعي", "إنشاء مواقع", "تصميم واجهات", "شاشات تطبيقات", "لوحات تحكم", "عروض تقديمية", "HTML", "MCP", "وكلاء البرمجة", "API"] }
  },

  {
    id: 30, name: "OpenCode", englishName: "OpenCode — Open-source AI Coding Agent",
    description: {
      en: "An open-source coding agent available as a desktop app, terminal interface, mobile app, and SDK. It works with 200+ model providers, including local models, and supports parallel sessions, custom agents, plugins, MCP servers, reusable skills, and permission controls. The agent is free; model-provider usage may have separate costs.",
      ar: "وكيل برمجي مفتوح المصدر متاح كتطبيق للكمبيوتر وواجهة سطر أوامر وتطبيق للهاتف وSDK. يعمل مع أكثر من 200 مزود للنماذج، بما في ذلك النماذج المحلية، ويدعم تشغيل جلسات متوازية وإنشاء وكلاء مخصصين وإضافات وخوادم MCP ومهارات قابلة لإعادة الاستخدام والتحكم في الصلاحيات. الأداة نفسها مجانية، وقد تترتب تكاليف منفصلة على استخدام مزودي النماذج."
    },
    category: "coding", url: "https://opencode.ai/", sourceUrl: "https://github.com/anomalyco/opencode",
    openSource: true, mark: "⌘", accent: "notion",
    tags: { en: ["Open source", "AI coding agent", "200+ models", "MCP", "Terminal", "Desktop", "SDK", "MIT license"], ar: ["مفتوح المصدر", "وكيل برمجي", "أكثر من 200 نموذج", "MCP", "سطر الأوامر", "تطبيق كمبيوتر", "SDK", "ترخيص MIT"] }
  },
  {
    id: 31, name: "OpenDesign", englishName: "OpenDesign — Collaborative AI Design Workspace",
    description: {
      en: "An open-source, local-first design workspace that connects coding agents such as Claude Code, Codex, Cursor, Gemini CLI, and OpenCode to create editable prototypes, websites, app interfaces, dashboards, presentations, images, and videos. It includes reusable design systems and skills, with team sharing and feedback. Licensed Apache-2.0; model-provider API usage may cost extra.",
      ar: "مساحة تصميم مفتوحة المصدر تعمل محلياً، وتربط وكلاء البرمجة مثل Claude Code وCodex وCursor وGemini CLI وOpenCode لإنشاء نماذج أولية ومواقع وواجهات تطبيقات ولوحات تحكم وعروض وصور وفيديو قابلة للتعديل. تضم أنظمة تصميم ومهارات قابلة لإعادة الاستخدام، مع مشاركة الأعمال وتلقي الملاحظات من الفريق. مرخصة Apache-2.0، وقد توجد تكلفة لاستخدام واجهات النماذج."
    },
    category: "design", url: "https://open-design.ai/", sourceUrl: "https://github.com/nexu-io/open-design",
    openSource: true, mark: "OD", accent: "notion",
    tags: { en: ["Open source", "AI design", "Prototyping", "Design systems", "Coding agents", "Local-first", "Apache-2.0"], ar: ["مفتوح المصدر", "تصميم بالذكاء الاصطناعي", "نماذج أولية", "أنظمة تصميم", "وكلاء برمجة", "يعمل محلياً", "Apache-2.0"] }
  },
  {
    id: 32, name: "Nano Banana", englishName: "Nano Banana — AI Image Generator",
    description: {
      en: "An independent AI image-generation and editing website offering text-to-image and image-to-image workflows, multiple aspect ratios, and high-resolution exports. It is a third-party service and explicitly states that it is not affiliated with or endorsed by Google; generation uses third-party models and credit or subscription plans.",
      ar: "موقع مستقل لإنشاء الصور وتعديلها بالذكاء الاصطناعي، يوفر التحويل من النص إلى صورة ومن صورة إلى صورة، مع نسب أبعاد متعددة وإمكانية التصدير بدقة عالية. الخدمة مستقلة وتوضح أنها غير تابعة إلى Google أو معتمدة منها؛ وتعتمد عملية التوليد على نماذج خارجية ونظام أرصدة أو اشتراكات."
    },
    category: "design", url: "https://nanobanana.com/", mark: "NB", accent: "forever",
    tags: { en: ["AI images", "Text to image", "Image editing", "Image to image", "High resolution", "Third-party service"], ar: ["صور بالذكاء الاصطناعي", "تحويل النص إلى صورة", "تعديل الصور", "تحويل صورة إلى صورة", "دقة عالية", "خدمة مستقلة"] }
  },
  {
    id: 33, name: "ViralityAI", englishName: "ViralityAI — Viral Content Research",
    description: {
      en: "An AI-powered research tool for creators and social media marketers. Search a niche or keyword to discover breakout posts across Instagram, TikTok, and YouTube, compare engagement using a virality score, and analyze videos before publishing. A free plan and paid tiers are available.",
      ar: "أداة بحث مدعومة بالذكاء الاصطناعي لصناع المحتوى ومسوقي التواصل الاجتماعي. ابحث عن مجال أو كلمة مفتاحية لاكتشاف المنشورات الرائجة على Instagram وTikTok وYouTube، وقارن التفاعل من خلال مؤشر للانتشار، وحلل الفيديو قبل نشره. تتوفر خطة مجانية وخطط مدفوعة."
    },
    category: "seo", url: "https://viralityai.net/", mark: "V", accent: "opencut",
    tags: { en: ["Viral research", "Social media", "TikTok", "Instagram", "YouTube", "Content strategy", "Video analysis"], ar: ["بحث المحتوى الرائج", "التواصل الاجتماعي", "تيك توك", "إنستغرام", "يوتيوب", "استراتيجية المحتوى", "تحليل الفيديو"] }
  },
  {
    id: 34, name: "Hedra", englishName: "Hedra — AI Character & Video Creation",
    description: {
      en: "An AI creative and model platform for generating character-driven videos, talking avatars, lip-sync, and multimodal video. Hedra offers creative tools and developer APIs; available models, generation limits, and pricing depend on the selected product. Its current homepage also highlights AI inference and model infrastructure.",
      ar: "منصة إبداعية ونماذج ذكاء اصطناعي لإنشاء فيديوهات بالشخصيات والأفاتار الناطق ومزامنة حركة الشفاه والفيديو متعدد الوسائط. توفر Hedra أدوات إبداعية وواجهات API للمطورين؛ وتختلف النماذج وحدود التوليد والأسعار حسب المنتج المختار. تعرض الصفحة الرئيسية الحالية أيضاً خدمات تشغيل النماذج والبنية التحتية للذكاء الاصطناعي."
    },
    category: "video", url: "https://www.hedra.com/", mark: "H", accent: "opencut",
    tags: { en: ["AI video", "Talking avatars", "Lip sync", "Character animation", "Multimodal models", "API"], ar: ["فيديو بالذكاء الاصطناعي", "أفاتار ناطق", "مزامنة الشفاه", "تحريك الشخصيات", "نماذج متعددة الوسائط", "API"] }
  },
  {
    id: 35, name: "Hailuo AI", englishName: "Hailuo AI — AI Video Generator",
    description: {
      en: "MiniMax's AI video creation platform for generating cinematic clips from text prompts, animating images, and creating videos with character, motion, and style references. It supports multiple video-generation models; available features, credits, and pricing vary by model and account.",
      ar: "منصة MiniMax لإنشاء الفيديو بالذكاء الاصطناعي، تتيح توليد لقطات سينمائية من الأوصاف النصية وتحريك الصور وإنشاء فيديوهات باستخدام مراجع للشخصيات والحركة والأسلوب. تدعم عدة نماذج لتوليد الفيديو، وقد تختلف المزايا والأرصدة والأسعار حسب النموذج والحساب."
    },
    category: "video", url: "https://hailuoai.video/", mark: "H", accent: "opencut",
    tags: { en: ["MiniMax", "AI video", "Text to video", "Image to video", "Character animation", "Video generation"], ar: ["MiniMax", "فيديو بالذكاء الاصطناعي", "تحويل النص إلى فيديو", "تحويل الصور إلى فيديو", "تحريك الشخصيات", "توليد الفيديو"] }
  },
  {
    id: 36, name: "Obsidian", englishName: "Obsidian — Markdown Notes & Knowledge Base",
    description: {
      en: "A Markdown note-taking app and personal knowledge base that stores notes as local plain-text files. Connect ideas with internal links and graph view, organize information with tags, and extend the app with community plugins. Optional services such as Sync and Publish are available separately.",
      ar: "تطبيق لتدوين الملاحظات بصيغة Markdown وبناء قاعدة معرفة شخصية، يحفظ الملاحظات كملفات نصية محلية. يمكنك ربط الأفكار باستخدام الروابط الداخلية والعرض البياني، وتنظيم المعلومات بالوسوم، وتوسيع التطبيق عبر إضافات المجتمع. تتوفر خدمات اختيارية مثل Sync وPublish بشكل منفصل."
    },
    category: "productivity", url: "https://obsidian.md/", mark: "O", accent: "notion",
    tags: { en: ["Markdown", "Notes", "Knowledge base", "Local files", "Graph view", "Personal wiki", "Plugins"], ar: ["Markdown", "ملاحظات", "قاعدة معرفة", "ملفات محلية", "عرض بياني", "ويكي شخصي", "إضافات"] }
  },

  {
    id: 37, name: "Harness²", englishName: "Harness² — Recursive Agent Harnessing Framework",
    description: {
      en: "An open-source research framework from Google Research for improving AI agent harnesses without changing model weights. It iteratively proposes, probes, and composes changes to prompts, guardrails, memory, tool guidance, subagents, skills, scripts, and plugins, then carries evidence-backed lessons forward to improve future tasks. Supports parallel and sequential refinement, with OpenCode or Codex executors and JobBench, LAB, and WorkBuddy-Bench evaluations. Apache-2.0 licensed; model-backed runs may incur API costs. Not an officially supported Google product.",
      ar: "إطار بحثي مفتوح المصدر من Google Research لتحسين بيئة تشغيل وكلاء الذكاء الاصطناعي دون تغيير أوزان النموذج. يقترح تعديلات على التعليمات والضوابط والذاكرة وإرشادات الأدوات والوكلاء الفرعيين والمهارات والبرامج النصية والإضافات، ثم يختبرها ويقارن نتائجها ويعتمد التحسينات المدعومة بالأدلة لتطوير المهام المستقبلية. يدعم التحسين المتوازي والمتسلسل، مع منفذي OpenCode أو Codex واختبارات JobBench وLAB وWorkBuddy-Bench. مرخص Apache-2.0، وقد تتطلب عمليات التشغيل المعتمدة على النماذج تكلفة API. ليس منتجاً مدعوماً رسمياً من Google."
    },
    category: "agents", url: "https://github.com/google-research/harness2", sourceUrl: "https://github.com/google-research/harness2",
    openSource: true, mark: "H²", accent: "notion",
    tags: { en: ["AI agents", "Agent harness", "Recursive improvement", "Agent orchestration", "Memory", "Subagents", "Skills", "OpenCode", "Codex", "Apache-2.0", "Google Research"], ar: ["وكلاء الذكاء الاصطناعي", "بيئة تشغيل الوكلاء", "تحسين تكراري", "تنسيق الوكلاء", "الذاكرة", "وكلاء فرعيون", "مهارات", "OpenCode", "Codex", "Apache-2.0", "Google Research"] }
  },

  {
    id: 38, name: "Reverse API Engineer", englishName: "Reverse API Engineer — AI-Powered Website-to-API Client",
    description: {
      en: "An open-source CLI and agent skill that turns a website's real browser network traffic into a clean, typed, runnable API client. Give it a site and a goal; it captures requests through a browser (manual or AI-driven), analyzes the HAR/network traffic, and generates clients in Python, JavaScript, TypeScript, Go, Java, C#, PHP, Ruby, C, or PowerShell. Works with Claude Code, Codex, Cursor, and OpenCode. MIT licensed; agent mode requires a configured model/API key, and generated code should be reviewed before use.",
      ar: "أداة سطر أوامر ومهارة لوكلاء الذكاء الاصطناعي مفتوحة المصدر، تحول حركة الشبكة الفعلية لمتصفح الموقع إلى عميل API منظم ومكتوب الأنواع وقابل للتشغيل. أدخل الموقع والمهمة المطلوبة؛ فتلتقط الأداة الطلبات عبر المتصفح يدوياً أو بواسطة وكيل ذكي، وتحلل حركة الشبكة وملف HAR، ثم تنشئ كوداً بلغات Python وJavaScript وTypeScript وGo وJava وC# وPHP وRuby وC وPowerShell. تعمل مع Claude Code وCodex وCursor وOpenCode. مرخصة MIT؛ ويتطلب وضع الوكيل إعداد نموذج ومفتاح API، وينبغي مراجعة الكود الناتج قبل تشغيله."
    },
    category: "coding", url: "https://reverseapi.dev/", sourceUrl: "https://github.com/kalil0321/reverse-api-engineer",
    openSource: true, mark: "RAE", accent: "notion",
    tags: { en: ["AI agents", "API reverse engineering", "Typed API client", "Browser automation", "HAR", "Claude Code", "Codex", "Cursor", "OpenCode", "Python", "TypeScript", "MIT"], ar: ["وكلاء الذكاء الاصطناعي", "هندسة عكسية لواجهات API", "عميل API مكتوب الأنواع", "أتمتة المتصفح", "HAR", "Claude Code", "Codex", "Cursor", "OpenCode", "Python", "TypeScript", "MIT"] }
  },

  {
    id: 39, name: "Adobe Podcast Enhance Speech", englishName: "Adobe Podcast — Enhance Speech",
    description: {
      en: "A browser-based AI speech enhancement tool that cleans recorded voice by reducing background noise, room echo, hum, clicks, and distracting sounds while improving speech clarity. Upload an audio recording for one-click enhancement; Premium adds controls for enhancement strength, batch uploads, video support, and higher usage limits. A free option is available with account sign-in.",
      ar: "أداة لتحسين الصوت المسجل بالذكاء الاصطناعي عبر المتصفح؛ تقلل ضوضاء الخلفية وصدى الغرفة والطنين والنقرات والأصوات المشتتة مع تحسين وضوح الكلام. ارفع التسجيل للحصول على تحسين تلقائي بضغطة واحدة؛ وتضيف الخطة المدفوعة التحكم في قوة التحسين والرفع الجماعي ودعم الفيديو وحدود استخدام أكبر. يتوفر استخدام مجاني بعد تسجيل الدخول."
    },
    category: "audio", url: "https://podcast.adobe.com/enhance", mark: "A", accent: "notion",
    tags: { en: ["Audio enhancement", "Speech cleanup", "Noise reduction", "Echo removal", "Voice clarity", "Podcast", "Free tier"], ar: ["تحسين الصوت", "تنقية الكلام", "إزالة الضوضاء", "إزالة الصدى", "وضوح الصوت", "بودكاست", "خطة مجانية"] }
  },
  {
    id: 40, name: "Auphonic", englishName: "Auphonic — AI Audio Post Production",
    description: {
      en: "An AI audio post-production service for podcasts, interviews, lectures, audiobooks, and video. It reduces noise and reverb, balances loudness between speakers, music, and speech, applies filtering and speech enhancement, repairs some clipping and codec artifacts, and normalizes output to platform loudness targets. It also supports multitrack mixing, automatic ducking, and removing silence or filler words. Includes 2 hours of free processing per month; paid usage is available.",
      ar: "خدمة معالجة صوتية بالذكاء الاصطناعي للبودكاست والمقابلات والمحاضرات والكتب الصوتية والفيديو. تقلل الضوضاء والصدى، وتوازن مستوى الصوت بين المتحدثين والموسيقى والكلام، وتطبق الفلاتر وتحسين الكلام، وتعالج بعض حالات تشوه الصوت، وتضبط مستوى الصوت وفق معايير المنصات. تدعم أيضاً مزج عدة مسارات وخفض الموسيقى تلقائياً وإزالة الصمت والكلمات الحشو. تتضمن ساعتين مجانيتين من المعالجة شهرياً مع خطط مدفوعة."
    },
    category: "audio", url: "https://auphonic.com/", mark: "Au", accent: "notion",
    tags: { en: ["Audio enhancement", "AI audio mastering", "Noise reduction", "Reverb reduction", "Loudness normalization", "Podcast", "Multitrack", "Speech cleanup"], ar: ["تحسين الصوت", "معالجة صوتية بالذكاء الاصطناعي", "إزالة الضوضاء", "إزالة الصدى", "موازنة مستوى الصوت", "بودكاست", "مسارات متعددة", "تنقية الكلام"] }
  },

  {
    id: 41, name: "Prompt Motion", englishName: "Prompt Motion — AI Motion Graphics Prompt Library",
    description: {
      en: "A free, curated library of AI-assisted motion graphics videos paired with the prompts or reusable skills that created them. Browse product launch films, UI animations, explainers, animated charts, typography, and showreels; inspect creator credits, copy prompts, and customize briefs for your own concept, colors, and format. It is an inspiration and prompt-reference library, not a one-click video generator. Prompts and videos remain the creators' work; check each entry's attribution and usage rights before reuse.",
      ar: "مكتبة مجانية ومنتقاة لفيديوهات موشن جرافيك منشأة بمساعدة الذكاء الاصطناعي، تعرض بجانب كل فيديو الأوامر النصية أو المهارات القابلة لإعادة الاستخدام التي أنتجته. استكشف فيديوهات إطلاق المنتجات وحركات واجهات المستخدم والشروحات والرسوم البيانية المتحركة والطباعة الحركية وعروض الأعمال، مع إمكانية الاطلاع على أسماء المبدعين ونسخ الأوامر وتخصيصها لفكرتك وألوانك ومقاس الفيديو. هي مكتبة للإلهام ومراجع الأوامر وليست مولداً للفيديو بضغطة واحدة. تعود الفيديوهات والأوامر لأصحابها؛ راجع نسب العمل وحقوق الاستخدام قبل إعادة النشر."
    },
    category: "design", url: "https://prompt-motion.com/", mark: "PM", accent: "notion",
    tags: { en: ["Motion design", "AI prompts", "Motion graphics", "UI animation", "Product videos", "Typography", "Remotion", "Claude", "Inspiration"], ar: ["تصميم الحركة", "أوامر الذكاء الاصطناعي", "موشن جرافيك", "تحريك الواجهات", "فيديوهات المنتجات", "الطباعة الحركية", "Remotion", "Claude", "إلهام"] }
  },

  {
    id: 42, name: "FluidVoice", englishName: "FluidVoice — Private On-Device AI Dictation",
    description: {
      en: "A free, open-source, privacy-first voice dictation and meeting transcription app. Speech recognition runs locally on your device and works offline after model downloads; it types directly into the app you are using. Features include local text cleanup, custom dictionaries, audio-file transcription, speaker-labeled meeting transcripts, searchable history, and voice commands. macOS is the primary open-source release under GPLv3; Windows is in beta, iOS is in beta, Linux is early beta, and Android is in progress. Features and model availability vary by platform. Optional cloud AI providers may receive content when selected.",
      ar: "تطبيق مجاني ومفتوح المصدر للإملاء الصوتي وتحويل الاجتماعات إلى نص، مع التركيز على الخصوصية. يعمل التعرف على الكلام محلياً على جهازك دون الحاجة للإنترنت بعد تنزيل النماذج، ويكتب النص مباشرة داخل التطبيق الذي تستخدمه. يشمل تنظيف النص محلياً، وقاموساً مخصصاً، وتفريغ الملفات الصوتية، وتفريغ الاجتماعات مع تمييز المتحدثين، وسجلّاً قابلاً للبحث، وأوامر صوتية. إصدار macOS هو الإصدار الأساسي مفتوح المصدر بترخيص GPLv3؛ Windows في النسخة التجريبية وiOS تجريبي وLinux في مرحلة مبكرة، بينما Android قيد التطوير. تختلف المزايا والنماذج حسب المنصة، وقد تُرسل البيانات إلى مزود سحابي إذا اخترت استخدامه."
    },
    category: "voice", url: "https://fluidvoice.com/", sourceUrl: "https://github.com/altic-dev/FluidVoice",
    openSource: true, mark: "FV", accent: "notion",
    tags: { en: ["Voice dictation", "Speech to text", "AI transcription", "Offline", "On-device AI", "Meeting transcription", "Audio cleanup", "Privacy", "macOS", "Windows", "GPLv3"], ar: ["الإملاء الصوتي", "تحويل الكلام إلى نص", "تفريغ بالذكاء الاصطناعي", "بدون إنترنت", "ذكاء اصطناعي محلي", "تفريغ الاجتماعات", "تنقية النص", "الخصوصية", "macOS", "Windows", "GPLv3"] }
  },
];

const copy = {
  en: {
    navTools: "Explore tools", navCourses: "Courses", navAbout: "About",
    status: "Curated tools, updated regularly",
    eyebrow: "YOUR GATEWAY TO ARTIFICIAL INTELLIGENCE",
    titleFirst: "The right tool", titleSecond: "starts right here.",
    intro: "Discover AI tools that help you work smarter, learn faster, and create more. Everything you need, all in one place.",
    search: "Search tools by name or what you need...",
    selected: "curated tools", meta: "Discover. Try. Create.",
    library: "THE TOOL LIBRARY", heading: "Find your next favorite tool",
    subheading: "A growing collection of useful tools to help you get more done.",
    result: "results", all: "All tools", research: "Research & Learning", utilities: "Utilities", seo: "SEO & Marketing", video: "Video & Editing", support: "Customer Support", voice: "Voice & Transcription", audio: "Audio Enhancement",
    directory: "AI Directories", agents: "AI Agents", audio: "Audio Enhancement", productivity: "Productivity", design: "Design", writing: "Writing", coding: "Developer Tools & Coding",
    featured: "Featured", visit: "Visit tool",
    emptyTitle: "No matching tools found", emptyText: "Try another search term or choose a different category.",
    showAll: "Show all tools", bannerTitle: "Less searching. More creating.",
    bannerText: "Our goal is to help you find useful AI tools without the endless search.",
    start: "Explore tools", footer: "A simpler way to discover AI tools",
    language: "العربية", homeLabel: "AI Tools Hub home", searchLabel: "Search for a tool",
    clear: "Clear search", categoriesLabel: "Filter by category"
  },
  ar: {
    navTools: "استكشف الأدوات", navCourses: "الدورات", navAbout: "عن الدليل",
    status: "أدوات مختارة تتجدد باستمرار",
    eyebrow: "بوابتك إلى عالم الذكاء الاصطناعي",
    titleFirst: "الأداة المناسبة", titleSecond: "تبدأ من هنا.",
    intro: "اكتشف أدوات الذكاء الاصطناعي التي تساعدك على العمل والتعلّم والإبداع. كل ما تحتاجه، في مكان واحد.",
    search: "ابحث عن أداة بالاسم أو الاستخدام...",
    selected: "أدوات مختارة", meta: "اكتشف، جرّب، أنجز",
    library: "مكتبة الأدوات", heading: "اكتشف ما يمكنك إنجازه",
    subheading: "مجموعة من الأدوات المفيدة لتبدأ بها رحلتك.",
    result: "نتيجة", all: "كل الأدوات", research: "البحث والتعلّم", utilities: "أدوات مساعدة", seo: "تحسين محركات البحث", video: "الفيديو والمونتاج", support: "خدمة العملاء", voice: "الصوت والتفريغ", audio: "تحسين الصوت",
    directory: "دليل أدوات", agents: "وكلاء الذكاء الاصطناعي", audio: "تحسين الصوت", productivity: "الإنتاجية", design: "التصميم", writing: "الكتابة", coding: "البرمجة وأدوات المطورين",
    featured: "مختارة", visit: "زيارة الأداة",
    emptyTitle: "لم نعثر على أدوات مطابقة", emptyText: "جرّب كلمة بحث أخرى أو اختر تصنيفاً مختلفاً.",
    showAll: "عرض كل الأدوات", bannerTitle: "أدوات أكثر. وقت أقل في البحث.",
    bannerText: "هدفنا أن نسهّل عليك الوصول إلى الأدوات المفيدة بسرعة.",
    start: "ابدأ الاستكشاف", footer: "دليلك المبسّط لعالم أدوات الذكاء الاصطناعي",
    language: "English", homeLabel: "AI Tools Hub الصفحة الرئيسية", searchLabel: "ابحث عن أداة",
    clear: "مسح البحث", categoriesLabel: "تصفية حسب التصنيف"
  }
} as const;

const categoryIds = ["all", "research", "utilities", "seo", "video", "support", "voice", "directory", "agents", "audio", "productivity", "design", "writing", "coding"] as const;

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const t = copy[language];

  useEffect(() => {
    const saved = window.localStorage.getItem("ai-tools-language");
    if (saved === "ar" || saved === "en") setLanguage(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    window.localStorage.setItem("ai-tools-language", language);
  }, [language]);

  const filteredTools = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return tools.filter((tool) => {
      const matchesCategory = activeCategory === "all" || tool.category === activeCategory;
      const searchable = [
        tool.name, tool.englishName, tool.description.en, tool.description.ar,
        ...tool.tags.en, ...tool.tags.ar
      ].join(" ").toLowerCase();
      return matchesCategory && (!normalized || searchable.includes(normalized));
    });
  }, [query, activeCategory]);

  return (
    <main className="site-shell" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <header className="topbar">
        <a className="brand" href="#" aria-label={t.homeLabel}>
          <span className="brand-mark">✳</span><span>AI Tools <b>Hub</b></span>
        </a>
        <nav className="top-links" aria-label="Main navigation">
          <a href="#tools">{t.navTools}</a><a href="/courses">{t.navCourses}</a><a href="#about">{t.navAbout}</a>
        </nav>
        <div className="header-actions">
          <span className="top-note"><i />{t.status}</span>
          <button className="language-switch" onClick={() => setLanguage(language === "en" ? "ar" : "en")} aria-label="Switch language">
            <span>文A</span>{t.language}
          </button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
        <div className="hero-content">
          <div className="eyebrow"><span>✦</span>{t.eyebrow}</div>
          <h1>{t.titleFirst}<br /><span>{t.titleSecond}</span></h1>
          <p className="hero-copy">{t.intro}</p>
          <div className="search-wrap">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m16 16 4 4" /></svg>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.searchLabel} />
            {query && <button className="clear-search" onClick={() => setQuery("")} aria-label={t.clear}>×</button>}
            <kbd>⌕</kbd>
          </div>
          <div className="hero-meta"><span><b>{tools.length.toLocaleString(language === "ar" ? "ar-EG" : "en-US")}</b> {t.selected}</span><span className="meta-dot">•</span><span>{t.meta}</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-a" /><div className="orbit orbit-b" />
          <div className="art-core"><span>✳</span></div>
          <div className="float-card float-top"><span className="mini-icon purple">✦</span><span>{language === "en" ? "Smart tools, real impact" : "ذكاء يصنع الفرق"}</span></div>
          <div className="float-card float-bottom"><span className="mini-icon mint">⌘</span><span>{language === "en" ? "Ideas without limits" : "أفكار بلا حدود"}</span></div>
          <span className="spark spark-a">✧</span><span className="spark spark-b">✦</span>
        </div>
      </section>

      <section className="tools-section" id="tools">
        <div className="section-heading">
          <div><div className="section-kicker">{t.library}</div><h2>{t.heading}</h2><p>{t.subheading}</p></div>
          <div className="result-count"><span>{filteredTools.length}</span> {t.result}</div>
        </div>
        <div className="category-row" aria-label={t.categoriesLabel}>
          {categoryIds.map((id) => (
            <button key={id} className={activeCategory === id ? "category-chip active" : "category-chip"} onClick={() => setActiveCategory(id)}>
              {t[id]}
            </button>
          ))}
        </div>
        {filteredTools.length ? (
          <div className="tools-grid">
            {filteredTools.map((tool) => (
              <article className="tool-card" key={tool.id}>
                <div className="card-topline">
                  <div className={`tool-logo ${tool.accent}`}>{tool.mark}</div>
                  {tool.featured && <span className="featured-label"><span>✦</span> {t.featured}</span>}
                </div>
                <div className="tool-category">{t[tool.category as keyof typeof t]}</div>
                <h3>{tool.name}</h3><div className="english-name">{tool.englishName}</div>
                <p className="tool-description">{tool.description[language]}</p>
                <div className="tag-row">{tool.tags[language].map((tag) => <span key={tag}>{tag}</span>)}</div>
                <div className="tool-links">
                  <a className="visit-link" href={tool.url} target="_blank" rel="noopener noreferrer">
                    <span>{t.visit}</span><span className="external-arrow">↗</span>
                  </a>
                  {tool.sourceUrl && <a className="source-link" href={tool.sourceUrl} target="_blank" rel="noopener noreferrer">
                    <span>{language === "en" ? "View source on GitHub" : "عرض الكود على GitHub"}</span><span className="external-arrow">↗</span>
                  </a>}
                  {tool.resources && <div className="tool-resource-list">
                    <div className="resource-heading">{language === "en" ? "Explore the five libraries" : "استكشف المكتبات الخمس"}</div>
                    {tool.resources.map((resource) => <a key={resource.name} href={resource.url} target="_blank" rel="noopener noreferrer">
                      <span>{resource.name}</span><span className="external-arrow">↗</span>
                    </a>)}
                  </div>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state"><span>⌕</span><h3>{t.emptyTitle}</h3><p>{t.emptyText}</p>
            <button onClick={() => { setQuery(""); setActiveCategory("all"); }}>{t.showAll}</button>
          </div>
        )}
      </section>

      <section className="bottom-banner" id="about">
        <div className="banner-symbol">✳</div>
        <div><h2>{t.bannerTitle}</h2><p>{t.bannerText}</p></div>
        <a href="#tools">{t.start} <span>↗</span></a>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#"><span className="brand-mark">✳</span><span>AI Tools <b>Hub</b></span></a>
        <span>{t.footer}</span><span>© {new Date().getFullYear()} AI Tools Hub</span>
      </footer>
    </main>
  );
}
