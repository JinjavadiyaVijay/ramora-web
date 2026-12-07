// Roles you can hire, shared by the role tabs and the team builder form.
// `short` is the badge drawn on a team avatar; `slugs` are the ?role= values the old site linked with.
export interface Role {
  id: string;
  name: string;
  short: string;
  logo?: string;
  stack: string[];
  points: string[];
  slugs?: string[];
}
export interface Group {
  id: string;
  name: string;
  hue: string;
  art: string;
  artAlt: string;
  intro: string;
  roles: Role[];
}

export const groups: Group[] = [
  {
    id: 'embedded',
    name: 'Embedded & IoT',
    hue: '#ff6a1f',
    art: '/img/animated/firmware-pana.webp',
    artAlt: 'Illustration of an engineer flashing firmware to a board',
    intro: 'Engineers who read a datasheet before they write a line, and test on the board, not only in a simulator.',
    roles: [
      {
        id: 'firmware',
        name: 'Firmware engineer',
        short: 'FW',
        logo: '/img/logos/c.webp',
        stack: ['C / C++', 'STM32', 'ESP32', 'nRF52', 'FreeRTOS'],
        points: ['Drivers, sensors and power budgets for battery devices', 'Over-the-air updates and bootloaders'],
        slugs: ['firmware', 'arduino'],
      },
      {
        id: 'ble',
        name: 'Bluetooth LE engineer',
        short: 'BLE',
        logo: '/img/logos/ble.webp',
        stack: ['GATT design', 'Pairing & bonding', 'Nordic SDK', 'Core Bluetooth'],
        points: ['Both ends of the link: the device and the phone', 'Connection tuning for range and battery life'],
      },
      {
        id: 'iot',
        name: 'IoT engineer',
        short: 'IoT',
        logo: '/img/logos/mqti.webp',
        stack: ['MQTT', 'LoRaWAN', 'Gateways', 'Raspberry Pi'],
        points: ['Gets device data to the cloud and commands back', 'Edge scripts and gateway software'],
        slugs: ['iotypython'],
      },
    ],
  },
  {
    id: 'mobile',
    name: 'Mobile',
    hue: '#7c8cff',
    art: '/img/animated/mobile-testing-cuate.webp',
    artAlt: 'Illustration of people testing an app on a large phone',
    intro: 'App developers who have shipped apps that talk to hardware, and who know the store review rules.',
    roles: [
      {
        id: 'android',
        name: 'Android developer',
        short: 'AND',
        logo: '/img/logos/android-logo-android-icon-free-free-vector.webp',
        stack: ['Kotlin', 'Java', 'Jetpack Compose', 'Coroutines'],
        points: ['Background services, notifications and Bluetooth on many devices', 'Play Store policies and permissions'],
        slugs: ['android'],
      },
      {
        id: 'ios',
        name: 'iOS developer',
        short: 'iOS',
        logo: '/img/logos/swift.webp',
        stack: ['Swift', 'SwiftUI', 'UIKit', 'Core Bluetooth'],
        points: ['Native apps that follow Apple’s interface guidelines', 'App Store review, entitlements and privacy'],
        slugs: ['ios'],
      },
      {
        id: 'flutter',
        name: 'Flutter developer',
        short: 'FL',
        logo: '/img/logos/flutter.webp',
        stack: ['Dart', 'Flutter', 'Platform channels', 'Firebase'],
        points: ['One codebase for Android and iOS', 'Native plugins where Flutter alone is not enough'],
        slugs: ['flutter'],
      },
      {
        id: 'react-native',
        name: 'React Native developer',
        short: 'RN',
        logo: '/img/logos/222-2224799-react-native-development-react-native-logo-png.webp',
        stack: ['TypeScript', 'React Native', 'Expo', 'Native modules'],
        points: ['Shares logic with your React web app', 'Native modules for Bluetooth and sensors'],
      },
    ],
  },
  {
    id: 'web',
    name: 'Web & back end',
    hue: '#3ec7a0',
    art: '/img/animated/programming-amico.webp',
    artAlt: 'Illustration of a developer working at a desk with code on screen',
    intro: 'Dashboards, APIs and admin tools: the web side of a connected product, or a web product on its own.',
    roles: [
      {
        id: 'react',
        name: 'React developer',
        short: 'RE',
        logo: '/img/logos/react-js.webp',
        stack: ['React', 'Next.js', 'TypeScript', 'React Query'],
        points: ['Live dashboards for device and sensor data', 'Component libraries your team can keep building on'],
        slugs: ['react'],
      },
      {
        id: 'angular',
        name: 'Angular developer',
        short: 'NG',
        logo: '/img/logos/angular.webp',
        stack: ['Angular', 'TypeScript', 'RxJS', 'NgRx'],
        points: ['Large single-page apps with strict structure', 'Admin and operations tools'],
        slugs: ['angular'],
      },
      {
        id: 'vue',
        name: 'Vue developer',
        short: 'VUE',
        stack: ['Vue 3', 'Nuxt', 'Pinia', 'Vite'],
        points: ['Light interfaces for device management', 'Fast to change as requirements move'],
        slugs: ['vue'],
      },
      {
        id: 'node',
        name: 'Node.js developer',
        short: 'NODE',
        logo: '/img/logos/web-development-icon-vector.webp',
        stack: ['Node.js', 'NestJS', 'Express', 'WebSockets'],
        points: ['Real-time APIs that devices and apps share', 'PostgreSQL, MongoDB and Redis'],
        slugs: ['node', 'nodejs'],
      },
      {
        id: 'python',
        name: 'Python developer',
        short: 'PY',
        logo: '/img/logos/python.webp',
        stack: ['Python', 'Django', 'FastAPI', 'Pandas'],
        points: ['APIs and data processing for sensor streams', 'Scripts that test devices on the bench'],
        slugs: ['python'],
      },
      {
        id: 'laravel',
        name: 'Laravel developer',
        short: 'LV',
        stack: ['PHP', 'Laravel', 'MySQL', 'Queues'],
        points: ['Back ends and admin panels', 'Maintains and extends existing PHP products'],
        slugs: ['laravel'],
      },
    ],
  },
  {
    id: 'ai',
    name: 'AI integration',
    hue: '#e8c547',
    art: '/img/animated/artificial-intelligence-pana.webp',
    artAlt: 'Illustration of a robot beside floating interface panels',
    intro: 'Adds AI features to an app or a device product, using your data and the models that suit it.',
    roles: [
      {
        id: 'ai',
        name: 'AI integration engineer',
        short: 'AI',
        stack: ['Python', 'LLM APIs', 'Embeddings', 'Anomaly detection'],
        points: ['Assistants, search and summaries inside your app', 'Flags unusual readings in device data'],
      },
    ],
  },
];

export const allRoles = groups.flatMap((g) => g.roles.map((r) => ({ ...r, group: g.id, hue: g.hue })));
