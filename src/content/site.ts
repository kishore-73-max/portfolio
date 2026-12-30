import { SiteData } from "@/types/site";

export const siteData: SiteData = {
  identity: {
    fullName: "Satya Kishore Gollapalli",
    displayName: "Kishore",
    githubUsername: "kishore-73-max",
    college: "Vishnu Institute of Technology, Bhimavaram",
    gradYear: "2029",
    country: "India",
  },

  links: {
    email: "satyakishore877@gmail.com",
    github: "https://github.com/kishore-73-max",
    linkedin: "https://in.linkedin.com/in/satyakishore-gollapalli-937597361",
    voicera: "https://voicera.in",
  },

  content: {
    meta: {
      title: "Satya Kishore Gollapalli | Cybersecurity & Software Engineering Portfolio",
      description:
        "Portfolio of Satya Kishore Gollapalli — B.Tech Information Technology student at Vishnu Institute of Technology (Class of 2029), exploring cybersecurity, software development, digital forensics, OSINT, AI automation, and cloud security.",
      keywords: [
        "Satya Kishore Gollapalli",
        "kishore-73-max",
        "B.Tech IT",
        "Cybersecurity",
        "Software Development",
        "Digital Forensics",
        "OSINT",
        "AI Automation",
        "Cloud Security",
        "LINKVYUH",
        "AEGIX",
        "VOICERA",
        "Vishnu Institute of Technology",
      ],
    },
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      skills: "Skills",
      achievements: "Milestones",
      learning: "Roadmap",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Portfolio · 2026",
      name: "SATYA KISHORE GOLLAPALLI",
      supportingLine: "Building Technology. Exploring Security. Creating Impact.",
      description:
        "Information Technology student passionate about cybersecurity, software engineering and building practical technology solutions.",
      metadata: [
        "B.Tech IT",
        "Vishnu Institute of Technology",
        "Class of 2029",
        "India",
      ],
      buttons: {
        exploreProjects: "Explore Projects",
        githubProfile: "GitHub Profile",
        contactMe: "Contact Me",
      },
      focusAreas: [
        { label: "Security", value: "Cybersecurity · Digital Forensics · OSINT" },
        { label: "Engineering", value: "Software Development · Cloud Security" },
        { label: "Automation", value: "AI Workflow Automation" },
        { label: "Featured", value: "LINKVYUH · AEGIX · VOICERA" },
      ],
    },
    projects: {
      sectionLabel: "01 / Featured Projects",
      sectionTitle: "Selected Engineering Work",
      sectionSubtitle:
        "Three core projects spanning Android link security, cybercrime investigation intelligence, and voice automation.",
      closeDetails: "Close",
      modalSections: {
        overview: "Overview",
        problem: "Problem",
        approach: "Architecture & Approach",
        verifiedCapabilities: "Documented Scope & Capabilities",
        currentStatus: "Current Status",
        technologies: "Verified Stack & Concepts",
      },
      items: [
        {
          id: "linkvyuh",
          number: "01",
          title: "LINKVYUH",
          category: "Android Cybersecurity",
          status: "Public Source",
          bannerSrc: "/project-assets/linkvyuh-banner.webp",
          bannerAlt: "LINKVYUH — Intelligent Link Protection for Android",
          summary:
            "An Android cybersecurity application focused on phishing and malicious-link detection, helping users identify potentially dangerous URLs before opening them.",
          tags: [
            "Kotlin",
            "Jetpack Compose",
            "Material 3",
            "Retrofit",
            "OkHttp",
            "FastAPI Backend",
          ],
          primaryActionLabel: "View Project",
          repoUrl: "https://github.com/kishore-73-max/LINKVYUH-android",
          repoButtonLabel: "GitHub Repository",
          caseStudy: {
            overview:
              "LINKVYUH is an Android phishing and malicious-link detection client that intercepts tapped HTTP/HTTPS links before handing them off to an external browser, enforcing a fail-closed launch gate.",
            problem:
              "Mobile users frequently open deceptive URLs from SMS, chat apps, and email where link previews are cramped or missing. Simple blocklists fail silently offline, and basic regex checks can miss disguised domains.",
            approach:
              "Built around the premise that absence of proof is not proof of safety: the Android client registers ACTION_VIEW intent filters, validates URLs via ScanSessionGuard, queries a companion FastAPI backend, and routes every open request through BrowserLaunchGate.",
            verifiedCapabilities: [
              "System-wide HTTP/HTTPS link interception via Android ACTION_VIEW intent filters.",
              "Session-safe automatic scanning with ScanSessionGuard to prevent stale response overwrites.",
              "Fail-closed BrowserLaunchGate blocking CONFIRMED_MALICIOUS links and requiring bound confirmation for SUSPICIOUS, UNKNOWN, or INCOMPLETE_SCAN states.",
              "Displays local URL heuristic signals (IPv4 hosts, Punycode/IDN homographs, embedded credentials, brand subdomain spoofing) alongside verification coverage gaps.",
              "Hardened release networking with cleartext disabled, R8 minification, and JVM unit tests.",
            ],
            currentStatus:
              "Android project with publicly available source code (active functional prototype). Companion FastAPI backend is maintained separately; external threat-intelligence feeds are disabled by default.",
            scopeNote:
              "No URL scanner can guarantee a website is completely safe. Results reflect only the layers verified at scan time.",
          },
        },
        {
          id: "aegix",
          number: "02",
          title: "AEGIX",
          category: "Cybercrime Investigation Intelligence",
          status: "Concept & Docs",
          bannerSrc: "/project-assets/aegix-banner.jpg",
          bannerAlt: "AEGIX — Memory-Powered Cybercrime Investigation Intelligence",
          summary:
            "Memory-powered cybercrime investigation intelligence designed to help organize digital evidence, identify investigation indicators and connect related cases using a Retain, Recall and Reflect memory approach.",
          tags: [
            "Digital Forensics",
            "Retain · Recall · Reflect",
            "Indicator Correlation",
            "Case Memory",
          ],
          primaryActionLabel: "Explore Project",
          repoUrl: "https://github.com/kishore-73-max/AEGIX",
          repoButtonLabel: "GitHub Documentation",
          caseStudy: {
            overview:
              "AEGIX is an investigator-assist concept for organizing digital evidence, extracting observable investigation indicators, and connecting related cybercrime cases through a persistent case-memory workflow.",
            problem:
              "Cybercrime investigations generate scattered artifacts—suspicious URLs, domains, IP addresses, file hashes, phone numbers, and transaction references—making it difficult to spot patterns across separate cases.",
            approach:
              "Structured around a three-part memory cycle (Retain, Recall, Reflect) inspired by the Hindsight approach to agent memory, keeping automated correlation strictly as leads for human investigator review.",
            verifiedCapabilities: [
              "Intended workflow: Case workspace, evidence parsing, indicator extraction, cross-case correlation, and investigator confirmation.",
              "Intended memory cycle: Retain confirmed facts, Recall relevant prior case context, and Reflect on investigator feedback.",
              "Designed for financial cybercrime scenarios such as phishing campaigns, impersonation scams, suspicious APKs, and payment fraud reports.",
            ],
            currentStatus:
              "Early-stage concept and documentation-only public release. The public repository publishes the project overview and intended architecture only; complete application source code is not publicly available.",
            scopeNote:
              "Capabilities listed above represent the documented design and intended workflow, not a publicly released runnable application.",
          },
        },
        {
          id: "voicera",
          number: "03",
          title: "VOICERA",
          category: "AI Voice Automation",
          status: "Live & Docs",
          bannerSrc: "/project-assets/voicera-banner.png",
          bannerAlt: "VOICERA — AI-Powered Voice Automation for Businesses",
          summary:
            "AI-powered voice automation for businesses, designed to help handle incoming customer enquiries, clinic and hospital calls, appointment enquiries and routine communication.",
          tags: [
            "Voice Automation",
            "Inbound Enquiries",
            "Appointment Handling",
            "Clinic & Business Calls",
          ],
          primaryActionLabel: "View Details",
          repoUrl: "https://github.com/kishore-73-max/VOICERA",
          repoButtonLabel: "GitHub Documentation",
          liveUrl: "https://voicera.in",
          liveButtonLabel: "Visit Website",
          caseStudy: {
            overview:
              "VOICERA is an AI-powered voice automation initiative built to help businesses, clinics, and hospitals manage routine incoming customer enquiries and appointment requests.",
            problem:
              "Reception and support teams often face high volumes of repetitive inbound questions and scheduling enquiries during peak hours or outside business hours.",
            approach:
              "Provide an AI voice assistant layer that answers standard enquiries, qualifies appointment requests, and escalates complex needs to human staff.",
            verifiedCapabilities: [
              "Inbound customer enquiry handling for standard business FAQs and scheduling requests.",
              "Designed for clinic, hospital, and service-business reception workflows.",
              "Structured routing to escalate non-routine or sensitive matters to human staff.",
            ],
            currentStatus:
              "Official website is live at voicera.in with public overview documentation on GitHub. Internal source code, backend infrastructure, and third-party integration specifications are not published in the public repository.",
            scopeNote:
              "Automated voice handling is intended for routine administrative enquiries—not medical advice or emergency triage.",
          },
        },
      ],
    },
    about: {
      sectionLabel: "02 / About Me",
      sectionTitle: "Engineering & Security Mindset",
      sectionSubtitle:
        "B.Tech Information Technology student building practical software and studying how systems stay resilient.",
      paragraphs: [
        "I am pursuing a B.Tech in Information Technology at Vishnu Institute of Technology, Bhimavaram (Class of 2029). My work focuses on the intersection of software engineering and defensive security—building tools that solve concrete problems rather than stopping at theory.",
        "Across my projects, I explore how applications behave under real constraints: fail-closed URL validation in Android (LINKVYUH), structured digital evidence workflows (AEGIX), and automated voice communication for businesses (VOICERA).",
        "Alongside development, I am actively studying digital forensics, OSINT techniques, network security, and cloud security fundamentals as part of my continuous technical growth.",
      ],
      interestsTitle: "Core Focus Areas",
      interests: [
        {
          title: "Cybersecurity",
          desc: "Phishing detection, defensive application design, and fail-closed security gates.",
        },
        {
          title: "Software Engineering",
          desc: "Building reliable Android, backend API, and modern web applications.",
        },
        {
          title: "Digital Forensics & OSINT",
          desc: "Evidence organization, indicator extraction, and open-source intelligence analysis.",
        },
        {
          title: "AI Automation & Cloud Security",
          desc: "Practical voice/workflow automation and securing modern cloud-connected systems.",
        },
      ],
      cardCaption: {
        name: "Satya Kishore Gollapalli",
        subtitle: "B.Tech IT · Class of 2029",
        location: "Vishnu Institute of Technology, India",
      },
    },
    skills: {
      sectionLabel: "03 / Technical Skills",
      sectionTitle: "Skills & Focus Areas",
      sectionSubtitle:
        "Honest capability levels reflecting hands-on project builds, coursework, and active study.",
      groups: [
        {
          title: "Programming",
          items: [
            { name: "Kotlin", level: "Hands-on Experience" },
            { name: "Python", level: "Practicing" },
            { name: "Java", level: "Practicing" },
            { name: "TypeScript", level: "Practicing" },
          ],
        },
        {
          title: "Computer Science Fundamentals",
          items: [
            { name: "Data Structures & Algorithms", level: "Practicing" },
            { name: "Object-Oriented Programming", level: "Practicing" },
            { name: "Computer Networks", level: "Learning" },
            { name: "Database Management Systems", level: "Learning" },
          ],
        },
        {
          title: "Cybersecurity & Digital Forensics",
          items: [
            { name: "Phishing & URL Analysis", level: "Hands-on Experience" },
            { name: "Digital Forensics", level: "Learning" },
            { name: "OSINT", level: "Learning" },
            { name: "Cloud & Network Security", level: "Learning" },
          ],
        },
        {
          title: "Development Tools",
          items: [
            { name: "Git & GitHub", level: "Hands-on Experience" },
            { name: "Jetpack Compose & Android SDK", level: "Hands-on Experience" },
            { name: "Next.js & Tailwind CSS", level: "Hands-on Experience" },
            { name: "FastAPI & REST APIs", level: "Practicing" },
          ],
        },
        {
          title: "AI Automation",
          items: [
            { name: "Voice Workflow Automation", level: "Hands-on Experience" },
            { name: "Agentic Memory Concepts", level: "Learning" },
          ],
        },
      ],
      note: "All labels reflect genuine hands-on implementation or active coursework—no percentage meters or inflated rankings.",
    },
    achievements: {
      sectionLabel: "04 / Milestones",
      sectionTitle: "Verified Milestones",
      sectionSubtitle:
        "Documented academic achievements and public engineering releases.",
      items: [
        {
          id: "iot-workshop",
          title: "IoT Workshop Achievement",
          organization: "Vishnu Institute of Technology",
          type: "Technical Workshop",
          description:
            "Recognized at the IoT Workshop hosted by Vishnu Institute of Technology for building and demonstrating a working hardware-software prototype.",
          badge: "Verified",
        },
        {
          id: "linkvyuh-release",
          title: "LINKVYUH Open-Source Android Release",
          organization: "GitHub · kishore-73-max",
          type: "Software & Security Build",
          description:
            "Published the Kotlin and Jetpack Compose Android client featuring fail-closed browser gating, session guards, and URL heuristic inspection.",
          badge: "Public Code",
        },
        {
          id: "voicera-live",
          title: "VOICERA Website & Public Documentation",
          organization: "voicera.in",
          type: "Live Web Presence",
          description:
            "Launched the public website for VOICERA alongside structured product documentation on GitHub.",
          badge: "Live Site",
        },
      ],
    },
    learning: {
      sectionLabel: "05 / Learning Roadmap",
      sectionTitle: "Continuous Technical Growth",
      sectionSubtitle:
        "Core computer science, defensive security, and engineering areas I am actively developing.",
      items: [
        {
          step: 1,
          title: "Java and DSA",
          focusLabel: "Practicing",
          description:
            "Strengthening problem-solving speed and algorithmic reasoning through regular Java data structures and algorithms practice.",
          topics: ["Arrays & Strings", "Trees & Graphs", "Dynamic Programming", "OOP Design"],
        },
        {
          step: 2,
          title: "Cybersecurity Fundamentals",
          focusLabel: "Active Study",
          description:
            "Deepening understanding of threat models, authentication hygiene, phishing mechanics, and defensive application patterns.",
          topics: ["Threat Modeling", "URL & Spoofing Signals", "Secure Client Design"],
        },
        {
          step: 3,
          title: "Digital Forensics",
          focusLabel: "Learning",
          description:
            "Studying evidence preservation, observable indicator extraction, and structured case correlation methodologies.",
          topics: ["Artifact Analysis", "IOC Extraction", "Evidence Provenance", "OSINT"],
        },
        {
          step: 4,
          title: "Network Security",
          focusLabel: "Learning",
          description:
            "Exploring TCP/IP, DNS behavior, TLS transport security, and how network-level controls protect endpoints.",
          topics: ["TCP/IP", "DNS & HTTPS", "Traffic Inspection"],
        },
        {
          step: 5,
          title: "Software Engineering",
          focusLabel: "Practicing",
          description:
            "Improving code modularity, automated unit testing, API contracts, and clean release engineering workflows.",
          topics: ["Kotlin & Android", "FastAPI", "Next.js & TypeScript", "Unit Testing"],
        },
        {
          step: 6,
          title: "Cloud Security",
          focusLabel: "Learning",
          description:
            "Learning identity and access management, secure API hosting, and defense-in-depth for cloud-deployed services.",
          topics: ["IAM & Least Privilege", "HTTPS Endpoints", "Environment Isolation"],
        },
      ],
    },
    contact: {
      sectionLabel: "06 / Contact",
      sectionTitle: "Get in Touch",
      headline: "Open to engineering & security conversations.",
      subtext:
        "Reach out for technical discussions, software engineering collaborations, cybersecurity learning, or internship opportunities.",
      emailButton: "Send Email",
      copyEmail: "Copy Email Address",
      copied: "Email copied",
      channels: [
        {
          name: "Email",
          type: "email",
          label: "Direct Email",
          description: "satyakishore877@gmail.com",
          actionText: "Open Mail Client",
        },
        {
          name: "GitHub",
          type: "github",
          label: "Source & Documentation",
          description: "github.com/kishore-73-max",
          actionText: "View GitHub Profile",
        },
        {
          name: "LinkedIn",
          type: "linkedin",
          label: "Professional Network",
          description: "Satya Kishore Gollapalli",
          actionText: "Connect on LinkedIn",
        },
      ],
    },
    footer: {
      designedBy: "Designed and built by Satya Kishore Gollapalli.",
      rights: "All rights reserved.",
      backToTop: "Back to top",
      integrityNote:
        "Verified student portfolio — accurate project statuses, no inflated metrics.",
    },
    common: {
      openMenu: "Open navigation menu",
      closeMenu: "Close navigation menu",
      skipToContent: "Skip to main content",
    },
  },
};
