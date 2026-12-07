// `layers`: the five layers of a connected product, for the signal-chain figure on the IoT service page.
// `practices`: the three things Ramora builds, for the home page stack.
export const layers = [
  {
    id: 'sensor',
    name: 'Sensor',
    title: 'We start at the physical signal.',
    body: 'Pressure, temperature, position, proximity. We choose the sensor, design the front end around it, and characterise what it actually reports before any software depends on it.',
    tags: ['Pressure', 'Temperature', 'RTK GNSS', 'UHF RFID', 'Ultrasonic'],
    href: '/services/hardware-design/',
    link: 'Hardware design',
  },
  {
    id: 'firmware',
    name: 'Firmware',
    title: 'Firmware that sleeps most of its life.',
    body: 'Embedded C and C++ on Nordic and ST microcontrollers: drivers, sampling, packing, storage, and the power states between them. Updatable over the air, so a fix does not need a recall.',
    tags: ['nRF52', 'nRF9160', 'STM32', 'Embedded C / C++', 'RTOS', 'OTA updates'],
    href: '/services/firmware/',
    link: 'Firmware',
  },
  {
    id: 'radio',
    name: 'Radio',
    title: 'The right radio for the range and the battery.',
    body: 'Bluetooth Low Energy to a phone, LTE-M to a tower, LoRaWAN across a site. We design the link itself (packet format, intervals, retries) around how the device is really used.',
    tags: ['Bluetooth LE 5', 'LTE-M / NB-IoT', 'LoRaWAN', 'GSM'],
    href: '/services/bluetooth-le/',
    link: 'Bluetooth LE',
  },
  {
    id: 'app',
    name: 'App',
    title: 'The app is half of the device.',
    body: 'Pairing, reconnecting in the background, syncing stored readings, updating firmware. The phone side is written by the same team as the firmware, against the same packet definitions.',
    tags: ['iOS', 'Android', 'Flutter'],
    href: '/services/mobile-apps/',
    link: 'App development',
  },
  {
    id: 'cloud',
    name: 'Cloud',
    title: 'From one device to a fleet.',
    body: 'Ingestion, storage, alerts, and a dashboard people can use: provisioning, live telemetry, history and export, running on your own cloud account.',
    tags: ['AWS IoT Core', 'PostgreSQL', 'Python', 'React'],
    href: '/services/web-dashboards/',
    link: 'Web development',
  },
];

export const practices = [
  {
    id: 'software',
    name: 'Software',
    title: 'Web and mobile products people use every day.',
    body: 'Web platforms, dashboards and portals, and iOS and Android apps. Designed against real data volumes, on a foundation that keeps growing without a rewrite.',
    tags: ['React', 'Next.js', 'Node.js', 'Python', 'iOS', 'Android', 'Flutter'],
    links: [
      { href: '/services/web-dashboards/', label: 'Web development' },
      { href: '/services/mobile-apps/', label: 'App development' },
    ],
  },
  {
    id: 'ai',
    name: 'AI',
    title: 'AI inside the product, not bolted on.',
    body: 'Assistants and search grounded in your own documents, and automation that stops and asks when it is unsure. Sized so it is fast and cheap enough to be used.',
    tags: ['LLM APIs', 'Embeddings', 'RAG', 'Agents', 'Evaluation'],
    links: [
      { href: '/services/ai-integration/', label: 'AI integration' },
      { href: '/services/ai-solutions/', label: 'AI solutions' },
    ],
  },
  {
    id: 'hardware',
    name: 'Hardware',
    title: 'Devices, from the board to the radio.',
    body: 'Circuit boards designed with the firmware and the enclosure in mind, embedded C on Nordic and ST microcontrollers, and Bluetooth LE, LTE-M or LoRaWAN links sized to the battery.',
    tags: ['nRF52', 'STM32', 'Embedded C / C++', 'Bluetooth LE 5', 'LTE-M / NB-IoT', 'LoRaWAN'],
    links: [
      { href: '/services/firmware/', label: 'Firmware' },
      { href: '/services/bluetooth-le/', label: 'Bluetooth LE' },
      { href: '/services/iot-systems/', label: 'IoT systems' },
      { href: '/services/hardware-design/', label: 'Hardware design' },
    ],
  },
];
