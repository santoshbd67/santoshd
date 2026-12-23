import React, { useEffect, useState, useRef, useMemo } from "react";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
  useInView,
} from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Download,
  Menu,
  X,
  Cloud,
  Workflow,
  ShieldCheck,
  Activity,
  Terminal,
  Server,
  Layers3,
  CheckCircle2,
  Cpu,
  Gauge,
  Search,
  Copy,
  Check,
  Sparkles,
  Command,
  Boxes,
  Lock,
  Play,
  RotateCcw,
  Briefcase,
  Clock,
  Share2,
  FileText,
  ChevronRight,
  Zap,
  Award,
} from "lucide-react";

const PROFILE = {
  name: "Santosh Dabbannavar",
  role: "Senior Platform Engineer",
  subRole: "DevOps & AWS Cloud Architect",
  location: "Bangalore, India",
  email: "santoshdabbannavar2@gmail.com",
  phone: "+91-9164829296",
  linkedin: "https://www.linkedin.com/in/santosh-dabbannavar/",
  github: "https://github.com/santoshbd67",
  resume: "/Santosh-Dabbannavar-Resume.pdf",
  notice: "Open to Immediate / Standard Notice",
};

const TYPING_ROLES = [
  "Senior Platform Engineer",
  "AWS Infrastructure Architect",
  "Terraform & IaC Specialist",
  "Kubernetes (EKS) Engineer",
  "CI/CD Automation Lead",
];

const PIPELINE_STAGES = [
  {
    id: "code",
    label: "Git Commit",
    tool: "GitHub / Git",
    time: "12s",
    log: "commit a7f3c9d -> feat(infra): scale EKS node group & enable WAF OAC",
  },
  {
    id: "scan",
    label: "Security & Quality",
    tool: "SonarQube · Trivy",
    time: "41s",
    log: "0 Critical vulnerabilities | Quality Gate: PASSED",
  },
  {
    id: "build",
    label: "Docker Build & Push",
    tool: "Multi-stage · ECR",
    time: "58s",
    log: "Image size reduced 62% | Pushed to aws-ecr/platform-api:v2.4.1",
  },
  {
    id: "iac",
    label: "Terraform Apply",
    tool: "IaC · Remote State",
    time: "1m 14s",
    log: "Plan: 4 to add, 2 to change, 0 to destroy | State locked & synced",
  },
  {
    id: "deploy",
    label: "Zero-Downtime Deploy",
    tool: "EKS / ECS Rolling",
    time: "39s",
    log: "Health checks OK | Prometheus custom HPA active | 100% traffic shifted",
  },
];

const SKILL_BARS = [
  { name: "AWS Cloud (EC2, ECS, EKS, Lambda, VPC, S3)", level: 95 },
  { name: "Terraform & Infrastructure as Code", level: 92 },
  { name: "Jenkins CI/CD & GitOps Automation", level: 90 },
  { name: "Docker & Kubernetes (EKS / RBAC / HPA)", level: 90 },
  { name: "Cloud Security (IAM, WAF, CloudFront OAC, Trivy)", level: 88 },
  { name: "Python, Bash & Linux Administration", level: 85 },
];

const skills = [
  {
    title: "Cloud Platform",
    icon: Cloud,
    items: [
      "AWS",
      "EC2",
      "S3",
      "ECS",
      "EKS",
      "Lambda",
      "VPC",
      "ECR",
      "RDS",
      "EFS",
      "Route 53",
      "CloudFront",
      "WAF",
      "DataSync",
    ],
  },
  {
    title: "CI/CD & Containers",
    icon: Workflow,
    items: [
      "Jenkins",
      "Git",
      "Docker",
      "Multi-stage builds",
      "Kubernetes",
      "Amazon EKS",
      "Amazon ECS",
      "CAST AI",
    ],
  },
  {
    title: "Infrastructure as Code",
    icon: Layers3,
    items: [
      "Terraform",
      "Reusable modules",
      "State management",
      "Ansible",
      "Kiro AI",
    ],
  },
  {
    title: "Monitoring & Security",
    icon: ShieldCheck,
    items: [
      "CloudWatch",
      "Prometheus",
      "CloudTrail",
      "IAM (Least Privilege)",
      "Secrets Manager",
      "SSM",
      "Security Groups",
      "Trivy",
      "SonarQube",
    ],
  },
  {
    title: "Scripting & Systems",
    icon: Terminal,
    items: [
      "Python",
      "Bash",
      "Linux",
      "Ubuntu",
      "Amazon Linux",
      "Slack Automation",
      "Jira",
    ],
  },
];

const projects = [
  {
    number: "01",
    category: "IaC",
    type: "INFRASTRUCTURE AS CODE",
    title: "Multi-environment AWS Infrastructure",
    metric: "5 Envs Standardized",
    summary:
      "Reusable Terraform configurations to provision and manage AWS infrastructure consistently across Development, Demo, Staging, UAT and Production environments.",
    tags: ["AWS", "Terraform", "VPC", "IAM", "ECS", "Lambda"],
    points: [
      "Created reusable infrastructure modules for consistent provisioning across 5 environments.",
      "Managed remote Terraform state, locking, code reviews, and drift prevention.",
      "Provisioned Lambda functions and IAM roles using least-privilege access controls.",
    ],
    architecture:
      "Git -> Jenkins -> Terraform Plan/Apply -> AWS (VPC + ECS + ALB + Lambda + IAM)",
  },
  {
    number: "02",
    category: "CI/CD",
    type: "CI/CD AUTOMATION",
    title: "Jenkins Delivery Automation",
    metric: "60% Faster Releases",
    summary:
      "Automated end-to-end build, security scanning, containerization, and deployment workflows using Jenkins, Git, Docker and AWS container services.",
    tags: ["Jenkins", "Git", "Docker", "ECR", "ECS", "Trivy", "SonarQube"],
    points: [
      "Cut deployment lead time by 60% through automated CI/CD pipelines.",
      "Integrated SonarQube quality gates and Trivy container vulnerability scanning.",
      "Automated multi-stage Docker builds, ECR pushes, and ECS rolling updates.",
    ],
    architecture:
      "Git Push -> Jenkins -> SonarQube/Trivy -> Docker Build -> ECR -> ECS Service",
  },
  {
    number: "03",
    category: "Kubernetes",
    type: "CONTAINER PLATFORM",
    title: "Production Kubernetes on Amazon EKS",
    metric: "Zero-Downtime",
    summary:
      "Containerized microservices platform on Amazon EKS with custom-metric autoscaling, RBAC isolation, and cost optimization.",
    tags: ["Kubernetes", "EKS", "Docker", "Prometheus", "CAST AI"],
    points: [
      "Configured horizontal and vertical pod autoscaling using Prometheus Adapter and custom metrics.",
      "Hardened cluster security with Kubernetes RBAC and granular Network Policies.",
      "Integrated CAST AI for workload right-sizing and spot instance cost optimization.",
    ],
    architecture:
      "ALB -> Ingress -> EKS Pods (HPA/VPA + Prometheus Adapter) -> CAST AI Nodes",
  },
  {
    number: "04",
    category: "Security",
    type: "CLOUD SECURITY",
    title: "AWS Edge & Application Security",
    metric: "Zero-Trust Edge",
    summary:
      "Layered edge protection using CloudFront, Origin Access Control (OAC), AWS WAF, Application Load Balancers and hardened origin access.",
    tags: ["CloudFront", "AWS WAF", "OAC", "ALB", "IAM", "S3"],
    points: [
      "Configured AWS WAF rules and CloudFront OAC to restrict direct S3/origin access.",
      "Secured secrets via AWS Secrets Manager and SSM Parameter Store.",
      "Enabled CloudTrail auditing and strict security group ingress/egress boundaries.",
    ],
    architecture:
      "Client -> Route 53 -> CloudFront + WAF -> OAC / ALB -> Private Subnets",
  },
  {
    number: "05",
    category: "AWS",
    type: "DATA & STORAGE",
    title: "S3 to EFS Data Synchronization",
    metric: "Automated Sync",
    summary:
      "Implemented AWS DataSync with VPC peering to synchronize critical workload data reliably between Amazon S3 and Amazon EFS.",
    tags: ["AWS DataSync", "S3", "EFS", "VPC Peering"],
    points: [
      "Configured automated S3-to-EFS synchronization workflows for shared storage.",
      "Designed secure cross-environment connectivity via VPC peering.",
      "Scoped security groups and IAM policies for least-privilege data transfer.",
    ],
    architecture:
      "Amazon S3 -> AWS DataSync Agent -> VPC Peering -> Amazon EFS",
  },
  {
    number: "06",
    category: "Automation",
    type: "OBSERVABILITY & SCRIPTING",
    title: "Container Health-Check Automation",
    metric: "Self-Healing",
    summary:
      "Python-based health-check automation to detect unhealthy Docker containers, execute recovery restarts, and alert engineering via Slack.",
    tags: ["Python", "Docker", "Linux", "Slack", "Bash"],
    points: [
      "Developed Python health-check daemons for continuous container monitoring.",
      "Implemented automated restart/recovery logic for degraded containers.",
      "Integrated real-time Slack webhooks for instant incident visibility.",
    ],
    architecture:
      "Cron / Daemon -> Python Probe -> Docker Socket -> Auto-Restart + Slack Alert",
  },
];

const experience = [
  {
    company: "QyrusAI",
    role: "Senior Platform Engineer",
    period: "October 2025 – Present",
    badge: "CURRENT",
    details: [
      "Managed AWS infrastructure across Development, Demo, Staging, UAT and Production using Terraform.",
      "Managed Jenkins CI/CD pipelines for infra provisioning and app deployments, leveraging Kiro AI to accelerate Terraform development.",
      "Managed AWS ECS services, task definitions, ECR repositories, ALBs, target groups, and listener rules.",
      "Provisioned Lambda functions and IAM roles using least-privilege access across all environments.",
      "Configured WAF, CloudFront (OAC), S3 lifecycle policies, CloudTrail, Secrets Manager, and SSM Parameter Store.",
      "Implemented AWS DataSync for S3-to-EFS sync, VPC peering, and standardized resource tagging for cost optimization.",
    ],
  },
  {
    company: "Angadi CloudTech Pvt. Ltd.",
    role: "Associate Consultant – DevOps",
    period: "January 2025 – October 2025",
    details: [
      "Automated Jenkins and Docker CI/CD pipelines, reducing release time by 60%.",
      "Designed and maintained Terraform infrastructure to improve provisioning speed and environment consistency.",
      "Configured horizontal and vertical pod autoscaling in Amazon EKS using Prometheus Adapter and custom metrics.",
      "Deployed containerized microservices on AWS EKS and EC2 using zero-downtime deployment strategies.",
      "Performed Terraform state management, code reviews, and pull request validations.",
    ],
  },
  {
    company: "TAO Automation",
    role: "Associate Consultant – DevOps Engineer",
    period: "August 2024 – November 2024",
    details: [
      "Configured Kubernetes RBAC and network policies on Amazon EKS for access control and workload isolation.",
      "Created multi-stage Dockerfiles to reduce image size and improve container performance.",
      "Configured Docker health checks and log rotation for better monitoring and stability.",
      "Integrated CAST AI with Amazon EKS for workload optimization, right-sizing, and spot instance management.",
    ],
  },
  {
    company: "Walkin Software Technologies",
    role: "DevOps Engineer",
    period: "October 2021 – August 2024",
    details: [
      "Developed Jenkins CI/CD pipelines to automate application builds and deployments.",
      "Designed reusable Terraform modules for AWS infrastructure provisioning.",
      "Integrated SonarQube and Trivy into Jenkins pipelines for quality checks and vulnerability scanning.",
      "Deployed containerized applications using Docker and Amazon EKS with path-based ALB routing.",
      "Developed Python Docker health-check scripts with auto-restart actions and Slack notifications.",
    ],
  },
];

const TERMINAL_COMMANDS = {
  help: "Available commands: about, skills, experience, projects, contact, whoami, summary, clear",
  whoami:
    "santosh@cloud-platform ~ Senior Platform Engineer (5+ yrs) | AWS · Terraform · EKS · Jenkins | Bangalore, India",
  summary:
    "HR Brief: 5+ yrs DevOps/Cloud | Reduced release times by 60% | Managed 5 AWS envs with Terraform | EKS autoscaling + CAST AI | DevSecOps (WAF, OAC, Trivy, SonarQube).",
  about:
    "DevOps & Cloud Engineer specializing in resilient multi-env AWS infrastructure, IaC automation with Terraform, Kubernetes (EKS), and zero-downtime CI/CD.",
  skills:
    "Cloud: AWS (EC2, S3, ECS, EKS, Lambda, VPC, WAF, CloudFront) | IaC: Terraform, Ansible | CI/CD: Jenkins, Docker, Git | Monitoring: Prometheus, CloudWatch | Code: Python, Bash",
  experience:
    "QyrusAI (Sr. Platform Eng) -> Angadi CloudTech (DevOps) -> TAO Automation (DevOps) -> Walkin Software (DevOps)",
  projects:
    "6 featured systems: Multi-env AWS Terraform, Jenkins CI/CD (-60% release time), EKS Autoscaling + CAST AI, CloudFront+WAF+OAC, S3-to-EFS DataSync, Python Container Self-Healer.",
  contact: `Email: ${PROFILE.email} | Phone: ${PROFILE.phone} | LinkedIn: linkedin.com/in/santosh-dabbannavar`,
};

// Animated Count-Up Number Component
function AnimatedNumber({ value, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = value / steps;
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplay(value);
        clearInterval(timer);
      } else {
        setDisplay(Math.floor(start));
      }
    }, stepTime);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

// Reusable Spotlight Card
function SpotlightCard({ children, className = "", onClick }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(false);

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      className={`spotlight-card ${className}`}
      style={{
        "--mx": `${pos.x}px`,
        "--my": `${pos.y}px`,
        "--spot-opacity": hover ? 1 : 0,
      }}
    >
      {children}
    </div>
  );
}

// Typewriter Role Hook
function useTypewriter(words, speed = 80, pause = 1800) {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = words[idx];
    if (!del && sub === current.length) {
      const t = setTimeout(() => setDel(true), pause);
      return () => clearTimeout(t);
    }
    if (del && sub === 0) {
      setDel(false);
      setIdx((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(
      () => setSub((s) => s + (del ? -1 : 1)),
      del ? speed / 2 : speed,
    );
    return () => clearTimeout(t);
  }, [sub, del, idx, words, speed, pause]);

  return words[idx].substring(0, sub);
}

// Real-time side-by-side animations for Production Case Studies
function CaseStudyVisual({ category }) {
  if (category === "IaC") {
    const envs = ["DEV", "DEMO", "STG", "UAT", "PROD"];
    return (
      <div className="cs-anim cs-anim-iac" aria-hidden="true">
        <div className="cs-anim-head">
          <span className="cs-dot green" />{" "}
          <span>terraform apply · 5 envs</span>
        </div>
        <div className="iac-flow">
          <div className="iac-source">
            <span className="iac-chip">main.tf</span>
            <span className="iac-pulse-line" />
          </div>
          <div className="iac-envs">
            {envs.map((env, i) => (
              <motion.div
                key={env}
                className="iac-env-box"
                animate={{
                  borderColor: [
                    "rgba(148,178,224,0.18)",
                    "rgba(94,234,212,0.85)",
                    "rgba(52,211,153,0.7)",
                    "rgba(148,178,224,0.18)",
                  ],
                  backgroundColor: [
                    "rgba(255,255,255,0.03)",
                    "rgba(94,234,212,0.14)",
                    "rgba(52,211,153,0.12)",
                    "rgba(255,255,255,0.03)",
                  ],
                }}
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  delay: i * 0.45,
                }}
              >
                <span className="iac-env-name">{env}</span>
                <motion.span
                  className="iac-env-check"
                  animate={{ opacity: [0.25, 1, 1, 0.25] }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    delay: i * 0.45,
                  }}
                >
                  ✓
                </motion.span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="cs-anim-foot">Plan: 0 drift · State synced</div>
      </div>
    );
  }

  if (category === "CI/CD") {
    const nodes = ["Git", "Scan", "Build", "ECR", "ECS"];
    return (
      <div className="cs-anim cs-anim-cicd" aria-hidden="true">
        <div className="cs-anim-head">
          <span className="cs-dot cyan" />{" "}
          <span>pipeline running · -60% time</span>
        </div>
        <div className="cicd-track">
          <motion.div
            className="cicd-packet"
            animate={{ left: ["6%", "88%"] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          />
          {nodes.map((n, i) => (
            <div key={n} className="cicd-node">
              <motion.div
                className="cicd-circle"
                animate={{
                  scale: [1, 1.18, 1],
                  borderColor: [
                    "rgba(148,178,224,0.25)",
                    "#5eead4",
                    "rgba(148,178,224,0.25)",
                  ],
                }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  delay: i * 0.52,
                }}
              />
              <span>{n}</span>
            </div>
          ))}
        </div>
        <div className="cs-anim-foot">Trivy + SonarQube: PASSED</div>
      </div>
    );
  }

  if (category === "Kubernetes") {
    return (
      <div className="cs-anim cs-anim-k8s" aria-hidden="true">
        <div className="cs-anim-head">
          <span className="cs-dot purple" /> <span>EKS HPA · auto-scaling</span>
        </div>
        <div className="k8s-cluster">
          <div className="k8s-pods">
            {[0, 1, 2, 3, 4, 5].map((p) => (
              <motion.div
                key={p}
                className={`k8s-pod ${p >= 3 ? "k8s-pod-extra" : ""}`}
                animate={
                  p >= 3
                    ? { opacity: [0.15, 1, 1, 0.15], scale: [0.75, 1, 1, 0.75] }
                    : { opacity: [0.85, 1, 0.85] }
                }
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  delay: (p - 2) * 0.35,
                }}
              >
                <span>pod</span>
              </motion.div>
            ))}
          </div>
          <div className="k8s-metric">
            <span>CPU Load</span>
            <div className="k8s-bar">
              <motion.div
                className="k8s-bar-fill"
                animate={{ width: ["28%", "86%", "52%", "28%"] }}
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>
        </div>
        <div className="cs-anim-foot">Prometheus Adapter · CAST AI</div>
      </div>
    );
  }

  if (category === "Security") {
    return (
      <div className="cs-anim cs-anim-sec" aria-hidden="true">
        <div className="cs-anim-head">
          <span className="cs-dot green" /> <span>WAF + CloudFront OAC</span>
        </div>
        <div className="sec-stage">
          <div className="sec-traffic">
            <motion.span
              className="sec-req bad"
              animate={{ x: [0, 62], opacity: [1, 1, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 0.6 }}
            >
              ✕
            </motion.span>
            <motion.span
              className="sec-req good"
              animate={{ x: [0, 128], opacity: [1, 1, 0] }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                delay: 1.1,
                repeatDelay: 0.4,
              }}
            >
              ✓
            </motion.span>
          </div>
          <div className="sec-shield">
            <motion.div
              className="sec-shield-ring"
              animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.85, 0.35] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span>WAF</span>
          </div>
          <div className="sec-origin">S3 / ALB</div>
        </div>
        <div className="cs-anim-foot">Bad traffic blocked · Origin locked</div>
      </div>
    );
  }

  if (category === "AWS") {
    return (
      <div className="cs-anim cs-anim-aws" aria-hidden="true">
        <div className="cs-anim-head">
          <span className="cs-dot cyan" /> <span>DataSync · VPC peering</span>
        </div>
        <div className="aws-sync-stage">
          <div className="aws-bucket">S3</div>
          <div className="aws-pipe">
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="aws-data-dot"
                animate={{ left: ["0%", "92%"], opacity: [0, 1, 1, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: d * 0.65,
                  ease: "linear",
                }}
              />
            ))}
          </div>
          <div className="aws-bucket aws-efs">EFS</div>
        </div>
        <div className="cs-anim-foot">Encrypted sync · Least-privilege IAM</div>
      </div>
    );
  }

  // Automation
  return (
    <div className="cs-anim cs-anim-auto" aria-hidden="true">
      <div className="cs-anim-head">
        <span className="cs-dot green" /> <span>python self-healer</span>
      </div>
      <div className="auto-stage">
        <motion.div
          className="auto-container"
          animate={{
            borderColor: ["#34d399", "#ef4444", "#f59e0b", "#34d399"],
            backgroundColor: [
              "rgba(52,211,153,0.12)",
              "rgba(239,68,68,0.15)",
              "rgba(245,158,11,0.15)",
              "rgba(52,211,153,0.12)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            docker
          </motion.span>
          <motion.small
            animate={{ color: ["#6ee7b7", "#fca5a5", "#fcd34d", "#6ee7b7"] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            status
          </motion.small>
        </motion.div>
        <motion.div
          className="auto-arrow"
          animate={{ x: [0, 6, 0] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          →
        </motion.div>
        <motion.div
          className="auto-slack"
          animate={{
            scale: [1, 1.08, 1],
            borderColor: [
              "rgba(148,178,224,0.2)",
              "#5eead4",
              "rgba(148,178,224,0.2)",
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1.2 }}
        >
          <span>Slack</span>
          <small>alerted</small>
        </motion.div>
      </div>
      <div className="cs-anim-foot">Auto-restart + real-time alert</div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [hrBriefOpen, setHrBriefOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeStage, setActiveStage] = useState(0);
  const [pipelineRunning, setPipelineRunning] = useState(true);
  const [istTime, setIstTime] = useState("");

  // Interactive Terminal
  const [termInput, setTermInput] = useState("");
  const [termHistory, setTermHistory] = useState([
    {
      type: "sys",
      text: "ViceNet OS v6.0 (aws-ap-south-1) — Type 'help' or 'summary' for HR brief.",
    },
    { type: "cmd", text: "whoami" },
    { type: "out", text: TERMINAL_COMMANDS.whoami },
  ]);
  const termEndRef = useRef(null);

  const typedRole = useTypewriter(TYPING_ROLES);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  // Live IST clock for HR
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setIstTime(
        now.toLocaleTimeString("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  // Pipeline simulation
  useEffect(() => {
    if (!pipelineRunning) return;
    const id = setInterval(
      () => setActiveStage((s) => (s + 1) % PIPELINE_STAGES.length),
      2600,
    );
    return () => clearInterval(id);
  }, [pipelineRunning]);

  // Scroll spy
  useEffect(() => {
    const sections = [
      "home",
      "architecture",
      "about",
      "skills",
      "projects",
      "experience",
      "terminal",
      "contact",
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((o) => !o);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setSelectedProject(null);
        setHrBriefOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (termHistory.length <= 3) return;
    const container = termEndRef.current?.parentElement;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [termHistory]);

  const categories = [
    "All",
    "IaC",
    "CI/CD",
    "Kubernetes",
    "Security",
    "AWS",
    "Automation",
  ];
  const filteredProjects = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((p) => p.category === filter),
    [filter],
  );

  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    showToast(`${label} copied to clipboard!`);
  };

  const handleTermSubmit = (e) => {
    e.preventDefault();
    const cmd = termInput.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === "clear") {
      setTermHistory([
        { type: "sys", text: "Terminal cleared. Type 'help' for commands." },
      ]);
    } else if (TERMINAL_COMMANDS[cmd]) {
      setTermHistory((h) => [
        ...h,
        { type: "cmd", text: cmd },
        { type: "out", text: TERMINAL_COMMANDS[cmd] },
      ]);
    } else {
      setTermHistory((h) => [
        ...h,
        { type: "cmd", text: cmd },
        { type: "err", text: `Command not found: ${cmd}. Try 'help'.` },
      ]);
    }
    setTermInput("");
  };

  const cmdActions = [
    {
      label: "Open Recruiter 30s Brief",
      icon: Briefcase,
      action: () => setHrBriefOpen(true),
    },
    {
      label: "Go to Home",
      icon: Sparkles,
      action: () => location.assign("#home"),
    },
    {
      label: "Live CI/CD Pipeline",
      icon: Workflow,
      action: () => location.assign("#architecture"),
    },
    {
      label: "Explore Projects",
      icon: Boxes,
      action: () => location.assign("#projects"),
    },
    {
      label: "Career Experience",
      icon: Layers3,
      action: () => location.assign("#experience"),
    },
    {
      label: "Open Interactive Terminal",
      icon: Terminal,
      action: () => location.assign("#terminal"),
    },
    {
      label: "Copy Email Address",
      icon: Copy,
      action: () => copyText(PROFILE.email, "Email"),
    },
    {
      label: "Copy Phone Number",
      icon: Phone,
      action: () => copyText(PROFILE.phone, "Phone"),
    },
    {
      label: "Download Resume PDF",
      icon: Download,
      action: () => window.open(PROFILE.resume, "_blank"),
    },
  ].filter((a) => a.label.toLowerCase().includes(cmdQuery.toLowerCase()));

  const navItems = [
    ["home", "Home"],
    ["architecture", "Pipeline"],
    ["skills", "Toolkit"],
    ["projects", "Projects"],
    ["experience", "Experience"],
    ["terminal", "CLI"],
  ];

  const fadeUp = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <div className="app-shell">
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <div className="bg-mesh" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>
      <div className="bg-grid" aria-hidden="true" />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast-pill"
            initial={{ opacity: 0, y: 24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.92 }}
          >
            <CheckCircle2 size={16} className="c-green" /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">SD</span>
          <span>
            SANTOSH<span className="brand-dot">.</span>DEV
          </span>
        </a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map(([id, label]) => (
            <a
              key={id}
              className={active === id ? "active" : ""}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <button className="hr-pill-btn" onClick={() => setHrBriefOpen(true)}>
            <Briefcase size={13} /> <span>For HR</span>
          </button>
          <button
            className="cmd-trigger"
            onClick={() => setCmdOpen(true)}
            title="Command Palette"
          >
            <Command size={13} /> <span>K</span>
          </button>
          <a className="nav-cta" href={PROFILE.resume} download>
            Resume <Download size={14} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero section-wrap">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="hero-badges">
              <div className="eyebrow">
                <span className="status-dot" />
                <span>VICE CLOUD · OPEN FOR PLATFORM / DEVOPS ROLES</span>
              </div>
              {istTime && (
                <div className="clock-badge">
                  <Clock size={12} /> VICE {istTime} IST
                </div>
              )}
              <div
                className="wanted-stars"
                title="5-Star Cloud Reliability Rating"
              >
                <span className="w-star">★</span>
                <span className="w-star">★</span>
                <span className="w-star">★</span>
                <span className="w-star">★</span>
                <span className="w-star">★</span>
              </div>
            </div>
            <h1 className="hero-title">
              Santosh
              <br />
              <span className="gradient-text">Dabbannavar</span>
            </h1>
            <div className="typewriter-line">
              <span className="prompt">&gt;_</span>
              <span className="typed-text">{typedRole}</span>
              <span className="cursor-blink" />
            </div>
            <p className="hero-desc">
              Engineering resilient, zero-downtime cloud platforms on{" "}
              <strong>AWS</strong>. I transform complex multi-environment
              infrastructure into automated, secure, observable systems with
              Terraform, Kubernetes & CI/CD.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                Explore Work <ArrowUpRight size={17} />
              </a>
              <button
                className="btn btn-accent"
                onClick={() => setHrBriefOpen(true)}
              >
                <Briefcase size={16} /> 30-Sec HR Brief
              </button>
              <button
                className="btn btn-glass"
                onClick={() => copyText(PROFILE.email, "Email")}
              >
                <Copy size={16} /> Copy Email
              </button>
              <a className="btn btn-ghost" href={PROFILE.resume} download>
                <Download size={16} /> CV
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <MapPin size={14} /> {PROFILE.location}
              </span>
              <span>
                <Cpu size={14} /> 5+ Years Experience
              </span>
              <span>
                <Gauge size={14} /> 60% Faster Releases
              </span>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="hero-card-stack">
              <div className="vice-halo" aria-hidden="true">
                <div className="vice-ring-outer" />
                <div className="vice-ring-sun" />
              </div>
              <div className="photo-frame">
                <img
                  className="profile-photo"
                  src="/images/profile.jpg"
                  alt="Santosh Dabbannavar"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    e.currentTarget.nextSibling.style.display = "flex";
                  }}
                />
                <div className="photo-placeholder">
                  <div className="initials-ring">
                    <span>SD</span>
                  </div>
                  <b>CLOUD ARCHITECT</b>
                  <small>Add public/images/profile.jpg</small>
                </div>
                <div className="photo-badge">
                  <span className="pulse-mini" /> MIAMI-VICE · ap-south-1
                </div>
              </div>
              <div className="hud-chip chip-1">
                <Cloud size={15} className="c-cyan" />
                <div>
                  <b>AWS Cloud</b>
                  <small>EKS · ECS · WAF · Lambda</small>
                </div>
              </div>
              <div className="hud-chip chip-2">
                <Layers3 size={15} className="c-green" />
                <div>
                  <b>Terraform IaC</b>
                  <small>5 Multi-Envs Managed</small>
                </div>
              </div>
              <div className="hud-chip chip-3">
                <ShieldCheck size={15} className="c-purple" />
                <div>
                  <b>DevSecOps</b>
                  <small>Trivy · SonarQube · OAC</small>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* TECH MARQUEE */}
        <div className="marquee-wrap" aria-hidden="true">
          <div className="marquee-track">
            {[
              ...[
                "AWS",
                "TERRAFORM",
                "KUBERNETES",
                "AMAZON EKS",
                "DOCKER",
                "JENKINS",
                "PYTHON",
                "PROMETHEUS",
                "CLOUDFRONT",
                "AWS WAF",
                "ANSIBLE",
                "TRIVY",
                "SONARQUBE",
                "CAST AI",
                "LINUX",
                "DATASYNC",
              ],
              ...[
                "AWS",
                "TERRAFORM",
                "KUBERNETES",
                "AMAZON EKS",
                "DOCKER",
                "JENKINS",
                "PYTHON",
                "PROMETHEUS",
                "CLOUDFRONT",
                "AWS WAF",
                "ANSIBLE",
                "TRIVY",
                "SONARQUBE",
                "CAST AI",
                "LINUX",
                "DATASYNC",
              ],
            ].map((t, i) => (
              <span key={i} className="marquee-item">
                <span className="m-dot" />
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* LIVE CI/CD PIPELINE SIMULATOR */}
        <motion.section
          id="architecture"
          className="section-wrap content-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
        >
          <div className="section-head-row">
            <div>
              <span className="section-index">01 / HEIST CI/CD ENGINE</span>
              <h2>
                Interactive <span>CI/CD Pipeline</span>
              </h2>
            </div>
            <button
              className="btn btn-glass btn-sm"
              onClick={() => setPipelineRunning((r) => !r)}
            >
              {pipelineRunning ? (
                <>
                  <RotateCcw size={14} /> Pause Simulation
                </>
              ) : (
                <>
                  <Play size={14} /> Resume
                </>
              )}
            </button>
          </div>
          <div className="pipeline-shell">
            <div className="pipeline-stages">
              {PIPELINE_STAGES.map((stage, i) => {
                const isActive = i === activeStage;
                const isDone = i < activeStage;
                return (
                  <button
                    key={stage.id}
                    className={`stage-node ${isActive ? "stage-active" : ""} ${isDone ? "stage-done" : ""}`}
                    onClick={() => {
                      setActiveStage(i);
                      setPipelineRunning(false);
                    }}
                  >
                    <div className="stage-top">
                      <span className="stage-idx">0{i + 1}</span>
                      <span className="stage-time">{stage.time}</span>
                    </div>
                    <h4>{stage.label}</h4>
                    <small>{stage.tool}</small>
                    <div className="stage-bar">
                      <div className="stage-bar-fill" />
                    </div>
                  </button>
                );
              })}
            </div>
            <div className="pipeline-log">
              <div className="log-header">
                <span className="dot r" />
                <span className="dot y" />
                <span className="dot g" />
                <span className="log-title">
                  jenkins-runner@prod-cluster — stage:{" "}
                  {PIPELINE_STAGES[activeStage].id}
                </span>
              </div>
              <pre className="log-body">
                <code>
                  <span className="c-green">[OK]</span> Stage:{" "}
                  <b>{PIPELINE_STAGES[activeStage].label}</b> (
                  {PIPELINE_STAGES[activeStage].tool}){"\n"}
                  <span className="c-cyan">[LOG]</span>{" "}
                  {PIPELINE_STAGES[activeStage].log}
                  {"\n"}
                  <span className="c-muted">[TIME]</span> Completed in{" "}
                  {PIPELINE_STAGES[activeStage].time} · Status: 200 HEALTHY
                </code>
              </pre>
            </div>
          </div>
        </motion.section>

        {/* BENTO STATS & COUNT-UP */}
        <motion.section
          id="about"
          className="section-wrap content-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
        >
          <span className="section-index">02 / STREET CRED & IMPACT</span>
          <h2>
            Built for <span>Scale & Reliability</span>
          </h2>
          <div className="bento-grid">
            <SpotlightCard className="bento-card bento-wide">
              <span className="bento-kicker">ENGINEERING PHILOSOPHY</span>
              <h3>
                Turning complex cloud requirements into repeatable, self-healing
                platforms.
              </h3>
              <p>
                With 5+ years of hands-on experience across AWS, Terraform,
                Docker, Kubernetes (EKS), and Jenkins, I bridge development
                velocity with rock-solid production security, observability, and
                cost optimization.
              </p>
            </SpotlightCard>
            <SpotlightCard className="bento-card bento-stat">
              <strong className="gradient-text">
                <AnimatedNumber value={5} suffix="+" />
              </strong>
              <span>Years in DevOps & Cloud</span>
            </SpotlightCard>
            <SpotlightCard className="bento-card bento-stat">
              <strong className="gradient-text">
                <AnimatedNumber value={60} suffix="%" />
              </strong>
              <span>Faster Release Velocity</span>
            </SpotlightCard>
            <SpotlightCard className="bento-card">
              <Server size={22} className="c-cyan" />
              <h4>Multi-Env IaC</h4>
              <p>
                Dev, Demo, Staging, UAT & Prod managed via reusable Terraform
                modules.
              </p>
            </SpotlightCard>
            <SpotlightCard className="bento-card">
              <Lock size={22} className="c-green" />
              <h4>Security by Design</h4>
              <p>
                Least-privilege IAM, AWS WAF, CloudFront OAC, Trivy & SonarQube
                gates.
              </p>
            </SpotlightCard>
            <SpotlightCard className="bento-card bento-wide-2">
              <Activity size={22} className="c-purple" />
              <h4>Observability & FinOps</h4>
              <p>
                Prometheus custom-metric autoscaling, CloudWatch alerting,
                Python self-healing scripts, and CAST AI spot-instance
                optimization.
              </p>
            </SpotlightCard>
          </div>
        </motion.section>

        {/* SKILLS + ANIMATED PROFICIENCY BARS */}
        <motion.section
          id="skills"
          className="section-wrap content-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
        >
          <span className="section-index">03 / LOADOUT & CAPABILITIES</span>
          <h2>
            Stack & <span>Capabilities</span>
          </h2>

          <SpotlightCard className="proficiency-panel">
            <div className="prof-head">
              <span className="bento-kicker">CORE PROFICIENCY MATRIX</span>
              <span className="c-muted" style={{ fontSize: 12 }}>
                Production-proven depth
              </span>
            </div>
            <div className="prof-grid">
              {SKILL_BARS.map((sb) => (
                <div key={sb.name} className="prof-item">
                  <div className="prof-label">
                    <span>{sb.name}</span>
                    <b>{sb.level}%</b>
                  </div>
                  <div className="prof-track">
                    <motion.div
                      className="prof-fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${sb.level}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          <div className="skills-grid" style={{ marginTop: 18 }}>
            {skills.map(({ title, icon: Icon, items }, i) => (
              <SpotlightCard className="skill-card" key={title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={20} />
                  </span>
                  <span className="skill-count">0{i + 1}</span>
                </div>
                <h3>{title}</h3>
                <div className="tag-list">
                  {items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </motion.section>

        {/* PROJECTS WITH FILTER & MODAL */}
        <motion.section
          id="projects"
          className="section-wrap content-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <div className="section-head-row">
            <div>
              <span className="section-index">04 / PRODUCTION MISSIONS</span>
              <h2>
                Production <span>Case Studies</span>
              </h2>
            </div>
            <div className="filter-pills">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`pill ${filter === cat ? "pill-active" : ""}`}
                  onClick={() => setFilter(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div
                  layout
                  key={project.number}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                >
                  <SpotlightCard
                    className="project-card project-card-split"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="project-main">
                      <div className="project-top">
                        <span className="project-number">{project.number}</span>
                        <span className="project-type">{project.type}</span>
                        <span className="metric-badge">{project.metric}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p className="project-summary">{project.summary}</p>
                      <div className="tag-list">
                        {project.tags.slice(0, 4).map((t) => (
                          <span className="tag" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <div className="project-foot">
                        <span>Inspect Architecture</span>
                        <ArrowUpRight size={15} />
                      </div>
                    </div>
                    <div className="project-visual-side">
                      <CaseStudyVisual category={project.category} />
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </motion.section>

        {/* EXPERIENCE */}
        <motion.section
          id="experience"
          className="section-wrap content-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeUp}
        >
          <span className="section-index">05 / CAREER STORY MODE</span>
          <h2>
            Experience Built <span>Through Delivery</span>
          </h2>
          <div className="timeline">
            {experience.map((job, i) => (
              <div className="timeline-item" key={job.company}>
                <div className="timeline-rail">
                  <span
                    className={`timeline-dot ${job.badge ? "dot-live" : ""}`}
                  />
                  {i !== experience.length - 1 && (
                    <span className="timeline-line" />
                  )}
                </div>
                <SpotlightCard className="timeline-card">
                  <div className="job-heading">
                    <div>
                      <div className="role-row">
                        <h3>{job.role}</h3>
                        {job.badge && (
                          <span className="current-badge">{job.badge}</span>
                        )}
                      </div>
                      <h4>{job.company}</h4>
                    </div>
                    <span className="job-period">{job.period}</span>
                  </div>
                  <ul>
                    {job.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </motion.section>

        {/* INTERACTIVE TERMINAL */}
        <motion.section
          id="terminal"
          className="section-wrap content-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={fadeUp}
        >
          <span className="section-index">06 / VICE-NET TERMINAL</span>
          <h2>
            Query My Profile <span>via Terminal</span>
          </h2>
          <div className="cli-window">
            <div className="log-header">
              <span className="dot r" />
              <span className="dot y" />
              <span className="dot g" />
              <span className="log-title">
                santosh@cloud-shell: ~ (try: help, summary, skills, projects,
                contact)
              </span>
            </div>
            <div className="cli-body">
              {termHistory.map((item, i) => (
                <div key={i} className={`cli-line cli-${item.type}`}>
                  {item.type === "cmd" && (
                    <span className="cli-prompt">santosh@aws:~$</span>
                  )}
                  <span>{item.text}</span>
                </div>
              ))}
              <form onSubmit={handleTermSubmit} className="cli-form">
                <span className="cli-prompt">santosh@aws:~$</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="type a command..."
                  aria-label="Terminal input"
                />
              </form>
              <div ref={termEndRef} />
            </div>
          </div>
        </motion.section>

        {/* CONTACT */}
        <motion.section
          id="contact"
          className="section-wrap contact-section"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <SpotlightCard className="contact-box">
            <span className="section-index">07 / READY FOR THE NEXT DROP</span>
            <h2>
              Have a Cloud Challenge
              <br />
              or <span>Leadership Role?</span>
            </h2>
            <p>
              Let's talk about AWS infrastructure, platform engineering,
              Kubernetes, and automation.
            </p>
            <div className="hero-actions" style={{ justifyContent: "center" }}>
              <a
                className="btn btn-primary"
                href={`mailto:${PROFILE.email}?subject=DevOps%20%2F%20Platform%20Engineering%20Opportunity`}
              >
                Get in Touch <ArrowUpRight size={17} />
              </a>
              <button
                className="btn btn-glass"
                onClick={() => copyText(PROFILE.phone, "Phone number")}
              >
                <Phone size={16} /> Copy Phone
              </button>
              <a
                className="btn btn-glass"
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
            <div className="contact-links">
              <button
                className="link-btn"
                onClick={() => copyText(PROFILE.email, "Email")}
              >
                <Mail size={15} /> {PROFILE.email}
              </button>
              <button
                className="link-btn"
                onClick={() => copyText(PROFILE.phone, "Phone")}
              >
                <Phone size={15} /> {PROFILE.phone}
              </button>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub
              </a>
            </div>
          </SpotlightCard>
        </motion.section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">SD</span>
          <span>
            SANTOSH<span className="brand-dot">.</span>DEV
          </span>
        </a>
        <div className="footer-status">
          <span className="pulse-mini" /> All Systems Operational · ©{" "}
          {new Date().getFullYear()} Santosh Dabbannavar
        </div>
        <a href="#home" className="back-top">
          BACK TO TOP ↑
        </a>
      </footer>

      {/* Recruiter Snapshot Modal — Strictly HR-Essential Details */}
      <AnimatePresence>
        {hrBriefOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setHrBriefOpen(false)}
          >
            <motion.div
              className="modal-card hr-modal"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setHrBriefOpen(false)}
                aria-label="Close HR snapshot"
              >
                <X size={18} />
              </button>
              <span className="section-index">FOR HR · CANDIDATE SNAPSHOT</span>
              <h3>{PROFILE.name}</h3>
              <p className="hr-subtitle">
                {PROFILE.role} · {PROFILE.subRole}
              </p>

              {/* Key Screening Facts */}
              <div className="hr-kv-grid">
                <div className="hr-kv">
                  <span className="hr-kv-label">TOTAL EXPERIENCE</span>
                  <span className="hr-kv-val">5+ Years (Since Oct 2021)</span>
                </div>
                <div className="hr-kv">
                  <span className="hr-kv-label">CURRENT LOCATION</span>
                  <span className="hr-kv-val">{PROFILE.location}</span>
                </div>
                <div className="hr-kv">
                  <span className="hr-kv-label">CURRENT COMPANY</span>
                  <span className="hr-kv-val">
                    QyrusAI (Oct 2025 – Present)
                  </span>
                </div>
                <div className="hr-kv">
                  <span className="hr-kv-label">AVAILABILITY / NOTICE</span>
                  <span className="hr-kv-val">{PROFILE.notice}</span>
                </div>
                <div className="hr-kv">
                  <span className="hr-kv-label">EDUCATION</span>
                  <span className="hr-kv-val">
                    B.E. — VTU, Belgaum (REC Hulkoti)
                  </span>
                </div>
                <div className="hr-kv">
                  <span className="hr-kv-label">DIRECT CONTACT</span>
                  <span className="hr-kv-val">{PROFILE.phone}</span>
                </div>
              </div>

              {/* Core Skills & Technologies */}
              <div className="hr-section">
                <span className="hr-section-label">
                  CORE SKILLS & TECHNOLOGIES
                </span>
                <div className="hr-tag-group">
                  {[
                    "AWS",
                    "EC2",
                    "S3",
                    "ECS",
                    "EKS",
                    "Lambda",
                    "VPC",
                    "CloudFront",
                    "WAF",
                    "DataSync",
                    "Terraform",
                    "Jenkins",
                    "Docker",
                    "Kubernetes",
                    "CAST AI",
                    "Prometheus",
                    "CloudWatch",
                    "IAM",
                    "Trivy",
                    "SonarQube",
                    "Python",
                    "Bash",
                    "Ansible",
                    "Linux",
                  ].map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Compact Experience History */}
              <div className="hr-section">
                <span className="hr-section-label">EXPERIENCE SUMMARY</span>
                <div className="hr-exp-list">
                  {experience.map((job) => (
                    <div className="hr-exp-row" key={job.company}>
                      <div>
                        <b>{job.role}</b>
                        <small>{job.company}</small>
                      </div>
                      <span className="hr-exp-period">{job.period}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-actions">
                <a className="btn btn-primary" href={PROFILE.resume} download>
                  <Download size={15} /> Download Resume
                </a>
                <button
                  className="btn btn-glass"
                  onClick={() => copyText(PROFILE.email, "Email")}
                >
                  <Copy size={15} /> Copy Email
                </button>
                <button
                  className="btn btn-glass"
                  onClick={() => copyText(PROFILE.phone, "Phone")}
                >
                  <Phone size={15} /> Copy Phone
                </button>
                <a
                  className="btn btn-ghost"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={15} /> LinkedIn
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="modal-card"
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 18 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="modal-close"
                onClick={() => setSelectedProject(null)}
              >
                <X size={18} />
              </button>
              <span className="section-index">
                {selectedProject.number} / {selectedProject.type}
              </span>
              <h3>{selectedProject.title}</h3>
              <p className="modal-summary">{selectedProject.summary}</p>
              <div className="arch-flow">
                <span className="arch-label">ARCHITECTURE FLOW</span>
                <code>{selectedProject.architecture}</code>
              </div>
              <ul className="modal-points">
                {selectedProject.points.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={15} className="c-green" /> {pt}
                  </li>
                ))}
              </ul>
              <div className="tag-list">
                {selectedProject.tags.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Palette (Ctrl+K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
          >
            <motion.div
              className="cmd-card"
              initial={{ opacity: 0, y: -16, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cmd-input-row">
                <Search size={16} className="c-muted" />
                <input
                  autoFocus
                  value={cmdQuery}
                  onChange={(e) => setCmdQuery(e.target.value)}
                  placeholder="Jump to section or run an action..."
                />
                <kbd>ESC</kbd>
              </div>
              <div className="cmd-list">
                {cmdActions.map((act) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={act.label}
                      className="cmd-item"
                      onClick={() => {
                        act.action();
                        setCmdOpen(false);
                      }}
                    >
                      <Icon size={15} />
                      <span>{act.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
