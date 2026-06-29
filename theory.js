const THEORY = [
  {
    id: "cloud-concepts",
    title: "Domain 1: Cloud Concepts",
    weight: "24%",
    sections: [
      {
        title: "What is Cloud Computing?",
        content: `<p>Cloud computing is the <strong>on-demand delivery</strong> of compute power, database, storage, applications, and other IT resources via the internet with <strong>pay-as-you-go pricing</strong>.</p>
<ul>
<li><strong>Traditional (Hardware):</strong> Requires space, staff, physical security, and heavy upfront capital expenditure (CapEx).</li>
<li><strong>Cloud (Software):</strong> Flexible and disposable. Change quickly, cost-effectively, and automate scaling.</li>
</ul>`
      },
      {
        title: "Cloud Service Models",
        content: `<ul>
<li><strong>IaaS (Infrastructure as a Service):</strong> Highest level of control. You manage OS, apps, data. Example: EC2.</li>
<li><strong>PaaS (Platform as a Service):</strong> AWS manages OS and runtime. You manage code and data. Example: Elastic Beanstalk.</li>
<li><strong>SaaS (Software as a Service):</strong> Complete product managed by the provider. Example: Gmail, Salesforce.</li>
</ul>`
      },
      {
        title: "Deployment Models",
        content: `<ul>
<li><strong>Cloud:</strong> Fully deployed in the cloud (created there or migrated).</li>
<li><strong>Hybrid:</strong> Connects cloud resources with on-premises infrastructure.</li>
<li><strong>On-premises (Private Cloud):</strong> Uses virtualization in your own data center.</li>
</ul>`
      },
      {
        title: "6 Advantages of Cloud Computing",
        content: `<ol>
<li><strong>Trade CapEx for OpEx:</strong> Pay only when you consume resources instead of investing heavily upfront.</li>
<li><strong>Massive economies of scale:</strong> AWS aggregates usage from hundreds of thousands of customers, achieving lower prices.</li>
<li><strong>Stop guessing capacity:</strong> Scale up and down in minutes, eliminating idle or insufficient resources.</li>
<li><strong>Increase speed and agility:</strong> New IT resources available in clicks, reducing time from weeks to minutes.</li>
<li><strong>Stop spending on data centers:</strong> Focus on customers and business, not "heavy lifting" of hardware.</li>
<li><strong>Go global in minutes:</strong> Deploy in multiple AWS Regions easily for lower latency.</li>
</ol>`,
        examTip: "Memorize these exact six headers. They appear frequently on the exam."
      },
      {
        title: "AWS Cloud Adoption Framework (CAF)",
        content: `<p><strong>Business Capabilities:</strong></p>
<ul>
<li><strong>Business Perspective:</strong> IT aligns with business needs. Stakeholders: Finance managers, budget owners.</li>
<li><strong>People Perspective:</strong> Training, staffing, organizational change. Stakeholders: HR, people managers.</li>
<li><strong>Governance Perspective:</strong> IT strategy aligns with business strategy. Stakeholders: CIO, program managers.</li>
</ul>
<p><strong>Technical Capabilities:</strong></p>
<ul>
<li><strong>Platform Perspective:</strong> IT systems and architecture. Stakeholders: CTO, solutions architects.</li>
<li><strong>Security Perspective:</strong> Security objectives (visibility, control). Stakeholders: CISO, IT security managers.</li>
<li><strong>Operations Perspective:</strong> Day-to-day business operations. Stakeholders: IT operations managers.</li>
</ul>`,
        examTip: "Questions often ask which 'Perspective' handles specific tasks."
      },
      {
        title: "Ways to Interact with AWS",
        content: `<ul>
<li><strong>AWS Management Console:</strong> Graphical interface (GUI) via the web.</li>
<li><strong>AWS CLI (Command Line Interface):</strong> Commands/scripts. Good for automation.</li>
<li><strong>AWS SDKs (Software Development Kits):</strong> Access services from code (Java, Python, etc.).</li>
</ul>`
      }
    ],
    flashcards: [
      { q: "What are the 3 cloud service models?", a: "IaaS (Infrastructure), PaaS (Platform), SaaS (Software)" },
      { q: "Name the 6 advantages of cloud computing", a: "1. Trade CapEx for OpEx\n2. Economies of scale\n3. Stop guessing capacity\n4. Speed and agility\n5. Stop spending on data centers\n6. Go global in minutes" },
      { q: "What are the 3 cloud deployment models?", a: "Cloud, Hybrid, On-premises (Private Cloud)" },
      { q: "What are the 6 CAF perspectives?", a: "Business, People, Governance (business capabilities)\nPlatform, Security, Operations (technical capabilities)" },
      { q: "What is the difference between CapEx and OpEx?", a: "CapEx = upfront payment for hardware (on-premises)\nOpEx = ongoing pay-as-you-go costs (cloud)" },
      { q: "Name 3 ways to interact with AWS", a: "1. Management Console (GUI)\n2. CLI (Command Line)\n3. SDKs (Code)" }
    ]
  },
  {
    id: "security",
    title: "Domain 2: Security & Compliance",
    weight: "30%",
    sections: [
      {
        title: "Shared Responsibility Model",
        content: `<p><strong>AWS Responsibility (Security OF the Cloud):</strong></p>
<ul>
<li>Physical security of data centers</li>
<li>Hardware, software, networking, and facilities</li>
<li>Managed services infrastructure</li>
</ul>
<p><strong>Customer Responsibility (Security IN the Cloud):</strong></p>
<ul>
<li>Guest OS updates and security patches</li>
<li>Application software</li>
<li>Firewall configuration (Security Groups)</li>
<li>Client-side data encryption</li>
<li>IAM configuration</li>
</ul>`,
        examTip: "Most frequently tested concept. 'Who configures firewall?' → Customer. 'Who secures physical data centers?' → AWS."
      },
      {
        title: "IAM (Identity and Access Management)",
        content: `<p>IAM is a <strong>global service</strong> (applies across all Regions).</p>
<ul>
<li><strong>IAM User:</strong> Represents a person or application that interacts with AWS.</li>
<li><strong>Root User:</strong> First identity with complete access. Never use for daily tasks. Enable MFA!</li>
<li><strong>IAM Group:</strong> Collection of users. Assign permissions to the group.</li>
<li><strong>IAM Role:</strong> Identity with temporary security credentials. No long-term passwords/keys. Used by services (e.g., EC2 accessing S3).</li>
<li><strong>IAM Policy:</strong> JSON document defining permissions (Allow/Deny). Attached to users, groups, or roles.</li>
</ul>
<p><strong>Best Practices:</strong></p>
<ul>
<li><strong>Principle of Least Privilege:</strong> Grant only minimum required permissions.</li>
<li><strong>MFA (Multi-Factor Authentication):</strong> Adds token requirement on top of password.</li>
<li>Never hardcode credentials.</li>
</ul>`,
        examTip: "IAM is the MOST TESTED TOPIC. Know the difference between User, Group, Role, and Policy."
      },
      {
        title: "AWS Organizations & SCPs",
        content: `<ul>
<li><strong>AWS Organizations:</strong> Central management of multiple AWS accounts.</li>
<li><strong>Service Control Policies (SCPs):</strong> Centrally control permissions for member accounts.</li>
<li>If an SCP denies an action, even the root user of the member account cannot perform it.</li>
</ul>`
      },
      {
        title: "Compliance: AWS Artifact",
        content: `<p><strong>AWS Artifact:</strong> On-demand access to AWS security and compliance reports (ISO, PCI DSS, SOC).</p>
<p>Use Case: When an auditor asks for proof of AWS compliance.</p>`
      },
      {
        title: "DDoS Protection & Web Security",
        content: `<ul>
<li><strong>AWS Shield Standard:</strong> Free. Automatically protects all customers against common DDoS attacks.</li>
<li><strong>AWS Shield Advanced:</strong> Paid. 24/7 DDoS Response Team (DRT), cost protection against spikes.</li>
<li><strong>AWS WAF:</strong> Web Application Firewall. Rules to allow/deny traffic based on IP addresses or attack patterns (SQL injection, XSS).</li>
</ul>`,
        examTip: "WAF ≠ DDoS protection. DDoS → Shield. SQL injection → WAF."
      },
      {
        title: "Encryption & Key Management",
        content: `<ul>
<li><strong>Encryption at Rest:</strong> Data stored (S3, EBS).</li>
<li><strong>Encryption in Transit:</strong> Data moving (HTTPS).</li>
<li><strong>AWS KMS (Key Management Service):</strong> Create and manage cryptographic keys.</li>
</ul>`
      },
      {
        title: "Threat Detection & Auditing",
        content: `<ul>
<li><strong>Amazon GuardDuty:</strong> Intelligent threat detection. Analyzes CloudTrail, VPC Flow Logs, DNS logs.</li>
<li><strong>Amazon Inspector:</strong> Automated security assessments for EC2 instances (vulnerabilities, deviations).</li>
<li><strong>AWS CloudTrail:</strong> Records API calls (who did what, when). Audit trail.</li>
<li><strong>AWS Config:</strong> Tracks resource configuration changes over time (compliance).</li>
</ul>`,
        examTip: "CloudTrail = API logging (who did what). Config = compliance (resource configuration). GuardDuty = threat detection."
      }
    ],
    flashcards: [
      { q: "What is AWS responsible for in the Shared Responsibility Model?", a: "Security OF the Cloud: physical infrastructure, hardware, networking, managed services software" },
      { q: "What is the customer responsible for?", a: "Security IN the Cloud: data, OS patches, firewall/Security Groups, IAM, encryption" },
      { q: "What is an IAM Role vs IAM User?", a: "Role: temporary credentials, no password/keys, assumed by services/users\nUser: long-term credentials (password/access keys)" },
      { q: "Shield Standard vs Shield Advanced?", a: "Standard: free, automatic DDoS protection\nAdvanced: paid, 24/7 DRT, cost protection, sophisticated attacks" },
      { q: "CloudTrail vs CloudWatch vs Config?", a: "CloudTrail: API call logging (who did what)\nCloudWatch: metrics/alarms (CPU, RAM)\nConfig: resource configuration tracking (compliance)" },
      { q: "What is AWS Artifact?", a: "On-demand access to compliance reports (ISO, PCI DSS, SOC)" },
      { q: "What is the Principle of Least Privilege?", a: "Grant only the minimum permissions required to perform a specific task" },
      { q: "GuardDuty vs Inspector?", a: "GuardDuty: intelligent threat detection (analyzes logs)\nInspector: automated vulnerability assessments for EC2" }
    ]
  },
  {
    id: "technology",
    title: "Domain 3: Cloud Technology & Services",
    weight: "34%",
    sections: [
      {
        title: "AWS Global Infrastructure",
        content: `<ul>
<li><strong>Region:</strong> Physical geographical location with multiple AZs. Isolated from each other.</li>
<li><strong>Availability Zone (AZ):</strong> One or more data centers with redundant power/networking. Connected via low-latency links.</li>
<li><strong>Edge Location:</strong> Used by CloudFront (CDN). More Edge Locations than Regions.</li>
</ul>
<p><strong>4 Factors to Choose a Region:</strong></p>
<ol>
<li>Data Governance & Legal Requirements</li>
<li>Proximity to Customers (Latency)</li>
<li>Services Available in the Region</li>
<li>Pricing (varies by Region)</li>
</ol>`,
        examTip: "High Availability = multiple AZs. Disaster Recovery = multiple Regions."
      },
      {
        title: "Compute Services",
        content: `<ul>
<li><strong>Amazon EC2:</strong> Virtual servers (IaaS). Full control over OS.</li>
<li><strong>AWS Lambda:</strong> Serverless. Event-driven, pay per execution (milliseconds). Max 15 min runtime.</li>
<li><strong>Amazon ECS:</strong> Container management (Docker).</li>
<li><strong>Amazon EKS:</strong> Managed Kubernetes.</li>
<li><strong>AWS Fargate:</strong> Serverless compute for containers. No server management.</li>
<li><strong>AWS Elastic Beanstalk:</strong> PaaS. Deploy apps without managing infrastructure.</li>
</ul>`
      },
      {
        title: "EC2 Pricing Models",
        content: `<ul>
<li><strong>On-Demand:</strong> Pay by hour/second. No commitment. For short-term, irregular workloads.</li>
<li><strong>Savings Plans:</strong> 1-3 year commitment to consistent usage. Up to 72% savings.</li>
<li><strong>Reserved Instances:</strong> 1-3 year commitment to specific config. Standard or Convertible.</li>
<li><strong>Spot Instances:</strong> Unused capacity. Up to 90% discount. AWS can terminate with 2-min warning. For fault-tolerant tasks.</li>
<li><strong>Dedicated Hosts:</strong> Physical servers for you. For compliance/licensing requirements.</li>
</ul>`,
        examTip: "Cheapest interrupted workload → Spot. Steady-state → Reserved. Flexible commitment → Savings Plans. BYOL licensing → Dedicated Host."
      },
      {
        title: "Storage Services",
        content: `<ul>
<li><strong>Amazon S3:</strong> Object storage. 11 nines durability. Static websites, backups, media files.</li>
<li><strong>Amazon EBS:</strong> Block storage for EC2. Persistent. Single AZ. Snapshots for backup.</li>
<li><strong>Amazon EFS:</strong> File storage. Shared across multiple EC2 instances. Multi-AZ.</li>
<li><strong>EC2 Instance Store:</strong> Ephemeral. Data lost when instance stops!</li>
<li><strong>S3 Glacier:</strong> Archive storage. Cheapest, slow retrieval.</li>
<li><strong>AWS Snowball:</strong> Physical device to migrate petabytes of data.</li>
</ul>
<p><strong>S3 Storage Classes:</strong></p>
<ul>
<li>S3 Standard: Frequent access</li>
<li>S3 Standard-IA: Infrequent access, lower cost</li>
<li>S3 One Zone-IA: Single AZ, even cheaper</li>
<li>S3 Intelligent-Tiering: Auto-moves data based on access patterns</li>
<li>S3 Glacier Instant/Flexible/Deep Archive: Archive tiers</li>
</ul>`,
        examTip: "EBS = single EC2 instance, single AZ. EFS = multiple EC2 instances, multi-AZ. Instance Store = data lost on stop."
      },
      {
        title: "Database Services",
        content: `<ul>
<li><strong>Amazon RDS:</strong> Managed relational DB. Supports Aurora, PostgreSQL, MySQL, MariaDB, Oracle, SQL Server.</li>
<li><strong>Amazon Aurora:</strong> Cloud-native relational DB. 5x faster than MySQL, 3x faster than PostgreSQL. Replicates 6 copies across 3 AZs.</li>
<li><strong>Amazon DynamoDB:</strong> Serverless NoSQL key-value DB. Single-digit millisecond latency.</li>
<li><strong>Amazon Redshift:</strong> Data warehousing (petabyte-scale analytics/BI).</li>
<li><strong>Amazon ElastiCache:</strong> In-memory caching (Redis/Memcached).</li>
<li><strong>Amazon Neptune:</strong> Graph database (social networks, relationships).</li>
<li><strong>AWS DMS:</strong> Database Migration Service. Source DB stays operational during migration.</li>
</ul>`,
        examTip: "OLAP (analytics) → Redshift. OLTP (transactions) → RDS/Aurora. Key-value/serverless → DynamoDB. Graph → Neptune."
      },
      {
        title: "Networking",
        content: `<ul>
<li><strong>Amazon VPC:</strong> Logically isolated network section. Contains subnets, route tables, gateways.</li>
<li><strong>Public Subnet:</strong> Internet access (web servers). <strong>Private Subnet:</strong> No internet (databases).</li>
<li><strong>Internet Gateway:</strong> Door to the internet.</li>
<li><strong>Security Groups:</strong> Instance-level firewall (stateful, allow only).</li>
<li><strong>Network ACLs:</strong> Subnet-level firewall (stateless, allow and deny).</li>
<li><strong>Amazon Route 53:</strong> DNS service. Domain registration and routing.</li>
<li><strong>Amazon CloudFront:</strong> CDN. Caches content at Edge Locations.</li>
<li><strong>AWS Direct Connect:</strong> Dedicated physical connection to AWS (no internet).</li>
<li><strong>VPC Peering:</strong> Private connection between two VPCs.</li>
</ul>`,
        examTip: "Security Group = EC2 firewall. Network ACL = Subnet firewall. Route 53 = DNS. CloudFront = CDN."
      },
      {
        title: "Monitoring & Management",
        content: `<ul>
<li><strong>Amazon CloudWatch:</strong> Metrics, alarms, dashboards. Monitor CPU, RAM, etc.</li>
<li><strong>AWS CloudTrail:</strong> API call audit log. Who did what and when.</li>
<li><strong>AWS Trusted Advisor:</strong> Best practice recommendations in 5 categories: Cost, Performance, Security, Fault Tolerance, Service Limits.</li>
<li><strong>AWS CloudFormation:</strong> Infrastructure as Code (IaC). Templates to provision resources.</li>
<li><strong>AWS Systems Manager:</strong> Centrally manage servers (on-prem + cloud). Patch, configure, run commands.</li>
</ul>`,
        examTip: "Trusted Advisor warns about service limits (not CloudWatch or Budgets)."
      },
      {
        title: "Scaling & Load Balancing",
        content: `<ul>
<li><strong>Elastic Load Balancing (ELB):</strong> Distributes traffic across targets. Regional construct.</li>
<li><strong>ALB:</strong> HTTP/HTTPS (Layer 7). Microservices, path-based routing.</li>
<li><strong>NLB:</strong> TCP/UDP (Layer 4). Ultra-high performance.</li>
<li><strong>EC2 Auto Scaling:</strong> Add/remove instances based on demand.</li>
<li>ASG parameters: Minimum, Maximum, Desired capacity.</li>
</ul>`,
        examTip: "Path-based routing → ALB. The flow: CloudWatch alarm → Auto Scaling → ELB distributes traffic."
      },
      {
        title: "Messaging & Decoupling",
        content: `<ul>
<li><strong>Amazon SQS:</strong> Queue service. Pull-based. Decouples components. Prevents data loss.</li>
<li><strong>Amazon SNS:</strong> Notification service. Push-based (Pub/Sub). Sends to email, SMS, Lambda.</li>
<li><strong>Amazon MQ:</strong> Managed message broker for migrating existing brokers to AWS.</li>
</ul>`
      }
    ],
    flashcards: [
      { q: "Region vs AZ vs Edge Location?", a: "Region: geographical location with multiple AZs\nAZ: one or more data centers\nEdge Location: CloudFront CDN endpoints" },
      { q: "EC2 vs Lambda vs Fargate?", a: "EC2: virtual servers (full control)\nLambda: serverless functions (event-driven, max 15 min)\nFargate: serverless containers" },
      { q: "S3 vs EBS vs EFS vs Instance Store?", a: "S3: object storage (files/backups)\nEBS: block storage for single EC2 (persistent, 1 AZ)\nEFS: shared file system (multi-EC2, multi-AZ)\nInstance Store: ephemeral (data lost on stop)" },
      { q: "RDS vs DynamoDB vs Redshift?", a: "RDS: managed SQL (relational, OLTP)\nDynamoDB: serverless NoSQL key-value\nRedshift: data warehouse (OLAP, analytics)" },
      { q: "Security Group vs Network ACL?", a: "Security Group: instance-level, stateful, allow only\nNetwork ACL: subnet-level, stateless, allow and deny" },
      { q: "SQS vs SNS?", a: "SQS: queue, pull-based, decouple components\nSNS: notifications, push-based, pub/sub (email/SMS)" },
      { q: "CloudWatch vs CloudTrail vs Trusted Advisor?", a: "CloudWatch: metrics/alarms (CPU, RAM)\nCloudTrail: API audit log (who did what)\nTrusted Advisor: best practice checks (cost, security, limits)" },
      { q: "ALB vs NLB?", a: "ALB: HTTP/HTTPS Layer 7, path-based routing, microservices\nNLB: TCP/UDP Layer 4, ultra-high performance" },
      { q: "Direct Connect vs VPN?", a: "Direct Connect: dedicated physical connection (no internet)\nVPN: encrypted connection over public internet" },
      { q: "What is Aurora?", a: "Cloud-native relational DB\n5x faster than MySQL, 3x faster than PostgreSQL\n6 copies across 3 AZs" }
    ]
  },
  {
    id: "billing",
    title: "Domain 4: Billing, Pricing & Support",
    weight: "12%",
    sections: [
      {
        title: "AWS Pricing Fundamentals",
        content: `<p><strong>3 Drivers of Cost:</strong></p>
<ul>
<li><strong>Compute:</strong> Per hour/second (EC2, Lambda).</li>
<li><strong>Storage:</strong> Per GB (S3, EBS).</li>
<li><strong>Outbound Data Transfer:</strong> Data leaving AWS is charged.</li>
</ul>
<p><strong>Free:</strong> Inbound data transfer and same-Region data transfer are typically free.</p>
<p><strong>AWS Free Tier:</strong></p>
<ul>
<li><strong>Always Free:</strong> Forever (e.g., Lambda 1M requests/month).</li>
<li><strong>12 Months Free:</strong> First year after sign-up.</li>
<li><strong>Trials:</strong> Short-term from activation.</li>
</ul>`,
        examTip: "Inbound data transfer is free. This is a common exam trap."
      },
      {
        title: "Cost Management Tools",
        content: `<ul>
<li><strong>AWS Cost Explorer:</strong> Visualize, understand, and forecast spend over time.</li>
<li><strong>AWS Budgets:</strong> Set custom budgets and receive alerts when exceeded.</li>
<li><strong>AWS Pricing Calculator:</strong> Estimate monthly bill before using services.</li>
<li><strong>AWS Cost & Usage Report (CUR):</strong> Most detailed cost data available.</li>
</ul>`,
        examTip: "'Which tool alerts you?' → Budgets. 'Which visualizes trends?' → Cost Explorer. 'Estimate before using?' → Pricing Calculator."
      },
      {
        title: "AWS Organizations & Consolidated Billing",
        content: `<ul>
<li><strong>AWS Organizations:</strong> Manage multiple accounts centrally.</li>
<li><strong>Consolidated Billing:</strong> One bill for all accounts.</li>
<li><strong>Volume Discounts:</strong> Combined usage reaches cheaper tiers faster.</li>
<li><strong>Service Control Policies (SCPs):</strong> Centralized permission control.</li>
</ul>`
      },
      {
        title: "AWS Support Plans",
        content: `<ul>
<li><strong>Basic:</strong> Free. Access to documentation, forums, Trusted Advisor (7 core checks).</li>
<li><strong>Developer:</strong> Email support during business hours. Best practice guidance.</li>
<li><strong>Business:</strong> 24/7 phone, chat, email. Full Trusted Advisor checks. Production system support.</li>
<li><strong>Enterprise On-Ramp:</strong> Pool of TAMs, concierge support team.</li>
<li><strong>Enterprise:</strong> Designated TAM, concierge, infrastructure event management. Mission-critical support.</li>
</ul>`,
        examTip: "Phone support → Business or higher. TAM → Enterprise only. 24/7 support engineers → Business."
      },
      {
        title: "Other Billing Concepts",
        content: `<ul>
<li><strong>TCO (Total Cost of Ownership):</strong> Compares on-prem vs cloud costs including hidden costs (power, cooling, staff).</li>
<li><strong>AWS Marketplace:</strong> Digital catalog of third-party software (firewalls, OS images).</li>
<li><strong>AWS Artifact:</strong> Compliance reports portal (ISO, SOC, PCI DSS).</li>
</ul>`
      }
    ],
    flashcards: [
      { q: "Name the 3 drivers of AWS cost", a: "1. Compute (per hour/second)\n2. Storage (per GB)\n3. Outbound data transfer" },
      { q: "Cost Explorer vs Budgets vs Pricing Calculator?", a: "Cost Explorer: visualize/forecast past spend\nBudgets: set alerts for spending limits\nPricing Calculator: estimate future costs" },
      { q: "Which Support plan includes a TAM?", a: "Enterprise (and Enterprise On-Ramp has a pool of TAMs)" },
      { q: "Which is the cheapest plan with phone support?", a: "Business Support" },
      { q: "What are the 3 Free Tier types?", a: "1. Always Free (forever)\n2. 12 Months Free (first year)\n3. Trials (short-term)" },
      { q: "What is consolidated billing?", a: "One bill for all accounts in AWS Organizations. Combined usage = volume discounts (cheaper tiers)." }
    ]
  }
];

const QUICK_REFERENCE = [
  { keyword: "CPU / RAM / Metrics", service: "CloudWatch" },
  { keyword: "API logging / who did what", service: "CloudTrail" },
  { keyword: "Account limits / Best practices", service: "Trusted Advisor" },
  { keyword: "Temporary access", service: "IAM Role" },
  { keyword: "Third-party software", service: "AWS Marketplace" },
  { keyword: "Compliance reports", service: "AWS Artifact" },
  { keyword: "DDoS protection", service: "AWS Shield" },
  { keyword: "SQL injection / XSS", service: "AWS WAF" },
  { keyword: "DNS / Domain registration", service: "Route 53" },
  { keyword: "CDN / Content caching", service: "CloudFront" },
  { keyword: "Serverless functions", service: "Lambda" },
  { keyword: "Serverless containers", service: "Fargate" },
  { keyword: "Object storage / Static website", service: "S3" },
  { keyword: "Block storage for EC2", service: "EBS" },
  { keyword: "Shared file system", service: "EFS" },
  { keyword: "Long-term archive", service: "S3 Glacier" },
  { keyword: "Physical data migration", service: "Snowball" },
  { keyword: "Managed SQL database", service: "RDS" },
  { keyword: "Cloud-native relational DB", service: "Aurora" },
  { keyword: "NoSQL key-value", service: "DynamoDB" },
  { keyword: "Data warehouse / OLAP", service: "Redshift" },
  { keyword: "Graph database", service: "Neptune" },
  { keyword: "In-memory cache", service: "ElastiCache" },
  { keyword: "Database migration", service: "AWS DMS" },
  { keyword: "Infrastructure as Code", service: "CloudFormation" },
  { keyword: "Deploy apps (PaaS)", service: "Elastic Beanstalk" },
  { keyword: "Queue / Decouple", service: "SQS" },
  { keyword: "Push notifications / Pub-Sub", service: "SNS" },
  { keyword: "Estimate monthly bill", service: "Pricing Calculator" },
  { keyword: "Set spending alerts", service: "AWS Budgets" },
  { keyword: "Visualize/forecast spend", service: "Cost Explorer" },
  { keyword: "Vulnerability assessment (EC2)", service: "Amazon Inspector" },
  { keyword: "Threat detection (logs)", service: "GuardDuty" },
  { keyword: "Resource config compliance", service: "AWS Config" },
  { keyword: "Manage servers (hybrid)", service: "Systems Manager" },
  { keyword: "Encryption keys", service: "AWS KMS" },
  { keyword: "Path-based routing (HTTP)", service: "ALB" },
  { keyword: "High-perf TCP/UDP load balancing", service: "NLB" },
  { keyword: "Dedicated physical connection", service: "Direct Connect" },
  { keyword: "Active-active cross-region NoSQL", service: "DynamoDB Global Tables" }
];
