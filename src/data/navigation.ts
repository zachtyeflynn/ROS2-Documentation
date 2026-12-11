const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export interface NavSection {
  section: string;
  id: string;
  href: string;
  links: NavLink[];
}

export const navigation: NavSection[] = [
  {
    section: '1. Preamble',
    id: 'preamble',
    href: `${base}/preamble`,
    links: []
  },
  {
    section: '2. ROS 2 Setup',
    id: 'setup',
    href: `${base}/setup`,
    links: [
      { href: `${base}/setup#installation`,       label: '2.1 ROS 2 Installation' },
      { href: `${base}/setup#setup-environment`,  label: '2.2 Setup Development Environment' },
      { href: `${base}/setup#updating-packages`,  label: '2.3 Updating ROS 2 Packages' },
    ]
  },
  {
    section: '3. Packages & Nodes',
    id: 'packages',
    href: `${base}/packages`,
    links: [
      { href: `${base}/packages#creating-packages`,    label: '3.1 Creating Packages' },
      { href: `${base}/packages#building-packages`,    label: '3.2 Building Packages' },
      { href: `${base}/packages#creating-nodes`,       label: '3.3 Creating Nodes' },
      { href: `${base}/packages#running-nodes`,        label: '3.4 Running Nodes' },
      { href: `${base}/packages#introspecting-nodes`,  label: '3.5 Introspecting Nodes' },
    ]
  },
  {
    section: '4. Topics, Publishers & Subscribers',
    id: 'topics',
    href: `${base}/topics`,
    links: [
      { href: `${base}/topics#publishers`,    label: '4.1 Publishers' },
      { href: `${base}/topics#subscribers`,   label: '4.2 Subscribers' },
      { href: `${base}/topics#introspection`, label: '4.3 Introspecting Topics' },
    ]
  },
  {
    section: '5. Services, Servers & Clients',
    id: 'services',
    href: `${base}/services`,
    links: [
      { href: `${base}/services#servers`,       label: '5.1 Servers' },
      { href: `${base}/services#clients`,       label: '5.2 Clients' },
      { href: `${base}/services#introspection`, label: '5.3 Introspecting Services' },
    ]
  },
  {
    section: '6. Actions',
    id: 'actions',
    href: `${base}/actions`,
    links: [
      { href: `${base}/actions#action-servers`, label: '6.1 Action Servers' },
      { href: `${base}/actions#action-clients`, label: '6.2 Action Clients' },
    ]
  },
  {
    section: '7. Interfaces',
    id: 'interfaces',
    href: `${base}/interfaces`,
    links: [
      { href: `${base}/interfaces#data-types`,          label: '7.1 Common Interface & Action Data Types' },
      { href: `${base}/interfaces#interface-structure`, label: '7.2 Structure of Interfaces & Actions' },
      { href: `${base}/interfaces#using-interfaces`,    label: '7.3 Using Interfaces & Actions' },
      { href: `${base}/interfaces#storing-interfaces`,  label: '7.4 Creating Packages for Custom Interfaces & Actions' },
      { href: `${base}/interfaces#custom-messages`,     label: '7.5 Custom Message Interfaces' },
      { href: `${base}/interfaces#custom-services`,     label: '7.6 Custom Service Interfaces' },
      { href: `${base}/interfaces#custom-actions`,      label: '7.7 Custom Action Types' },
      { href: `${base}/interfaces#vscode-config`,       label: '7.8 Configuring VS Code for Custom Interfaces' },
      { href: `${base}/interfaces#introspecting`,       label: '7.9 Introspecting Interfaces' },
    ]
  },
  {
    section: '8. Parameters',
    id: 'parameters',
    href: `${base}/parameters`,
    links: [
      { href: `${base}/parameters#allowed-parameter-types`,      label: '8.1 Common Parameter Data Types' },
      { href: `${base}/parameters#defining-loading-parameters`,  label: '8.2 Defining & Using Parameters' },
      { href: `${base}/parameters#introspecting-parameters`,     label: '8.3 Introspecting Parameters' },
    ]
  },
  {
    section: '9. Launch Files',
    id: 'launch',
    href: `${base}/launch`,
    links: [
      { href: `${base}/launch#creating-launch-files`,          label: '9.1 Creating Launch Files' },
      { href: `${base}/launch#python-launch-files`,            label: '9.2 Python Launch Files' },
      { href: `${base}/launch#yaml-launch-files`,              label: '9.3 YAML Launch Files' },
      { href: `${base}/launch#xml-launch-files`,               label: '9.4 XML Launch Files' },
      { href: `${base}/launch#configuring-running-launch-files`, label: '9.5 Configuring Launch Executables' },
      { href: `${base}/launch#running-launch-scripts`,         label: '9.6 Running Launch Scripts' },
    ]
  },
  {
    section: '10. ROS Client Library',
    id: 'rcl',
    href: `${base}/rcl`,
    links: [
      { href: `${base}/rcl#logging`, label: '10.1 Log, Warning & Error Messages'},
    ]
  },
  {
    section: '11. Important C++ Functionalities & Libraries',
    id: 'functionalities',
    href: `${base}/functionalities`,
    links: [
      { href: `${base}/functionalities#eigen3`, label: '11.1 Eigen3'},
      { href: `${base}/functionalities#pinocchio`, label: '11.2 Pinocchio'},
      { href: `${base}/functionalities#thread`, label: '11.3 Thread'},
      { href: `${base}/functionalities#boost.asio`, label: '11.4 Boost.asio'},
    ]
  }
];