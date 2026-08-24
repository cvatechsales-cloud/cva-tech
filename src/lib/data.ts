export const challenges = [
  {
    code: "BUILD",
    title: "I need something built",
    body: "Websites, applications, custom software and more.",
  },
  {
    code: "AUTO",
    title: "I need something automated",
    body: "Automation, AI, RPA, integrations and reporting.",
  },
  {
    code: "FIX",
    title: "My IT needs fixing",
    body: "Infrastructure, cloud, networks, Microsoft 365 and more.",
  },
  {
    code: "SEC",
    title: "I need better security",
    body: "Cybersecurity, identity, access and endpoint protection.",
  },
  {
    code: "MON",
    title: "I need to monitor something",
    body: "IoT, sensors, dashboards, machine monitoring and data.",
  },
  {
    code: "MNG",
    title: "I need someone to manage IT",
    body: "Managed IT, helpdesk, monitoring, backup and support.",
  },
  {
    code: "???",
    title: "I have no idea what I need",
    body: "That's okay. Tell us what's happening and we'll guide you.",
    friendly: true,
  },
];

export const solutions = [
  {
    key: "build",
    label: "BUILD",
    headline: "Turn ideas into software.",
    intro:
      "Whatever runs your business day-to-day — a customer-facing website, an internal tool, a mobile app — we design and build it around how your team actually works, not around a generic template.",
    items: [
      "Websites",
      "Web applications",
      "Mobile applications",
      "Custom software",
      "APIs & integrations",
      "Dashboards & internal tools",
    ],
    itemsDetailed: [
      { name: "Websites", blurb: "Marketing sites, booking sites, portals — built fast, built to be edited without a developer." },
      { name: "Web applications", blurb: "Customer portals, booking systems, internal tools that replace spreadsheets and email chains." },
      { name: "Mobile applications", blurb: "iOS and Android apps for staff or customers, built with shared codebases to keep cost down." },
      { name: "Custom software", blurb: "Purpose-built systems for the parts of your business off-the-shelf tools don't cover." },
      { name: "APIs & integrations", blurb: "Connecting the tools you already use so data stops living in silos." },
      { name: "Dashboards & internal tools", blurb: "A single screen that shows your team what's actually happening, pulled from wherever the data lives." },
    ],
    useCases: [
      "A retailer needed a booking system their front desk could actually use — we shipped one in six weeks.",
      "A logistics team was tracking deliveries in a shared spreadsheet — we built them a live dashboard instead.",
    ],
    cta: "Explore Build",
  },
  {
    key: "automate",
    label: "AUTOMATE",
    headline: "Make your business run smarter.",
    intro:
      "If your team spends hours a week on work a computer could do — copying data between systems, chasing approvals, generating reports — that's automation territory. We find the manual steps and remove them.",
    items: [
      "Business process automation",
      "AI workflows",
      "RPA",
      "Document & email automation",
      "Data processing",
      "Reporting",
    ],
    itemsDetailed: [
      { name: "Business process automation", blurb: "Mapping a manual workflow and rebuilding it so it runs itself." },
      { name: "AI workflows", blurb: "Using AI where it genuinely saves time — drafting, summarising, classifying — with a human still checking the output." },
      { name: "RPA", blurb: "Scripted automation for repetitive tasks across systems that don't talk to each other natively." },
      { name: "Document & email automation", blurb: "Extracting data from invoices, forms and inboxes instead of retyping it." },
      { name: "Data processing", blurb: "Cleaning, merging and moving data between systems on a schedule, not by hand." },
      { name: "Reporting", blurb: "Recurring reports that build themselves from live data instead of a Friday-afternoon spreadsheet scramble." },
    ],
    useCases: [
      "Invoice processing that took 8 hours a week now takes 30 minutes, with an approval step still in the loop.",
    ],
    cta: "Explore Automation",
  },
  {
    key: "connect",
    label: "CONNECT",
    headline: "Bring your technology together.",
    intro:
      "Cloud, email, file storage, networking, remote access — these should work together quietly in the background. We set them up properly once so you're not fighting them later.",
    items: [
      "Cloud",
      "Microsoft 365",
      "Networking & servers",
      "Domains & hosting",
      "Identity & access",
      "Remote working",
    ],
    itemsDetailed: [
      { name: "Cloud", blurb: "Moving workloads to cloud infrastructure that scales with you, sized for what you actually need." },
      { name: "Microsoft 365", blurb: "Setup, migration and management of email, files and collaboration tools." },
      { name: "Networking & servers", blurb: "Office and remote networking that's secure and doesn't fall over during a client call." },
      { name: "Domains & hosting", blurb: "Registration, DNS and hosting handled properly, with someone who understands it when it breaks." },
      { name: "Identity & access", blurb: "Making sure the right people have the right access — and nobody else does." },
      { name: "Remote working", blurb: "Secure setups for teams that aren't all in one office." },
    ],
    useCases: [
      "A growing team moved off shared personal accounts onto managed Microsoft 365 with proper access control.",
    ],
    cta: "Explore Connect",
  },
  {
    key: "manage",
    label: "MANAGE",
    headline: "You run the business. We manage the technology.",
    intro:
      "Ongoing IT shouldn't depend on whoever's free to answer the phone. We provide the monitoring, support and upkeep that keeps things running before they become a problem.",
    items: [
      "Managed IT & helpdesk",
      "Infrastructure monitoring",
      "Backup",
      "Endpoint management",
      "Cloud management",
      "Security management",
    ],
    itemsDetailed: [
      { name: "Managed IT & helpdesk", blurb: "A real point of contact for IT issues, with response times you can rely on." },
      { name: "Infrastructure monitoring", blurb: "Watching servers, networks and cloud resources so issues get caught before they cause downtime." },
      { name: "Backup", blurb: "Automated, tested backups — because a backup you haven't tested isn't a backup." },
      { name: "Endpoint management", blurb: "Keeping laptops and devices patched, secure and consistently configured." },
      { name: "Cloud management", blurb: "Ongoing management of cloud accounts, costs and configuration." },
      { name: "Security management", blurb: "Day-to-day oversight of the security tools protecting your business." },
    ],
    useCases: [
      "An SME with no internal IT team now has monitoring, backup and a helpdesk they can actually call.",
    ],
    cta: "Explore Managed IT",
  },
  {
    key: "iot",
    label: "IoT & SMART TECH",
    headline: "Connect the physical world.",
    intro:
      "When you need visibility into equipment, environments or processes that aren't naturally digital, we build the sensors, connectivity and dashboards that make it visible.",
    items: [
      "IoT devices & sensors",
      "Edge computing",
      "Machine monitoring",
      "Smart offices",
      "Environmental monitoring",
      "Custom hardware/software",
    ],
    itemsDetailed: [
      { name: "IoT devices & sensors", blurb: "Hardware selection and deployment for the data you actually need to capture." },
      { name: "Edge computing", blurb: "Processing data close to where it's generated when latency or bandwidth matters." },
      { name: "Machine monitoring", blurb: "Real-time visibility into equipment status, uptime and performance." },
      { name: "Smart offices", blurb: "Connected building systems — access, climate, occupancy — tied into one view." },
      { name: "Environmental monitoring", blurb: "Temperature, humidity and other conditions tracked automatically, with alerts." },
      { name: "Custom hardware/software", blurb: "Where an off-the-shelf device doesn't exist, we build the combination that does the job." },
    ],
    useCases: [
      "A production line with no real-time visibility now has sensor-fed dashboards the floor manager checks daily.",
    ],
    cta: "Explore IoT",
  },
];

export const conversations = [
  "I need to automate my invoices.",
  "I want an app.",
  "My employees need secure remote access.",
  "I want to monitor my machines.",
  "My IT is a mess.",
  "I don't know what I need.",
];
