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
  availability: 'Available for remote work and consulting engagements',
  linkedin: 'https://www.linkedin.com/in/muhammad-sadique-i987/',
  upwork: 'https://www.upwork.com/freelancers/~0139e15da62158ee43',
  github: 'https://github.com/git-muhammad-sadique-i987',
  wiki: WIKI + 'Welcome-to-My-GitHub-Wiki',
};

export const numbers = [
  { value: '12+', label: 'years in Ministry of Defence data centres' },
  { value: '456', label: 'edge firewalls and switches brought onto one security baseline' },
  { value: '100+', label: 'site-to-site VPNs on one clustered firewall' },
  { value: '3', label: 'firewall and switch vendors under one security baseline' },
];

export type Item = { title: string; context?: string; text: string; url: string; tags: string[] };

export const caseStudies: Item[] = [
  {
    title: 'Hardening 456 Edge Devices',
    context: 'Production case study',
    text: 'One layered security baseline across Juniper, Huawei and Cisco-style devices, rolled out site by site and checked from the centre.',
    url: WIKI + 'Hardening-456-Edge-Devices-A-Layered-Security-Programme',
    tags: ['Network security', 'Juniper', 'Huawei'],
  },
  {
    title: 'One Login Path for Three Vendors',
    context: 'Production case study',
    text: 'Central authentication, role-based access and command accounting with TACACS+ across Juniper, Huawei and IOS-style devices.',
    url: WIKI + 'One-Login-Path-for-Three-Vendors-Centralised-AAA-with-TACACS',
    tags: ['TACACS+', 'AAA', 'Linux'],
  },
  {
    title: 'When One Firewall Carries Every Site',
    context: 'Production case study',
    text: 'Clustering the aggregation firewall that carried more than a hundred site VPNs, and proving the DR plan in a live exercise.',
    url: WIKI + 'When-One-Firewall-Carries-Every-Site-Firewall-HA-VPN-and-DR-BCP',
    tags: ['High availability', 'IPsec VPN', 'DR'],
  },
  {
    title: 'HVAC Cooling Fault that took The Entire Data Centre Down',
    context: 'Production case study',
    text: 'Every running cooling unit failed at the same moment. The cause was an AVR (Automatic Voltage Regulator) set about 10 volts too low. Generator running hours fell 73 percent in the year after the fix.',
    url: WIKI + 'HVAC-Cooling-Fault-that-took-The-Entire-Data-Centre-Down',
    tags: ['Root cause analysis', 'Power quality', 'Cooling'],
  },
];

export const engagements: Item[] = [
  {
    title: 'Shipping a Laravel Application to Production',
    context: 'A public-sector client. Live since 2026',
    text: 'As Deployment Engineer I run every release on a restricted server: a tag-based workflow, an atomic cutover with instant rollback, and runbooks for the development team.',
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
