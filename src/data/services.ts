// One entry per service page. The copy describes the engineering problems at each
// layer; it makes no claims about results. "tags" should list only what Ramora has shipped.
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
}

export const services: Service[] = [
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
  },
  {
    slug: 'mobile-apps',
    name: 'Mobile apps',
    claim: 'iOS and Android apps, with a specialty in apps that talk to hardware.',
    seoTitle: 'BLE Companion and Mobile App Development | Ramora',
    seoDescription:
      'Native iOS and Android and Flutter apps, with a specialty in Bluetooth companion apps: pairing, sync, background behaviour and firmware updates.',
    intro:
      'For a connected product the app is half of the device: it is where setup happens, where data is read, and where firmware updates come from. We also build apps that stand on their own, with the same care for the parts users never see.',
    problems: [
      { name: 'Hardware in the loop', text: 'An app that talks to a device has states a normal app does not: out of range, mid-sync, updating. The interface has to be honest about each one.' },
      { name: 'Background work', text: 'Phones restrict what an app can do when it is not on screen. Reliable sync depends on working within those rules, per platform.' },
      { name: 'Two platforms', text: 'Native where the platform matters, cross-platform where it saves you money without costing reliability. We will tell you which is which for your product.' },
      { name: 'Release', text: 'App Store and Play Store submission, review requirements, and updates that keep older devices working.' },
    ],
    capabilities: ['Bluetooth companion apps', 'Native iOS and Android', 'Flutter cross-platform apps', 'Offline storage and sync', 'Firmware update from the app', 'Store submission and release'],
    tags: ['iOS', 'Android', 'Flutter', 'Kotlin', 'Bluetooth LE'],
    related: ['depth-temp-logger', 'timing-system'],
  },
  {
    slug: 'web-dashboards',
    name: 'Web dashboards',
    claim: 'Where the data ends up, and where people act on it.',
    seoTitle: 'IoT Web Dashboards and Device Management Apps | Ramora',
    seoDescription:
      'Web apps for device fleets and products: live telemetry, alerts, maps, provisioning, user roles and exports, built on your cloud account.',
    intro:
      'Data nobody can read is not worth collecting. The dashboard is where a fleet manager, a safety officer or a customer actually uses the product, so it gets the same engineering attention as the device.',
    problems: [
      { name: 'Live and historical', text: 'What is happening now, and what happened last month, are different queries with different costs. Both have to feel instant.' },
      { name: 'Maps', text: 'Positions, routes and geofences for many assets at once, without the page grinding to a halt.' },
      { name: 'Who sees what', text: 'Accounts, roles and tenants, so one customer never sees another’s devices.' },
      { name: 'Getting data out', text: 'Exports and APIs, because the dashboard is rarely the last place the data needs to go.' },
    ],
    capabilities: ['Telemetry dashboards', 'Maps, routes and geofences', 'Alerts and notifications', 'User roles and multi-tenant accounts', 'APIs and integrations', 'Web applications and portals'],
    tags: ['React', 'Node.js', 'Python', 'PostgreSQL', 'AWS'],
    related: ['asset-tracker', 'geofence', 'gear-accountability'],
  },
];
