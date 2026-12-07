// One entry per service page. The copy describes the engineering problems at each
// layer; it makes no claims about results. "tags" should list only what Ramora has shipped.
//
// "side" splits the business into software that stands alone (web, apps, AI) and the
// device side (firmware, Bluetooth, IoT, hardware). The site is not an IoT shop: it
// builds software products, AI-powered solutions and connected devices.
export interface Service {
  slug: string;
  name: string;
  claim: string;
  /** For <title> and meta description. */
  seoTitle: string;
  seoDescription: string;
  intro: string;
  problems: { name: string; text: string }[];
  capabilities: string[];
  tags: string[];
  /** Work entries (by id) that used this layer. */
  related: string[];
  // ---- Fields below are used by the services pages only. ----
  /** Which half of the business: software that stands alone, or the device side. */
  side: 'software' | 'device';
  /** One SVG path in a 96x48 box, drawn as a line icon. */
  icon: string;
  /** Opening picture on the service page. */
  hero: { src: string; alt: string };
  /** Illustration on the services index tile. */
  tile: { src: string; alt: string };
  deliverables: { title: string; text: string; image: string; alt: string }[];
  why: { title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  process: { title: string; text: string }[];
}

export const services: Service[] = [
  // ------------------------------------------------------------------ software
  {
    slug: 'web-dashboards',
    name: 'Web development',
    claim: 'Websites, web apps and portals that ship — not just dashboards.',
    seoTitle: 'Web Development, Web Apps and Portals | Ramora',
    seoDescription:
      'React, Next.js, Node and Python web development: marketing sites, customer portals, admin tools and live telemetry dashboards. One team, from design to deployment.',
    intro:
      'Most of the products we build end in a browser: a portal your customers log into, a dashboard your team runs the business on, or a public site that has to feel like the company. All of them need the same thing — load fast, work on a phone, and not break when the data grows.',
    problems: [
      { name: 'It has to feel fast', text: 'A dashboard is judged on how quickly it answers. Live data, large tables and maps have to stay smooth without being rewritten every time a value changes.' },
      { name: 'More than one person', text: 'Accounts, roles and permissions. A customer should never see another customer’s data, and the admin should see it all.' },
      { name: 'Real data, not mock data', text: 'The thing that looks fine with ten rows falls apart with a hundred thousand. Pagination, indexes and queries are designed against the real volume.' },
      { name: 'It keeps growing', text: 'A marketing page and an application are different problems. We keep the foundation so adding a section or a feature does not mean a rewrite.' },
    ],
    capabilities: ['Marketing and company websites', 'Customer portals and self-service apps', 'Admin and operations tools', 'Live telemetry and analytics dashboards', 'APIs and integrations', 'Accessibility, SEO and performance'],
    tags: ['React', 'Next.js', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    related: ['asset-tracker', 'geofence', 'gear-accountability'],
    side: 'software',
    icon: 'M6 6h84v36H6zM6 14h84M14 34l14-10 12 6 16-14 12 8 14-8',
    hero: { src: '/img/hero-web.webp', alt: 'Browser window showing a live dashboard' },
    tile: { src: '/img/hero-web1.webp', alt: 'Web application interface' },
    deliverables: [
      { title: 'Design', text: 'Information architecture, interface and the interaction states nobody sees until they need them.', image: '/img/deliverables/web-design.webp', alt: 'Web design' },
      { title: 'Frontend', text: 'Responsive React and TypeScript, built against real components, not a screenshot.', image: '/img/deliverables/web-frontend.webp', alt: 'Frontend development' },
      { title: 'Backend', text: 'APIs, auth, queues and jobs that hold up under real traffic.', image: '/img/deliverables/web-backend.webp', alt: 'Backend development' },
      { title: 'Ship and run', text: 'Deployment, monitoring and security, so the launch is not the end of the work.', image: '/img/deliverables/web-devops.webp', alt: 'Deployment and operations' },
    ],
    why: [
      { title: 'One team, start to launch', text: 'Design, frontend and backend in the same room, so the interface is not thrown over a wall to be built.' },
      { title: 'We ship, we do not hand off', text: 'Deployment, monitoring and the first month of fixes are part of the job.' },
    ],
    stack: [
      { group: 'Frontend', items: ['React', 'Next.js', 'Vue', 'TypeScript'] },
      { group: 'Backend', items: ['Node.js', 'Python', 'Laravel'] },
      { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
      { group: 'Infra', items: ['AWS', 'Docker', 'Cloudflare'] },
    ],
    process: [
      { title: 'Scope the product', text: 'Who it is for, what it has to do, and what success looks like. Signed before design starts.' },
      { title: 'Build the foundation', text: 'The data model, routing and design system first — the parts that are expensive to change later.' },
      { title: 'Ship in slices', text: 'A working slice every week or two, on a preview link you can open.' },
      { title: 'Harden and launch', text: 'Accessibility, performance and security audits, then deploy.' },
    ],
  },
  {
    slug: 'mobile-apps',
    name: 'App development',
    claim: 'iOS and Android apps that stand on their own — or talk to your device.',
    seoTitle: 'Mobile App Development, iOS and Android | Ramora',
    seoDescription:
      'Native iOS and Android and Flutter app development: consumer and business apps, with a specialty in apps that talk to hardware over Bluetooth.',
    intro:
      'A mobile app is how most of your users meet your product. We build apps that are fast, honest about their state and survive the App Store review — whether they stand on their own or talk to a device you also build.',
    problems: [
      { name: 'The review rules', text: 'App Store and Play Store review is a moving target. Permissions, privacy, entitlements and store listing are handled from the first build.' },
      { name: 'Background work', text: 'Phones restrict what an app can do when it is not on screen. Reliable sync depends on working within those rules, per platform.' },
      { name: 'Two platforms, one budget', text: 'Native where the platform matters, cross-platform where it saves money without costing reliability. We will tell you which is which for your product.' },
      { name: 'Release', text: 'Store submission, review requirements, and updates that keep older devices working.' },
    ],
    capabilities: ['Consumer and business apps', 'Native iOS and Android', 'Flutter and React Native', 'Offline storage and sync', 'Bluetooth companion apps', 'Store submission and release'],
    tags: ['iOS', 'Android', 'Flutter', 'Kotlin', 'Swift', 'React Native'],
    related: ['depth-temp-logger', 'timing-system'],
    side: 'software',
    icon: 'M38 2h20a5 5 0 0 1 5 5v34a5 5 0 0 1-5 5H38a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zM41 36v-8M48 36V14M55 36V22M8 24h14M74 24h14',
    hero: { src: '/img/hero-app.webp', alt: 'Phone showing a mobile app interface' },
    tile: { src: '/img/animated/mobile-testing-cuate.webp', alt: 'People testing a mobile app' },
    deliverables: [
      { title: 'Native iOS', text: 'Swift and SwiftUI, following Apple’s interface guidelines and review rules.', image: '/img/deliverables/app-native.webp', alt: 'Native iOS app' },
      { title: 'Native Android', text: 'Kotlin and Jetpack Compose, tested across the devices your users actually have.', image: '/img/deliverables/app-native.webp', alt: 'Native Android app' },
      { title: 'Cross-platform', text: 'Flutter or React Native where one codebase is the right call for your budget.', image: '/img/deliverables/app-crossplatform.webp', alt: 'Cross-platform app' },
      { title: 'Release', text: 'Notifications, payments and store submission, right through to launch.', image: '/img/deliverables/app-notifications.webp', alt: 'App release' },
    ],
    why: [
      { title: 'Apps that also talk to hardware', text: 'When your app connects to a device, both ends are designed together — setup, sync and updates included.' },
      { title: 'Honest about state', text: 'Loading, offline, out-of-range, error: the interface tells the user what is actually happening.' },
    ],
    stack: [
      { group: 'iOS', items: ['Swift', 'SwiftUI', 'UIKit'] },
      { group: 'Android', items: ['Kotlin', 'Jetpack Compose', 'Java'] },
      { group: 'Cross-platform', items: ['Flutter', 'React Native', 'Expo'] },
      { group: 'Backend', items: ['Firebase', 'Node.js', 'REST / GraphQL'] },
    ],
    process: [
      { title: 'Define the flow', text: 'The few screens that matter, wireframed and tested before any code.' },
      { title: 'Build the core', text: 'Navigation, state, data and the platform plumbing that is hard to retrofit.' },
      { title: 'Test on devices', text: 'Real phones, real networks and real interruptions, not just an emulator.' },
      { title: 'Ship to the store', text: 'Review preparation, release and the fixes that follow the first feedback.' },
    ],
  },
  {
    slug: 'ai-integration',
    name: 'AI integration',
    claim: 'Bringing AI into the product you already have.',
    seoTitle: 'AI Integration into Existing Applications | Ramora',
    seoDescription:
      'Add AI to an existing app or workflow: assistants, semantic search, summaries and anomaly detection, using your data and the models that suit it.',
    intro:
      'The fastest way to get value from AI is usually not a new product — it is an existing product with a boring, repetitive job in it. We add AI to what you already have: search that understands meaning, an assistant that answers from your own data, or a system that flags what is abnormal.',
    problems: [
      { name: 'Your data, not everyone’s', text: 'A model is only useful if it knows your domain. Retrieval over your own documents, with the security and access rules you already have.' },
      { name: 'Hallucination is a cost', text: 'In a support bot a wrong answer is an incident. Grounding, citations and a fallback when the model is not sure keep it honest.' },
      { name: 'Cost and latency', text: 'A feature that takes ten seconds or costs a dollar a query will not be used. We size the model, cache and route to fit the job.' },
      { name: 'It must fit in', text: 'AI is a feature inside your product, not a bolt-on. It has to respect your auth, your roles and your design language.' },
    ],
    capabilities: ['AI assistants and copilots on your data', 'Semantic search over your documents', 'Summaries, classification and extraction', 'Anomaly detection in your data', 'Guardrails, evaluation and fallbacks', 'Existing-app integration'],
    tags: ['LLM APIs', 'Embeddings', 'RAG', 'Python', 'Evaluation'],
    related: [],
    side: 'software',
    icon: 'M6 24h10l6-14 8 28 8-22 6 8h20M64 18a8 8 0 1 0 0 16a8 8 0 1 0 0-16',
    hero: { src: '/img/animated/artificial-intelligence-pana.webp', alt: 'AI integration illustration' },
    tile: { src: '/img/animated/chat-bot-amico.webp', alt: 'AI assistant illustration' },
    deliverables: [
      { title: 'Retrieval', text: 'Chunking, embeddings and a vector store over your own documents.', image: '/img/deliverables/saas-api.webp', alt: 'Retrieval and API' },
      { title: 'The model', text: 'The right model for the job, sized for cost, latency and accuracy.', image: '/img/deliverables/saas-analytics.webp', alt: 'Model selection' },
      { title: 'Integration', text: 'Wired into your auth, roles and existing product, not beside them.', image: '/img/deliverables/saas-admin.webp', alt: 'Integration' },
      { title: 'Evaluation', text: 'A test set and a way to measure it, so changes do not quietly regress.', image: '/img/deliverables/saas-analytics.webp', alt: 'Evaluation' },
    ],
    why: [
      { title: 'AI inside your product', text: 'Not a chatbot bolted on the side. It uses your data, your permissions and your rules.' },
      { title: 'Measured, not hoped for', text: 'An evaluation set and latency/cost budget, agreed before we build.' },
    ],
    stack: [
      { group: 'Models', items: ['OpenAI', 'Anthropic', 'Open-weight LLMs'] },
      { group: 'Retrieval', items: ['pgvector', 'Pinecone', 'Qdrant'] },
      { group: 'Orchestration', items: ['Python', 'LangChain', 'FastAPI'] },
      { group: 'Data', items: ['PostgreSQL', 'S3', 'DuckDB'] },
    ],
    process: [
      { title: 'Pick the job', text: 'One repetitive task with a clear cost of getting it wrong.' },
      { title: 'Prove it', text: 'A thin prototype on real data, measured against the baseline.' },
      { title: 'Build it in', text: 'The feature inside the product, with guardrails and fallbacks.' },
      { title: 'Keep it honest', text: 'Evaluation runs and cost monitoring after launch.' },
    ],
  },
  {
    slug: 'ai-solutions',
    name: 'AI solutions',
    claim: 'AI-powered applications, automation and agents that do real work.',
    seoTitle: 'AI-Powered Applications and Automation | Ramora',
    seoDescription:
      'Build AI-powered products and automation: intelligent assistants, document pipelines, agents and decision tools for business teams.',
    intro:
      'Sometimes AI is the product. We build applications where AI is the core — not a feature — and automation where AI removes a job a person was doing badly. The rule is the same: it has to be cheaper, faster or more reliable than what is there today, and it has to be measurable.',
    problems: [
      { name: 'It has to earn its place', text: 'An AI feature that saves a few minutes but needs constant babysitting is not a win. We agree on the metric before we build.' },
      { name: 'Agents that do not drift', text: 'Multi-step automation has to stop when it is unsure, not guess. Boundaries, tools and a human check where it matters.' },
      { name: 'Long-running work', text: 'A pipeline that processes a hundred documents is not a single request. Queues, progress and resumability are designed in.' },
      { name: 'Trust', text: 'People will not use a tool they cannot check. Every claim is traceable to a source.' },
    ],
    capabilities: ['AI-powered applications', 'Document and data pipelines', 'Business automation', 'AI agents and multi-step workflows', 'Decision and analysis tools', 'Prototype to production'],
    tags: ['LLM APIs', 'Python', 'Agents', 'Automation', 'RAG'],
    related: [],
    side: 'software',
    icon: 'M28 22h20a8 8 0 0 1 8 8v6a8 8 0 0 1-8 8H28a8 8 0 0 1-8-8v-6a8 8 0 0 1 8-8zM38 14v-6M34 4h8M30 32h2M44 32h2M20 30h-8a4 4 0 0 1 0-8h10M60 30h8a4 4 0 0 0 0-8H58',
    hero: { src: '/img/animated/developer-activity-bro.webp', alt: 'AI-powered application illustration' },
    tile: { src: '/img/animated/artificial-intelligence-pana.webp', alt: 'AI application illustration' },
    deliverables: [
      { title: 'The product', text: 'An application where AI is the core, designed and built end to end.', image: '/img/deliverables/saas-multitenancy.webp', alt: 'AI product' },
      { title: 'Automation', text: 'Pipelines and agents that take over a repetitive, well-defined process.', image: '/img/deliverables/saas-billing.webp', alt: 'Automation' },
      { title: 'Data', text: 'Ingestion, cleaning and the sources the system reasons over.', image: '/img/deliverables/saas-analytics.webp', alt: 'Data pipeline' },
      { title: 'Reliability', text: 'Queues, retries, monitoring and a fallback when the model fails.', image: '/img/deliverables/saas-api.webp', alt: 'Reliability' },
    ],
    why: [
      { title: 'Built to be measured', text: 'We agree what success means — time saved, cost cut, accuracy — before writing code.' },
      { title: 'Prototype to production', text: 'A working prototype early, then the hard part: making it reliable and affordable.' },
    ],
    stack: [
      { group: 'App', items: ['Python', 'TypeScript', 'React'] },
      { group: 'Agents', items: ['LangChain', 'Tool calling', 'Workflows'] },
      { group: 'Models', items: ['OpenAI', 'Anthropic', 'Open-weight LLMs'] },
      { group: 'Data', items: ['PostgreSQL', 'S3', 'Redis'] },
    ],
    process: [
      { title: 'Find the job', text: 'The process with the clearest cost and the least ambiguity.' },
      { title: 'Prototype', text: 'A working end-to-end slice, even if slow, to prove the value.' },
      { title: 'Make it reliable', text: 'Guardrails, retries, evaluation and a human-in-the-loop where it matters.' },
      { title: 'Run and improve', text: 'Measure, then tune the model and the prompts against real use.' },
    ],
  },

  // -------------------------------------------------------------------- device
  {
    slug: 'firmware',
    name: 'Firmware',
    claim: 'Embedded software that sleeps most of its life and wakes up correct.',
    seoTitle: 'Embedded Firmware Development Services | Ramora',
    seoDescription:
      'Firmware for Nordic nRF52, nRF9160 and STM32: drivers, low-power design, RTOS, bootloaders and over-the-air updates, written alongside the hardware and the app.',
    intro:
      'Most of a battery-powered device’s life is spent asleep. Firmware decides how deep that sleep is, how fast the device wakes, and whether it is still correct after a year in the field without anyone touching it.',
    problems: [
      { name: 'Power', text: 'A device that draws a few microamps too many in sleep loses months of battery life. We budget current per state and measure it on the bench, not in a spreadsheet.' },
      { name: 'Updates in the field', text: 'An over-the-air update that fails halfway must leave a working device. That means a bootloader with a fallback image, and testing the failure cases on purpose.' },
      { name: 'Time and memory', text: 'Interrupts, buffers and stacks on a microcontroller with kilobytes of RAM. The bugs here are rare, timing-dependent and expensive, so the design has to rule them out.' },
      { name: 'The second board revision', text: 'Hardware changes. Drivers and board definitions are kept separate from product logic so a new revision is a small change, not a rewrite.' },
    ],
    capabilities: ['Board bring-up and drivers', 'Low-power design and current measurement', 'RTOS-based and bare-metal firmware', 'Bootloaders and over-the-air update', 'Sensor sampling, filtering and on-device storage', 'Production test firmware'],
    tags: ['nRF52', 'nRF9160', 'STM32', 'Embedded C / C++', 'RTOS', 'OTA'],
    related: ['asset-beacon', 'diver-safety', 'rtk-positioning'],
    side: 'device',
    icon: 'M2 38h22l3-28 3 28h30l3-28 3 28h28',
    hero: { src: '/img/hero-firmware.webp', alt: 'Circuit board with a microcontroller' },
    tile: { src: '/img/animated/firmware-pana.webp', alt: 'Engineer flashing firmware to a board' },
    deliverables: [
      { title: 'Drivers', text: 'Board bring-up and peripheral drivers, written against the datasheet.', image: '/img/deliverables/firmware-drivers.webp', alt: 'Driver development' },
      { title: 'Low power', text: 'Sleep states and current budgeting, measured on the bench.', image: '/img/deliverables/firmware-embedded.webp', alt: 'Low-power design' },
      { title: 'RTOS', text: 'Scheduling, memory and the task structure the application runs on.', image: '/img/deliverables/firmware-rtos.webp', alt: 'RTOS firmware' },
      { title: 'Over-the-air', text: 'Bootloaders and update that never leave a dead device.', image: '/img/deliverables/firmware-ota.webp', alt: 'OTA updates' },
    ],
    why: [
      { title: 'Datasheet first', text: 'We read the datasheet before we write a line, and test on the board, not only in a simulator.' },
      { title: 'Power is designed, not hoped for', text: 'Every state has a current budget, and we prove it with a meter.' },
    ],
    stack: [
      { group: 'MCUs', items: ['nRF52', 'nRF9160', 'STM32', 'ESP32'] },
      { group: 'Language', items: ['C', 'C++', 'Rust'] },
      { group: 'RTOS', items: ['FreeRTOS', 'Zephyr', 'bare-metal'] },
      { group: 'Tooling', items: ['Segger', 'Nordic SDK', 'CMake'] },
    ],
    process: [
      { title: 'Read the datasheet', text: 'Peripherals, errata and reference designs, before a single line of code.' },
      { title: 'Bring up the board', text: 'Clock, memory, and the first blink of the LED on real hardware.' },
      { title: 'Build the layers', text: 'Drivers and board layer separate from product logic, so a revision is cheap.' },
      { title: 'Measure and ship', text: 'Current per state, memory headroom, and the update path tested.' },
    ],
  },
  {
    slug: 'bluetooth-le',
    name: 'Bluetooth LE',
    claim: 'The link between device and phone, designed from both ends.',
    seoTitle: 'Bluetooth LE Device and App Development | Ramora',
    seoDescription:
      'BLE peripherals and the iOS and Android apps that talk to them: GATT design, pairing, background reconnection, firmware update over Bluetooth and power budgets, by one team.',
    intro:
      'Bluetooth products usually fail at the seam between the device and the phone: pairing that works on one handset and not another, a connection that never comes back, an update that stalls at 80%. We write both sides, so the seam is ours to get right.',
    problems: [
      { name: 'Pairing and bonding', text: 'What the user sees in the first thirty seconds. Behaviour differs across iOS and Android versions and handset makers, and has to be tested on real phones.' },
      { name: 'Reconnection', text: 'The app is in the background, the phone was out of range, the user force-quit. Each case behaves differently on each platform and needs its own handling.' },
      { name: 'Firmware update over Bluetooth', text: 'Slow links, interrupted transfers, and a device that must never be left unusable. Packet size, connection interval and resume logic all matter.' },
      { name: 'Battery', text: 'Advertising interval, connection interval and transmit power set the battery life. They are design decisions, made with a current meter.' },
      { name: 'Data model', text: 'A GATT profile that both firmware and app agree on, versioned so old apps and new devices keep working together.' },
    ],
    capabilities: ['Custom GATT profile design', 'Pairing, bonding and security', 'Background sync and reconnection on iOS and Android', 'Firmware update over Bluetooth', 'Beacons and advertising-only devices', 'Power budgeting'],
    tags: ['Bluetooth LE 5', 'nRF52', 'iOS', 'Android', 'Flutter'],
    related: ['depth-temp-logger', 'asset-beacon', 'timing-system'],
    side: 'device',
    icon: 'M4 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0M24 14a14 14 0 0 1 0 20M36 8a22 22 0 0 1 0 32M48 2a30 30 0 0 1 0 44M80 24a4 4 0 1 0 8 0a4 4 0 1 0-8 0',
    hero: { src: '/img/hero-ble.webp', alt: 'Bluetooth LE link between a device and a phone' },
    tile: { src: '/img/hero-ble.webp', alt: 'People and devices connected over a wireless network' },
    deliverables: [
      { title: 'GATT design', text: 'The data model both sides agree on, versioned for the future.', image: '/img/deliverables/ble-gatt.webp', alt: 'GATT profile design' },
      { title: 'Security', text: 'Pairing, bonding and encryption that survive an audit.', image: '/img/deliverables/ble-security.webp', alt: 'BLE security' },
      { title: 'Power', text: 'Advertising and connection intervals set against a measured budget.', image: '/img/deliverables/ble-power.webp', alt: 'BLE power' },
      { title: 'Both ends', text: 'The device and the phone app, designed together so the seam holds.', image: '/img/deliverables/ble-mobile.webp', alt: 'Device and app' },
    ],
    why: [
      { title: 'One team owns the seam', text: 'We write the device and the app, so the link is not someone else’s problem.' },
      { title: 'Tested on real phones', text: 'Not one handset. The pairing and reconnection cases that break products.' },
    ],
    stack: [
      { group: 'Silicon', items: ['nRF52', 'nRF5340', 'ESP32-C3'] },
      { group: 'Device side', items: ['Nordic SDK', 'Zephyr', 'GATT'] },
      { group: 'Phone side', items: ['Core Bluetooth', 'Kotlin', 'Flutter'] },
      { group: 'Testing', items: ['nRF Sniffer', 'Real devices', 'Current meter'] },
    ],
    process: [
      { title: 'Agree the profile', text: 'The GATT services and characteristics, written down before code.' },
      { title: 'Build the device side', text: 'Advertising, connection and the update mechanism, on hardware.' },
      { title: 'Build the app side', text: 'Discovery, pairing, sync and reconnection, on real phones.' },
      { title: 'Tune together', text: 'Range, battery and reliability, measured end to end.' },
    ],
  },
  {
    slug: 'iot-systems',
    name: 'IoT systems',
    claim: 'Device, connectivity, cloud and dashboard designed as one system.',
    seoTitle: 'IoT Product Development, Device to Cloud | Ramora',
    seoDescription:
      'Sensors, connectivity (BLE, LTE-M, NB-IoT, LoRaWAN), cloud ingestion and dashboards designed as one system, so the device, the backend and the app agree.',
    intro:
      'An IoT product is several products that have to agree: a device, a radio link, a backend and something a person looks at. Each layer can work on its own and the whole can still fail. We design the message that travels through all of them first.',
    problems: [
      { name: 'Choosing the link', text: 'Bluetooth, cellular LTE-M or NB-IoT, LoRaWAN: range, power, data cost and coverage pull in different directions. The choice is made against where the device will actually be.' },
      { name: 'Losing the link', text: 'Devices go out of coverage. Readings are stored and sent later, in order, without duplicates.' },
      { name: 'A fleet, not a device', text: 'Provisioning, identity, remote configuration and update for hundreds of units, without visiting any of them.' },
      { name: 'Position', text: 'GNSS, geofences checked on the device, and centimetre-level RTK where the application needs it.' },
    ],
    capabilities: ['Connectivity selection and link design', 'Store-and-forward and offline behaviour', 'Device provisioning and fleet management', 'Geofencing and positioning', 'Cloud ingestion, alerts and APIs', 'Dashboards and reporting'],
    tags: ['LTE-M / NB-IoT', 'LoRaWAN', 'RTK GNSS', 'AWS IoT Core', 'UHF RFID'],
    related: ['asset-tracker', 'geofence', 'gear-accountability'],
    side: 'device',
    icon: 'M4 30h14v12H4zM18 36h16M34 40l10-26 10 26M39 28h10M54 36h12M70 40a8 8 0 0 1 1-16 11 11 0 0 1 20 4 6 6 0 0 1-1 12z',
    hero: { src: '/img/hero-iot.webp', alt: 'Connected device sending data to the cloud' },
    tile: { src: '/img/hero-iot.webp', alt: 'Devices around the world linked to one cloud' },
    deliverables: [
      { title: 'The device', text: 'Sensing, power and the radio, chosen against the deployment.', image: '/img/deliverables/iot-device.webp', alt: 'IoT device' },
      { title: 'The cloud', text: 'Ingestion, storage, identity and device management.', image: '/img/deliverables/iot-cloud.webp', alt: 'IoT cloud' },
      { title: 'The app', text: 'The mobile app people use to set up and read the product.', image: '/img/deliverables/iot-mobile.webp', alt: 'IoT mobile app' },
      { title: 'The dashboard', text: 'Where the fleet is watched and acted on.', image: '/img/deliverables/iot-analytics.webp', alt: 'IoT dashboard' },
    ],
    why: [
      { title: 'The message first', text: 'We design what travels between device, cloud and app before any of it is built.' },
      { title: 'Fleet, not a gadget', text: 'Provisioning, updates and support for hundreds of units you will never visit.' },
    ],
    stack: [
      { group: 'Connectivity', items: ['LTE-M / NB-IoT', 'LoRaWAN', 'BLE', 'UHF RFID'] },
      { group: 'Cloud', items: ['AWS IoT Core', 'Azure IoT', 'MQTT'] },
      { group: 'Position', items: ['GNSS', 'RTK', 'Geofencing'] },
      { group: 'Apps', items: ['React', 'Flutter', 'Node.js'] },
    ],
    process: [
      { title: 'Design the message', text: 'The data model that crosses every layer, agreed first.' },
      { title: 'Pick the link', text: 'Range, power and cost, tested where the device will actually live.' },
      { title: 'Build and provision', text: 'Device, cloud and dashboard, with fleet identity from day one.' },
      { title: 'Field-test the fleet', text: 'Real sites, real networks, and the fixes they reveal.' },
    ],
  },
  {
    slug: 'hardware-design',
    name: 'Hardware design',
    claim: 'Boards designed with the firmware and the enclosure in mind.',
    seoTitle: 'Hardware and PCB Design for Connected Devices | Ramora',
    seoDescription:
      'Schematic capture, PCB layout, RF and power design and prototypes for battery-powered and sealed devices, designed alongside the firmware.',
    intro:
      'A board is the hardest part of a product to change late. We design it together with the firmware that will run on it and the enclosure it has to fit, so the constraints meet at the start and not at the first prototype.',
    problems: [
      { name: 'Size', text: 'Small devices leave no room for a second attempt. Component choice, antenna placement and battery are decided together.' },
      { name: 'Water and pressure', text: 'Sealed devices cannot have a connector for every job. Charging, data offload and testing need a plan that survives the enclosure.' },
      { name: 'Radio performance', text: 'An antenna next to a battery and a metal case behaves differently from the reference design. It is tuned on the real assembly.' },
      { name: 'Building more than one', text: 'A prototype that cannot be assembled and tested in volume is not finished. Test points and assembly are considered from the first layout.' },
    ],
    capabilities: ['Schematic capture and PCB layout', 'Sensor front ends', 'Power and battery design', 'Antenna integration', 'Prototype builds and bring-up', 'Design files ready for your manufacturer'],
    tags: ['Altium', 'Custom PCB', 'Pressure sensors', 'Ultrasonic'],
    related: ['diver-safety', 'asset-beacon', 'oxygen-indicator'],
    side: 'device',
    icon: 'M34 12h28v24H34zM34 18H16V6M34 30H10M62 18h20v24M62 30h14M42 12V4M54 36v8',
    hero: { src: '/img/hardware-design-development-1-dpxk7o.webp', alt: 'Printed circuit board being designed' },
    tile: { src: '/img/hero-firmware.webp', alt: 'Engineer and robot arm assembling hardware' },
    deliverables: [
      { title: 'Schematic', text: 'Component choice and circuit design, with the firmware in mind.', image: '/img/deliverables/iot-device.webp', alt: 'Schematic capture' },
      { title: 'PCB layout', text: 'Placement and routing, with the antenna and the enclosure considered.', image: '/img/deliverables/iot-device.webp', alt: 'PCB layout' },
      { title: 'Power and battery', text: 'The supply the firmware sleeps on, designed and measured.', image: '/img/deliverables/firmware-embedded.webp', alt: 'Power design' },
      { title: 'Bring-up', text: 'Prototypes assembled, tested and ready for your manufacturer.', image: '/img/deliverables/firmware-drivers.webp', alt: 'Board bring-up' },
    ],
    why: [
      { title: 'Hardware and firmware together', text: 'The board is designed with the code it will run, so the two never fight.' },
      { title: 'Ready for volume', text: 'Test points, assembly and tolerances considered from the first layout.' },
    ],
    stack: [
      { group: 'EDA', items: ['Altium', 'KiCad', 'Eagle'] },
      { group: 'Power', items: ['Battery design', 'LDO / DC-DC', 'Fuel gauge'] },
      { group: 'Sensors', items: ['Pressure', 'Ultrasonic', 'IMU', 'Temperature'] },
      { group: 'Radio', items: ['BLE', 'LTE-M', 'GNSS'] },
    ],
    process: [
      { title: 'Define constraints', text: 'Size, power, environment and the enclosure it has to fit.' },
      { title: 'Schematic and layout', text: 'The design, with the firmware and RF constraints in the loop.' },
      { title: 'Prototype and bring-up', text: 'Build a few, test the radios and the power, fix what shows up.' },
      { title: 'Hand off to manufacturing', text: 'Files, BOM and test plan ready for your manufacturer.' },
    ],
  },
];
