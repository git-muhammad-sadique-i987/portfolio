// Everything the page says lives here, so content changes never touch layout.
// Public tier: the employer is the Ministry of Defence only, with no city, site or unit.

const WIKI = 'https://github.com/git-muhammad-sadique-i987/projects/wiki/';

export const person = {
  name: 'Muhammad Sadique',
  headline: 'Infrastructure and Network Security Engineer',
  summary:
    'I have spent more than twelve years in Ministry of Defence data centres, across the network, ' +
    'the virtualization platform and the facility that keeps both running. I harden networks, ' +
    'centralise access, remove single points of failure and migrate workloads between platforms, ' +
    'and I write up how each piece of work was done.',
  availability: 'Available for remote work and consulting engagements.',
  linkedin: 'https://www.linkedin.com/in/muhammad-sadique-i987/',
  github: 'https://github.com/git-muhammad-sadique-i987',
  wiki: WIKI + 'Welcome-to-My-GitHub-Wiki',
};

export const numbers = [
  { value: '12+', label: 'years in Ministry of Defence data centres' },
  { value: '456', label: 'edge firewalls and switches brought onto one security baseline' },
  { value: '100+', label: 'site-to-site VPNs on one clustered firewall' },
  { value: '100+', label: 'ESXi hosts running 500+ virtual servers' },
];

export const estate = {
  lead:
    'The VMware platform I operate at a Ministry of Defence data centre carries production services for a whole region. ' +
    'These figures come from that estate. Hostnames, addressing and ' +
    'configuration are left out.',
  stats: [
    { value: '100+', label: 'ESXi 6.7 and 7.0 hosts with HA and DRS' },
    { value: '500+', label: 'virtual servers in production' },
    { value: '85%+', label: 'average host utilisation, kept balanced with DRS' },
    { value: '300+', label: 'VMs moved from VLANs to NSX overlay segments' },
  ],
  points: [
    'All-flash vSAN, where RAID-1, RAID-5/6 erasure coding and FTT=0 storage policies, applied by workload criticality, reclaimed about a third of the capacity without weakening redundancy for critical systems.',
    'NSX distributed firewall micro-segmentation on the migrated workloads, so traffic between servers is filtered as tightly as traffic from outside.',
    'More than 50 vCenter and ESXi hosts brought onto the enterprise PKI by making VMCA a subordinate CA of Active Directory Certificate Services, cutting certificate renewal time by about 90%.',
    'Recovery of an application estate whose vCenter no longer existed: its network layout rebuilt from host caches, orphaned distributed switches removed, a new vCenter deployed and six or seven standalone hosts consolidated onto three.',
    'Beyond VMware: Nutanix AHV and Microsoft Hyper-V, including a weekend Nutanix to Hyper-V migration of production ERP servers for a client.',
  ],
};

export type Item = { title: string; context?: string; text: string; url: string; tags: string[] };

export const caseStudies: Item[] = [
  {
    title: 'Hardening 456 Edge Devices',
    context: 'Production, 2022 to 2024',
    text: 'One layered security baseline across Juniper, Huawei and Cisco-style devices, rolled out site by site and checked from the centre.',
    url: WIKI + 'Hardening-456-Edge-Devices-A-Layered-Security-Programme',
    tags: ['Network security', 'Juniper', 'Huawei'],
  },
  {
    title: 'One Login Path for Three Vendors',
    context: 'Production, 2022 to 2024',
    text: 'Central authentication, role-based access and command accounting with TACACS+ on RHEL 8, synchronised with Active Directory.',
    url: WIKI + 'One-Login-Path-for-Three-Vendors-Centralised-AAA-with-TACACS',
    tags: ['TACACS+', 'AAA', 'RHEL'],
  },
  {
    title: 'When One Firewall Carries Every Site',
    context: 'Production, 2022 to 2024',
    text: 'Clustering the aggregation firewall that carried more than a hundred site VPNs, and proving the DR plan in a live exercise.',
    url: WIKI + 'When-One-Firewall-Carries-Every-Site-Firewall-HA-VPN-and-DR-BCP',
    tags: ['High availability', 'IPsec VPN', 'DR'],
  },
];

export const engagements: Item[] = [
  {
    title: 'Shipping a Laravel Application to Production',
    context: 'A government client in the maritime sector. Live since 2026',
    text: 'As Deployment Engineer I run every release on a restricted VPS: a tag-based workflow, an atomic cutover with instant rollback, and runbooks for the development team.',
    url: WIKI + 'Shipping-a-Laravel-Complaint-Management-System-to-Production',
    tags: ['Linux', 'Deployment', 'Runbooks'],
  },
  {
    title: 'Nutanix AHV to Hyper-V Migration',
    context: 'A private-sector client. In production',
    text: 'Oracle Linux ERP servers moved across hypervisors by hand in one weekend with qemu-img, and three different boot failures diagnosed on the way.',
    url: WIKI + 'Nutanix-AHV-to-Hyper-V-Oracle-Linux-Migration',
    tags: ['Nutanix', 'Hyper-V', 'Linux'],
  },
  {
    title: 'Secure Remote Lab Access',
    context: 'UET Peshawar. Design and proof of concept',
    text: 'Two open-source designs for students to reach campus workstations from home, both built and tested, with a recommendation and the questions that decide it.',
    url: WIKI + 'UET-Peshawar-Secure-Remote-Lab-Access',
    tags: ['pfSense', 'OpenVPN', 'Guacamole'],
  },
];

export const current =
  'Currently advising a UK security and facilities group after a breach, from discovery workshops and an architecture review to a phased roadmap.';

export const data: Item[] = [
  {
    title: 'Power BI Dashboard for General Election 2024',
    text: 'An operational dashboard over thousands of geolocated polling stations, built on a multi-table model with incident tracking and maps.',
    url: WIKI + 'Power-BI-Dashboard-for-General-Election-2024-%28KPK-Province%29',
    tags: ['Power BI', 'Data modelling'],
  },
];

export const labs: { group: string; items: { title: string; url: string }[] }[] = [
  {
    group: 'Azure',
    items: [
      { title: 'Point-to-site VPN', url: WIKI + 'A-Step%E2%80%90by%E2%80%90Step-Guide-to-Point%E2%80%90to%E2%80%90Site-VPN' },
      { title: 'Network security groups', url: WIKI + 'Azure-Network-Security-Group-Implementation' },
      { title: 'Application Gateway and layer 7 routing', url: WIKI + 'Azure-Application-Gateway-Layer-7-Routing-for-a-Seasonal-Traffic-Spike' },
      { title: 'Hub and spoke for remote IT support', url: WIKI + 'Securing-Remote-IT-Support-in-Azure:-A-Practical-Hub-and-Spoke-Implementation' },
      { title: 'Private DNS', url: WIKI + 'Streamlining-Azure-Connectivity:-Implementing-Private-DNS-for-Big-Ben-Corporation' },
    ],
  },
  {
    group: 'AWS',
    items: [
      { title: 'Three-tier web application', url: WIKI + 'Building-Scalable-Web-Applications:-An-AWS-Three%E2%80%90Tier-Architecture-Project' },
      { title: 'CI/CD pipeline with CodePipeline', url: WIKI + 'DevOps-%E2%80%90-Complete-CICD-Pipeline-With-AWS-CodePipeline' },
      { title: 'Kubernetes backend on EKS', url: WIKI + 'Automating-Backend-Deployment:-EKS-with-Kubernetes' },
      { title: 'EC2 web server in Terraform (code)', url: 'https://github.com/git-muhammad-sadique-i987/projects/tree/main/AWS/IaC%20Project%20-%20Deploy%20of%20Webserver%20on%20EC2%20with%20Terraform' },
    ],
  },
];

export const certifications = [
  'AWS Certified Solutions Architect, Associate',
  'Microsoft Azure Administrator (AZ-104)',
  'VMware Certified Professional, Network Virtualization 2024',
  'VMware Certified Specialist, vSAN',
  'Nutanix Certified Professional, Multicloud Infrastructure',
  'Nutanix Certified Professional, Unified Storage',
  'Nutanix Certified Associate',
  'Cisco Certified Network Associate (CCNA)',
  'IBM Certified Administrator, Security QRadar SIEM V7.5',
  'Data Center Certified Associate, Schneider Electric',
];

export const skills = [
  { group: 'Network security', items: 'Juniper SRX and EX, Huawei, Cisco IOS, IPsec VPN, firewall policy, Layer 2 security, TACACS+' },
  { group: 'Virtualization', items: 'VMware vSphere, vSAN and NSX, Nutanix AHV, Microsoft Hyper-V and failover clustering' },
  { group: 'Security operations', items: 'IBM QRadar, hardening baselines, NSX micro-segmentation, PKI with AD CS' },
  { group: 'Cloud and automation', items: 'AWS, Azure, Terraform, Docker, Kubernetes, Git, Bash, Python' },
  { group: 'Data centre facilities', items: 'Generators and AMF controllers, ATS, UPS, precision cooling, fire suppression, power quality' },
];
