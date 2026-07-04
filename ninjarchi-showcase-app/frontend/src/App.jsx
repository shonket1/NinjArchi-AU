import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ReactFlow, Controls, Background } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { initialNodes, initialEdges } from './DependencyData';
import { Terminal, Shield, Cpu, Play, Search, Target, ShieldCheck, CheckCircle2, BookOpen, Layers, Plus, Upload, GitMerge, FileJson, Database, FileText, AlertTriangle, Download, MessageSquare, Send, Info, X, RefreshCw } from 'lucide-react';
import './App.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const DEFAULT_SCENARIOS = [
  {
    id: 'smartgrants',
    title: 'Service NSW "SmartGrants"',
    description: 'AI-assisted grant application screener handling citizen PII.',
    context: {
      agency: 'Service NSW',
      dataClassification: 'OFFICIAL:Sensitive',
      keyChallenges: ['Privacy Act (APPs)', 'NSW AIAF', 'Essential Eight'],
      description: 'Replacing a legacy manual system with an AI-driven triage platform.'
    }
  },
  {
    id: 'tfnsw',
    title: 'TfNSW Intelligent Tolling Data Lake',
    description: 'Massive cloud migration for real-time toll processing.',
    context: {
      agency: 'Transport for NSW',
      dataClassification: 'PROTECTED',
      keyChallenges: ['Data Sovereignty (HCF)', 'CPS 230 Resilience'],
      description: 'Migrating legacy on-prem databases to a modern Azure data lake.'
    }
  },
  {
    id: 'nswhealth',
    title: 'NSW Health EMR Modernisation',
    description: 'Clinical health records SaaS procurement.',
    context: {
      agency: 'NSW Health',
      dataClassification: 'PROTECTED (Health Info)',
      keyChallenges: ['BuyICT Panels', 'SME Targets', 'Clinical Data Protection'],
      description: 'Evaluating COTS SaaS vendors for a state-wide EMR rollout.'
    }
  }
];

const FEATURED_COMMANDS = [
  { cmd: '/ninjarchi.sbc', title: 'Strategic Business Case', desc: 'Generate a business case aligned with Australia Benefit Realisation & NSW Treasury TPG24-29.', icon: <Target size={24} color="#3b82f6"/> },
  { cmd: '/ninjarchi.principles', title: 'Architecture Principles', desc: 'Define guiding principles aligned to Australian Government Architecture (AGA).', icon: <BookOpen size={24} color="#10b981"/> },
  { cmd: '/ninjarchi.data-model', title: 'Logical Data Model', desc: 'Define entities and relationships mapping PII classifications.', icon: <Database size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.hld-review', title: 'High Level Design', desc: 'Generate the primary architecture blueprint and conceptual models.', icon: <Layers size={24} color="#8b5cf6"/> },
  { cmd: '/ninjarchi.adr', title: 'Decision Record (ADR)', desc: 'Document an architecture decision using standard ADR formatting.', icon: <FileText size={24} color="#0ea5e9"/> },
  { cmd: '/ninjarchi.buyict', title: 'BuyICT Market Scan', desc: 'Evaluate vendors on the DTA BuyICT Cloud Marketplace enforcing 20% SME targets.', icon: <Search size={24} color="#ec4899"/> },
  { cmd: '/ninjarchi.risk', title: 'Threat & Risk Model', desc: 'Conduct a STRIDE threat model targeting Australian-specific threat vectors.', icon: <AlertTriangle size={24} color="#ef4444"/> },
  { cmd: '/ninjarchi.au-nsw-ai', title: 'NSW AI Assurance', desc: 'Perform a mandatory NSW AI Assurance Framework (AIAF) assessment.', icon: <Cpu size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.au-privacy', title: '13 APP Compliance (Audit Tool)', desc: 'Audit architectures against the 13 Australian Privacy Principles (APPs) to find gaps.', icon: <Shield size={24} color="#10b981"/> },
  { cmd: '/ninjarchi.au-essential8', title: 'ACSC Essential Eight', desc: 'Principal-level audit of the architecture against the Essential Eight Maturity Model.', icon: <ShieldCheck size={24} color="#ef4444"/> },
  { cmd: '/ninjarchi.au-dta', title: 'DTA Service Standard', desc: 'Audit against the 10 criteria of the DTA Digital Service Standard V2.0.', icon: <CheckCircle2 size={24} color="#06b6d4"/> },
  { cmd: '/ninjarchi.au-data-sovereignty', title: 'Data Sovereignty (HCF)', desc: 'Evaluate cloud hosting against the DTA Hosting Certification Framework.', icon: <Layers size={24} color="#f43f5e"/> },
  { cmd: '/ninjarchi.roadmap', title: 'Delivery Roadmap', desc: 'Sequence delivery strictly aligned with DTA Alpha/Beta/Live phases.', icon: <Play size={24} color="#84cc16"/> }
];

const EXTENDED_COMMANDS = [
  { cmd: '/ninjarchi.requirements', title: 'Requirements', desc: 'Capture functional and non-functional requirements with traceability.', icon: <FileText size={24} color="#6366f1"/> },
  { cmd: '/ninjarchi.stakeholders', title: 'Stakeholder Analysis', desc: 'Map stakeholders, DDaT roles, SES Bands, and RACI matrices.', icon: <Target size={24} color="#14b8a6"/> },
  { cmd: '/ninjarchi.strategy', title: 'Architecture Strategy', desc: 'Define the strategic direction and technology alignment.', icon: <Layers size={24} color="#a855f7"/> },
  { cmd: '/ninjarchi.plan', title: 'Project Plan', desc: 'Generate a phased project plan with milestones and resource allocation.', icon: <Play size={24} color="#22c55e"/> },
  { cmd: '/ninjarchi.backlog', title: 'Agile Backlog', desc: 'Generate epics, stories, and acceptance criteria for agile delivery.', icon: <BookOpen size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.dld-review', title: 'Detailed Low-Level Design', desc: 'Review and generate detailed low-level design documentation.', icon: <Database size={24} color="#ec4899"/> },
  { cmd: '/ninjarchi.dfd', title: 'Data Flow Diagram', desc: 'Generate data flow diagrams for threat modeling and compliance.', icon: <GitMerge size={24} color="#06b6d4"/> },
  { cmd: '/ninjarchi.devops', title: 'DevSecOps Pipeline', desc: 'Define CI/CD pipeline strategy with security gates and automation.', icon: <Terminal size={24} color="#84cc16"/> },
  { cmd: '/ninjarchi.pia', title: 'Privacy Impact Assessment (Document Generator)', desc: 'Generates the formal PIA document based on a validated architecture.', icon: <Shield size={24} color="#10b981"/> },
  { cmd: '/ninjarchi.ism', title: 'ISM Security Controls', desc: 'Map controls to Australian ISM control families for IRAP assessment.', icon: <ShieldCheck size={24} color="#ef4444"/> },
  { cmd: '/ninjarchi.au-irap', title: 'IRAP Assessment', desc: 'Full IRAP assessment preparation aligned to ISM and PSPF.', icon: <Shield size={24} color="#f43f5e"/> },
  { cmd: '/ninjarchi.cps-230', title: 'APRA CPS 230 Resilience', desc: 'Operational resilience planning for APRA-regulated entities.', icon: <ShieldCheck size={24} color="#f97316"/> },
  { cmd: '/ninjarchi.soci', title: 'SOCI Act Compliance', desc: 'Critical infrastructure audit under SOCI Act 2018.', icon: <AlertTriangle size={24} color="#ef4444"/> },
  { cmd: '/ninjarchi.finops', title: 'FinOps & Cloud Costs', desc: 'Cloud cost optimization and TCO analysis.', icon: <Target size={24} color="#22d3ee"/> },
  { cmd: '/ninjarchi.au-ai-ethics', title: 'AI Assurance Assessment (AIAF)', desc: 'Evaluate AI systems against the NSW AI Assurance Framework.', icon: <Cpu size={24} color="#a855f7"/> },
  { cmd: '/ninjarchi.aiaf', title: 'AI Assurance Framework', desc: 'Full AI Assurance Framework assessment and documentation.', icon: <Cpu size={24} color="#6366f1"/> },
  { cmd: '/ninjarchi.au-cpr', title: 'Commonwealth Procurement', desc: 'Validate against Commonwealth Procurement Rules.', icon: <Search size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.au-nsw-daf', title: 'NSW DAF Assessment', desc: 'NSW Digital Assessment Framework compliance evaluation.', icon: <CheckCircle2 size={24} color="#14b8a6"/> },
  { cmd: '/ninjarchi.tdif', title: 'TDIF Identity', desc: 'Trusted Digital Identity Framework assessment.', icon: <Shield size={24} color="#0ea5e9"/> },
  { cmd: '/ninjarchi.statement-of-work', title: 'Statement of Work', desc: 'Auto-generate SOW deliverables for vendor contracts.', icon: <FileText size={24} color="#8b5cf6"/> },
  { cmd: '/ninjarchi.wardley', title: 'Wardley Map', desc: 'Generate strategic Wardley Maps for technology positioning.', icon: <GitMerge size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.analyze', title: 'Architecture Analysis', desc: 'Deep-dive analysis of existing architecture artifacts.', icon: <Search size={24} color="#3b82f6"/> },
  { cmd: '/ninjarchi.evaluate', title: 'Vendor Evaluation', desc: 'Weighted scoring evaluation of vendor proposals.', icon: <CheckCircle2 size={24} color="#10b981"/> },
  { cmd: '/ninjarchi.research', title: 'Research & Discovery', desc: 'Conduct research on technologies, patterns, and standards.', icon: <Search size={24} color="#a855f7"/> },
  { cmd: '/ninjarchi.conformance', title: 'Conformance Assessment', desc: 'Assess conformance against architecture principles.', icon: <CheckCircle2 size={24} color="#f43f5e"/> },
  { cmd: '/ninjarchi.data-mesh-contract', title: 'Data Mesh Contract', desc: 'Generate data product contracts for mesh architectures.', icon: <Database size={24} color="#06b6d4"/> },
  { cmd: '/ninjarchi.datascout', title: 'Data Scout', desc: 'Discover Australian Government open data sources.', icon: <Search size={24} color="#22c55e"/> },
  { cmd: '/ninjarchi.mlops', title: 'MLOps Pipeline', desc: 'Define ML operations pipeline and model governance.', icon: <Cpu size={24} color="#ec4899"/> },
  { cmd: '/ninjarchi.platform-design', title: 'Platform Design', desc: 'Design multi-sided platform architectures.', icon: <Layers size={24} color="#f97316"/> },
  { cmd: '/ninjarchi.framework', title: 'Framework Design', desc: 'Design and document custom governance frameworks.', icon: <BookOpen size={24} color="#6366f1"/> },
  { cmd: '/ninjarchi.framework-comparison', title: 'Framework Comparison', desc: 'Compare governance and architecture frameworks.', icon: <BookOpen size={24} color="#14b8a6"/> },
  { cmd: '/ninjarchi.maturity-model', title: 'Maturity Model', desc: 'Generate capability maturity assessments.', icon: <Target size={24} color="#a855f7"/> },
  { cmd: '/ninjarchi.glossary', title: 'Glossary', desc: 'Generate a project glossary of terms and acronyms.', icon: <BookOpen size={24} color="#0ea5e9"/> },
  { cmd: '/ninjarchi.narrative', title: 'Architecture Narrative', desc: 'Generate a prose narrative of the architecture.', icon: <FileText size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.deck', title: 'Presentation Deck', desc: 'Generate presentation slide content from artifacts.', icon: <Layers size={24} color="#ec4899"/> },
  { cmd: '/ninjarchi.traceability', title: 'Traceability Matrix', desc: 'Map requirements to design decisions and test cases.', icon: <GitMerge size={24} color="#ef4444"/> },
  { cmd: '/ninjarchi.principles-compliance', title: 'Principles Compliance', desc: 'Audit architecture against defined principles.', icon: <CheckCircle2 size={24} color="#22c55e"/> },
  { cmd: '/ninjarchi.health', title: 'Project Health Check', desc: 'Assess overall project health and artifact completeness.', icon: <ShieldCheck size={24} color="#10b981"/> },
  { cmd: '/ninjarchi.aws-research', title: 'AWS Research', desc: 'Research AWS services for Australian Government workloads.', icon: <Layers size={24} color="#f97316"/> },
  { cmd: '/ninjarchi.aws-resilience', title: 'AWS Resilience', desc: 'Design multi-AZ/multi-region resilience on AWS.', icon: <ShieldCheck size={24} color="#f97316"/> },
  { cmd: '/ninjarchi.azure-research', title: 'Azure Research', desc: 'Research Azure services for Australian Government workloads.', icon: <Layers size={24} color="#0ea5e9"/> },
  { cmd: '/ninjarchi.gcp-research', title: 'GCP Research', desc: 'Research GCP services for Australian Government workloads.', icon: <Layers size={24} color="#22c55e"/> },
  { cmd: '/ninjarchi.austender-search', title: 'AusTender Search', desc: 'Search AusTender for procurement opportunities.', icon: <Search size={24} color="#a855f7"/> },
  { cmd: '/ninjarchi.tga-samd', title: 'TGA SaMD', desc: 'Software as a Medical Device regulatory assessment.', icon: <Shield size={24} color="#ef4444"/> },
  { cmd: '/ninjarchi.cdr', title: 'Consumer Data Right', desc: 'CDR compliance assessment for open banking/energy.', icon: <Database size={24} color="#3b82f6"/> },
  { cmd: '/ninjarchi.operationalize', title: 'Operationalize', desc: 'Define operational readiness and transition plans.', icon: <Play size={24} color="#14b8a6"/> },
  { cmd: '/ninjarchi.onboard', title: 'Team Onboarding', desc: 'Generate onboarding documentation for new team members.', icon: <BookOpen size={24} color="#f59e0b"/> },
  { cmd: '/ninjarchi.docs-site', title: 'Documentation Site', desc: 'Scaffold a documentation site from architecture artifacts.', icon: <FileText size={24} color="#8b5cf6"/> },
  { cmd: '/ninjarchi.board-export', title: 'Board Report', desc: 'Export architecture summary for board-level reporting.', icon: <Download size={24} color="#06b6d4"/> },
  { cmd: '/ninjarchi.cmdb-export', title: 'CMDB Export', desc: 'Export architecture data for CMDB integration.', icon: <Database size={24} color="#84cc16"/> },
  { cmd: '/ninjarchi.diagram', title: 'Architecture Diagram', desc: 'Generate architecture diagrams in Mermaid or PlantUML.', icon: <GitMerge size={24} color="#ec4899"/> },
  { cmd: '/ninjarchi.init', title: 'Initialize Project', desc: 'Scaffold a new NinjArchi project structure.', icon: <Plus size={24} color="#3b82f6"/> },
];

const ALL_COMMANDS = [...FEATURED_COMMANDS, ...EXTENDED_COMMANDS];


const WORKFLOW_STEPS = [
  { id: 'sbc', command: 'sbc', title: 'Gate 1: Business Case', icon: <Target size={20} color="#3b82f6" />, description: 'Run /ninjarchi.sbc' },
  { id: 'buyict', command: 'buyict', title: 'Gate 2: Procurement', icon: <Search size={20} color="#8b5cf6" />, description: 'Run /ninjarchi.buyict' },
  { id: 'privacy', command: 'au-privacy', title: 'Gate 3: Privacy & Security', icon: <Shield size={20} color="#10b981" />, description: 'Run /ninjarchi.au-privacy' },
  { id: 'ai', command: 'au-nsw-ai', title: 'Gate 4: AI Governance', icon: <Cpu size={20} color="#f59e0b" />, description: 'Run /ninjarchi.au-nsw-ai' }
];

function App() {
  const [scenarios, setScenarios] = useState(DEFAULT_SCENARIOS);
  const [activeTab, setActiveTab] = useState('workflow'); // 'workflow', 'library', 'dependency', 'new_project', 'chat'
  const [activeScenario, setActiveScenario] = useState(DEFAULT_SCENARIOS[0]);
  const [activeStep, setActiveStep] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  // Chat State
  const [chatMessages, setChatMessages] = useState([
    { role: 'ai', content: "Welcome to NinjArchi. I am your Compliance Assistant. How can I help you today?" }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [useStrictMode, setUseStrictMode] = useState(false);
  const [useLlmCouncil, setUseLlmCouncil] = useState(false);
  const [showModeInfoModal, setShowModeInfoModal] = useState(false);
  const [activeChatAgent, setActiveChatAgent] = useState('dta');
  const [selectedNode, setSelectedNode] = useState(null);
  const [viewingPrompt, setViewingPrompt] = useState(null);
  const [commandSearch, setCommandSearch] = useState('');
  const [showExtendedCommands, setShowExtendedCommands] = useState(false);

  const chatAgents = [
    { id: 'dta', name: 'DTA Assessor', role: 'Digital Service Standard v2.0' },
    { id: 'irap', name: 'IRAP Auditor', role: 'ISM & PSPF Compliance' },
    { id: 'privacy', name: 'Privacy Architect', role: '13 APPs & Privacy Act' },
    { id: 'cps230', name: 'Resilience Assessor', role: 'APRA CPS 230' },
    { id: 'buyict', name: 'Cloud Procurement Officer', role: 'BuyICT & Cloud-First' },
    { id: 'au-nsw-ai', name: 'AI Assurance Lead', role: 'NSW AIAF & OAIC' },
    { id: 'data-sovereignty', name: 'Data Sovereignty Officer', role: 'Hosting Certification (HCF)' },
    { id: 'soci', name: 'Critical Infrastructure Validator', role: 'SOCI Act 2018' },
    { id: 'finops', name: 'FinOps Analyst', role: 'Cloud Cost Optimization' },
    { id: 'start', name: 'NinjArchi Navigator', role: 'Onboarding & Workflows (/start)' },
    { id: 'init', name: 'Project Scaffolder', role: 'Folder Initialization (/init)' },
    { id: 'principles', name: 'Principal Architect', role: 'Architecture Principles (/principles)' }
  ];

  const SAMPLE_QUESTIONS = {
    dta: [
      "How does my CRM align with the DTA 'Understand users' criteria?",
      "What are the requirements for the DTA Discovery Phase?"
    ],
    irap: [
      "Does HTTP internal communication violate ISM PROTECTED guidelines?",
      "What are the Essential Eight requirements for patching?"
    ],
    privacy: [
      "What are the APP 12 implications for storing passports in S3?",
      "How do we handle a data breach under the NDB scheme?"
    ],
    cps230: [
      "What is the required Maximum Tolerable Period of Disruption (MTPD)?",
      "How do we map our critical operations to CPS 230?"
    ],
    buyict: [
      "Does this vendor meet the 20% SME sourcing target?",
      "Are there Cloud-First implications for an on-prem deployment?"
    ],
    'au-nsw-ai': [
      "How do we prove explainability for this automated decision-making (ADM) model?",
      "What are the human-in-the-loop requirements under the NSW AIAF?"
    ],
    'data-sovereignty': [
      "Is AWS Sydney considered 'Certified Strategic' under the HCF?",
      "Can we transfer this data offshore for analytics processing?"
    ],
    soci: [
      "Does our new utility portal fall under the SOCI Act?",
      "What are the mandatory 12-hour cyber incident reporting rules?"
    ],
    finops: [
      "How can we optimize our cloud spend via reserved instances?",
      "What is the total cost of ownership (TCO) for this multi-region failover?"
    ],
    start: [
      "I'm new to NinjArchi — where should I begin?",
      "What commands are available for a DTA assessment?"
    ],
    init: [
      "Scaffold my project folder structure for a new government engagement.",
      "What folders do I need for a Privacy Impact Assessment project?"
    ],
    principles: [
      "Generate a DTA-aligned Architecture Principles document for my cloud migration.",
      "What are the mandatory architecture principles for NSW government systems?"
    ]
  };

  const handleChatSubmit = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userInput = chatInput;
    const newChatHistory = [...chatMessages, { role: 'user', content: userInput }];
    setChatMessages(newChatHistory);
    setChatInput('');
    setIsTyping(true);

    try {
      const agentRole = chatAgents.find(a => a.id === activeChatAgent).role;
      const response = await fetch(`${API_BASE}/api/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command: activeChatAgent,
          useStrictMode: useStrictMode,
          chatHistory: newChatHistory,
          projectContext: { 
            description: userInput, 
            agency: "Unknown", 
            dataClassification: "Unknown", 
            keyChallenges: [agentRole] 
          }
        })
      });

      const data = await response.json();
      if (data.error) {
        setChatMessages(prev => [...prev, { role: 'ai', content: `**Error:** ${data.error}` }]);
      } else {
        setChatMessages(prev => [...prev, { role: 'ai', content: data.output }]);
      }
    } catch (err) {
      setChatMessages(prev => [...prev, { role: 'ai', content: `**Connection Error:** Make sure the backend server is running at ${API_BASE}. (${err.message})` }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Form State
  const [formAgency, setFormAgency] = useState('');
  const [formClass, setFormClass] = useState('OFFICIAL');
  const [formChallenges, setFormChallenges] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [selectedDocs, setSelectedDocs] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  const executeCommand = async (commandId, context) => {
    setActiveStep(commandId);
    setLoading(true);
    setResult('');

    try {
      const response = await fetch(`${API_BASE}/api/execute`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          command: commandId.replace('/ninjarchi.', ''),
          projectContext: context,
          useStrictMode: useStrictMode
        })
      });

      const data = await response.json();
      if (data.error) {
        setResult(`**Error:** ${data.error}`);
      } else {
        setResult(data.output);
      }
    } catch (err) {
      setResult(`**Connection Error:** Make sure the backend server is running at ${API_BASE}. (${err.message})`);
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target.result);
        setFormTitle(json.title || 'Imported Project');
        setFormDesc(json.description || '');
        setFormAgency(json.agency || '');
        setFormClass(json.dataClassification || 'OFFICIAL');
        setFormChallenges(Array.isArray(json.keyChallenges) ? json.keyChallenges.join(', ') : (json.keyChallenges || ''));
      } catch (err) {
        alert("Invalid JSON file uploaded.");
      }
    };
    reader.readAsText(file);
  };

  const handleDocSelection = (e) => {
    const files = Array.from(e.target.files);
    setSelectedDocs([...selectedDocs, ...files]);
  };

  const removeDoc = (index) => {
    setSelectedDocs(selectedDocs.filter((_, i) => i !== index));
  };

  const saveCustomProject = async () => {
    if (!formTitle) return alert("Title is required");
    
    setIsUploading(true);
    let referenceFiles = [];

    if (selectedDocs.length > 0) {
      const formData = new FormData();
      selectedDocs.forEach(file => {
        formData.append('documents', file);
      });

      try {
        const res = await fetch(`${API_BASE}/api/upload`, {
          method: 'POST',
          body: formData
        });
        const data = await res.json();
        if (data.files) {
          referenceFiles = data.files;
        } else {
          alert('Error uploading documents: ' + data.error);
        }
      } catch (err) {
        alert('Failed to connect to backend upload endpoint.');
      }
    }

    const newProject = {
      id: 'custom-' + Date.now(),
      title: formTitle,
      description: formDesc,
      context: {
        agency: formAgency,
        dataClassification: formClass,
        keyChallenges: formChallenges.split(',').map(s => s.trim()).filter(Boolean),
        description: formDesc,
        referenceFiles: referenceFiles
      }
    };

    setScenarios([newProject, ...scenarios]);
    setActiveScenario(newProject);
    setActiveTab('workflow');
    setIsUploading(false);
    setSelectedDocs([]);
  };

  const exportToDoc = (filename, elementId = 'export-content') => {
    const contentElement = document.getElementById(elementId);
    if (!contentElement) return;
    
    const content = contentElement.innerHTML;
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'></head><body>";
    const footer = "</body></html>";
    const sourceHTML = header + content + footer;
    
    const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
    const fileDownload = document.createElement("a");
    document.body.appendChild(fileDownload);
    fileDownload.href = source;
    fileDownload.download = `${filename.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.doc`;
    fileDownload.click();
    document.body.removeChild(fileDownload);
  };

  const fetchPromptDetails = async () => {
    if (!selectedNode) return;
    
    // Extract the command name from the label (e.g. "/ninjarchi.au-privacy\n(13 APPs Compliance)")
    const commandLine = selectedNode.data.label.split('\n')[0];
    const commandId = commandLine.replace('/ninjarchi.', '').trim();

    try {
      setViewingPrompt({ loading: true, content: null, title: commandId });
      const response = await fetch(`${API_BASE}/api/prompt/${commandId}`);
      const data = await response.json();
      
      if (data.error) {
        setViewingPrompt({ loading: false, content: `**Error:** ${data.error}`, title: commandId });
      } else {
        setViewingPrompt({ loading: false, content: data.content, title: commandId });
      }
    } catch (err) {
      setViewingPrompt({ loading: false, content: `**Connection Error:** Make sure the backend server is running. (${err.message})`, title: commandId });
    }
  };

  return (
    <div className="app-container">
      {/* UI Demo Banner */}
      <div style={{ background: '#f59e0b', color: '#000', textAlign: 'center', padding: '6px', fontWeight: 'bold', fontSize: '13px', position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1000, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
        <AlertTriangle size={16} /> Demonstration Environment: Cannot write files to disk. Only 1 of 23 security hooks active.
      </div>
      
      {/* Left Sidebar */}
      <div className="sidebar glass-panel">
        <div className="sidebar-header">
          <h1><Terminal size={24} color="#3b82f6" /> <span>NinjArchi</span></h1>
        </div>

        <div className="tab-switcher">
          <button className={`tab-btn ${activeTab === 'workflow' ? 'active' : ''}`} onClick={() => setActiveTab('workflow')} data-tooltip-right="Project Workflows">
            <Target size={16}/>
          </button>
          <button className={`tab-btn ${activeTab === 'library' ? 'active' : ''}`} onClick={() => setActiveTab('library')} data-tooltip-right="Command Library">
            <BookOpen size={16}/>
          </button>
          <button className={`tab-btn ${activeTab === 'dependency' ? 'active' : ''}`} onClick={() => setActiveTab('dependency')} data-tooltip-right="Dependency Map">
            <GitMerge size={16}/>
          </button>
          <button className={`tab-btn ${activeTab === 'chat' ? 'active' : ''}`} onClick={() => setActiveTab('chat')} data-tooltip-right="Chat Assistant">
            <MessageSquare size={16}/>
          </button>
        </div>
        
        {(activeTab === 'workflow' || activeTab === 'library' || activeTab === 'new_project') && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', marginBottom: '0.5rem' }}>
              <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px', margin: 0 }}>
                Select Scenario
              </h2>
              <button 
                className="add-project-btn" 
                onClick={() => setActiveTab('new_project')}
                data-tooltip="Create a Custom Project"
              >
                <Plus size={14} /> New
              </button>
            </div>
            
            <div className="scenario-list">
              {scenarios.map(scenario => (
                <div 
                  key={scenario.id} 
                  className={`scenario-card ${activeScenario.id === scenario.id && activeTab !== 'new_project' ? 'active' : ''}`}
                  onClick={() => {
                    setActiveScenario(scenario);
                    if (activeTab === 'new_project') setActiveTab('workflow');
                    setResult('');
                    setActiveStep(null);
                  }}
                >
                  <h3>{scenario.title}</h3>
                  <p>{scenario.description}</p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Main Content Area */}
      <div className="main-content glass-panel">
        
        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid #ef4444', borderRadius: '8px', padding: '1rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '0.75rem', color: '#fca5a5', fontSize: '0.85rem', lineHeight: '1.4' }}>
          <AlertTriangle size={20} style={{ minWidth: '20px', marginTop: '2px' }} />
          <div>
            <strong>Disclaimer & Terms of Use (July 2026):</strong> This is a personal, non-commercial open-source project and is not affiliated with the author's employer. Outputs are generated by AI, may contain hallucinations, and do not constitute certified compliance or legal advice. All results must be verified against official regulatory sources. Do not input classified, highly sensitive, or Personally Identifiable Information (PII) into unapproved LLM endpoints.
          </div>
        </div>

        {activeTab === 'new_project' ? (
          <div className="builder-container">
            <div className="content-header">
              <h2>Custom Project Builder</h2>
              <p>Define your own architecture context or upload a configuration file.</p>
            </div>
            
            <div className="form-layout">
              <div style={{ display: 'flex', gap: '1rem', width: '100%' }}>
                <div className="upload-zone" style={{ flex: 1 }}>
                  <input type="file" accept=".json" id="file-upload" onChange={handleFileUpload} hidden />
                  <label htmlFor="file-upload" className="upload-label" style={{ padding: '2rem' }} data-tooltip="Upload an existing context.json">
                    <FileJson size={28} color="var(--accent-purple)" style={{ marginBottom: '0.5rem' }} />
                    <h3 style={{ fontSize: '1.1rem' }}>Upload config.json</h3>
                    <p style={{ fontSize: '0.8rem' }}>Auto-populate form fields.</p>
                  </label>
                </div>

                <div className="upload-zone" style={{ flex: 1 }}>
                  <input type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" id="doc-upload" onChange={handleDocSelection} hidden />
                  <label htmlFor="doc-upload" className="upload-label" style={{ padding: '2rem', borderColor: 'var(--accent-green)' }} data-tooltip="Attach PPTs and PDFs for the AI to read">
                    <Upload size={28} color="var(--accent-green)" style={{ marginBottom: '0.5rem' }} />
                    <h3 style={{ fontSize: '1.1rem' }}>Reference Docs</h3>
                    <p style={{ fontSize: '0.8rem' }}>PDFs, PPTs, DOCs for AI context.</p>
                  </label>
                </div>
              </div>

              {selectedDocs.length > 0 && (
                <div className="selected-docs-list">
                  <h4 style={{ marginTop: 0, marginBottom: '0.5rem', color: 'var(--text-muted)' }}>Attached Reference Documents:</h4>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedDocs.map((doc, idx) => (
                      <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '6px' }}>
                        <span><FileText size={14} style={{ marginRight: '0.5rem' }}/> {doc.name}</span>
                        <button onClick={() => removeDoc(idx)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }}>✕</button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="form-grid">
                <div className="form-group">
                  <label>Project Title</label>
                  <input type="text" value={formTitle} onChange={e => setFormTitle(e.target.value)} placeholder="e.g. My Secret Project" />
                </div>
                <div className="form-group">
                  <label>Agency / Department</label>
                  <input type="text" value={formAgency} onChange={e => setFormAgency(e.target.value)} placeholder="e.g. Department of Defence" />
                </div>
                <div className="form-group">
                  <label>Data Classification</label>
                  <select value={formClass} onChange={e => setFormClass(e.target.value)}>
                    <option value="OFFICIAL">OFFICIAL</option>
                    <option value="OFFICIAL:Sensitive">OFFICIAL:Sensitive</option>
                    <option value="PROTECTED">PROTECTED</option>
                    <option value="SECRET">SECRET</option>
                  </select>
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Key Challenges (comma separated)</label>
                  <input type="text" value={formChallenges} onChange={e => setFormChallenges(e.target.value)} placeholder="e.g. Essential Eight, APPs, Data Sovereignty" />
                </div>
                <div className="form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Project Description</label>
                  <textarea rows="3" value={formDesc} onChange={e => setFormDesc(e.target.value)} placeholder="A brief summary of the architecture goals..."></textarea>
                </div>
              </div>
              
              <button className="save-btn" onClick={saveCustomProject} disabled={isUploading}>
                {isUploading ? 'Uploading to Gemini...' : 'Create Custom Project'}
              </button>
            </div>
          </div>
        ) : activeTab === 'workflow' ? (
          <>
            <div className="content-header">
              <h2>{activeScenario.title}</h2>
              <p>Classification: <strong style={{ color: '#10b981' }}>{activeScenario.context.dataClassification}</strong> | Challenges: {activeScenario.context.keyChallenges.join(', ')}</p>
            </div>

            <div className="workflow-container">
              {/* Steps Timeline */}
              <div className="workflow-steps">
                <h3 style={{ margin: '0 0 1rem 0', fontSize: '1rem' }}>Architecture Lifecycle</h3>
                {WORKFLOW_STEPS.map(step => (
                  <button 
                    key={step.id} 
                    className={`step-btn ${activeStep === step.command ? 'active' : ''}`}
                    onClick={() => executeCommand(step.command, activeScenario.context)}
                    data-tooltip={`Execute command: /ninjarchi.${step.command}`}
                  >
                    <div className="step-icon">{step.icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{step.title}</div>
                      <div className="terminal-badge"><Play size={12}/> {step.description}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Artifact Viewer */}
              <div className="result-viewer">
                {loading ? (
                  <div className="loading-state">
                    <div className="spinner"></div>
                    <h3 style={{ color: 'var(--accent-blue)', margin: 0 }}>NinjArchi is synthesizing...</h3>
                    <p style={{ color: 'var(--text-muted)', margin: 0 }}>Consulting DTA guidelines, BuyICT panels, and Privacy Act 1988.</p>
                  </div>
                ) : result ? (
                  <div className="markdown-container" style={{ position: 'relative' }}>
                    <button 
                      onClick={() => exportToDoc(activeScenario.title)}
                      className="export-btn"
                      data-tooltip="Save output as a Microsoft Word document"
                    >
                      <Download size={18} /> Export to Word
                    </button>
                    <div id="export-content" className="markdown-body">
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
                    </div>
                  </div>
                ) : (
                  <div className="empty-state">
                    <ShieldCheck size={48} color="rgba(255,255,255,0.2)" />
                    <h2>Ready to Generate</h2>
                    <p>Select a lifecycle step on the left to execute a NinjArchi command via the Gemini API.</p>
                  </div>
                )}
              </div>
            </div>
          </>
        ) : activeTab === 'dependency' ? (
          <div className="builder-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh', padding: 0 }}>
            <div className="content-header" style={{ padding: '2rem 2rem 1rem 2rem' }}>
              <h2>Interactive Dependency Matrix</h2>
              <p>Zoom and pan to explore the structural sequence of the NinjArchi ecosystem.</p>
            </div>
            
            <div style={{ flex: 1, position: 'relative' }}>
              <ReactFlow 
                nodes={initialNodes} 
                edges={initialEdges}
                fitView
                colorMode="dark"
                onNodeClick={(_, node) => setSelectedNode(node)}
                onPaneClick={() => setSelectedNode(null)}
              >
                <Background color="#00f0ff" gap={16} size={1} />
                <Controls />
              </ReactFlow>

              {selectedNode && (
                <div style={{
                  position: 'absolute',
                  top: '20px',
                  right: '20px',
                  width: '300px',
                  background: 'rgba(20, 20, 30, 0.95)',
                  border: '1px solid var(--accent-blue)',
                  borderRadius: '12px',
                  padding: '1.5rem',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                  zIndex: 10,
                  backdropFilter: 'blur(10px)',
                  color: '#fff'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1rem', color: 'var(--accent-blue)', whiteSpace: 'pre-wrap' }}>
                      {selectedNode.data.label}
                    </h3>
                    <button onClick={() => setSelectedNode(null)} style={{ background: 'transparent', border: 'none', color: '#888', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem', lineHeight: '1.5', color: '#ccc', marginBottom: '1rem' }}>
                    {selectedNode.data.description}
                  </p>
                  <button 
                    onClick={fetchPromptDetails}
                    style={{
                      width: '100%',
                      padding: '0.6rem',
                      background: 'rgba(0, 240, 255, 0.1)',
                      border: '1px solid rgba(0, 240, 255, 0.3)',
                      color: 'var(--accent-blue)',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem'
                    }}
                  >
                    <Search size={16} /> Inspect Prompt Template
                  </button>
                </div>
              )}
              
              {/* Prompt Viewer Modal */}
              {viewingPrompt && (
                <div className="library-result-modal" style={{ zIndex: 100 }}>
                  <div className="modal-content glass-panel" style={{ width: '80%', height: '80vh', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border-color)', alignItems: 'center' }}>
                      <h3 style={{ margin: 0, color: 'var(--accent-blue)' }}>
                        <Terminal size={18} style={{ verticalAlign: 'middle', marginRight: '0.5rem' }} />
                        {viewingPrompt.title}.md
                      </h3>
                      <button className="close-btn" style={{ position: 'relative', top: 0, right: 0 }} onClick={() => setViewingPrompt(null)}>✕ Close Inspector</button>
                    </div>
                    <div className="markdown-body" style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', background: '#0a0a0f' }}>
                      {viewingPrompt.loading ? (
                        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                          <div className="spinner"></div>
                        </div>
                      ) : (
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>
                          {`\`\`\`markdown\n${viewingPrompt.content}\n\`\`\``}
                        </ReactMarkdown>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : activeTab === 'chat' ? (
          <div className="chat-container">
            <div className="chat-header">
              <div>
                <h2>Consult an Architect</h2>
                <p>Chat directly with specialized framework evaluators.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <div className="toggle-group" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem' }}>
                  
                  {/* Strict Mode Toggle */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} title="Strict Mode ON: Generates formal, compliant architecture documents (Markdown). OFF: Provides casual, lightweight chatbot advice for this domain.">
                    <div 
                      onClick={() => setUseStrictMode(!useStrictMode)}
                      style={{
                        width: '36px', height: '20px', borderRadius: '10px', 
                        background: useStrictMode ? 'var(--accent-blue)' : '#4b5563',
                        position: 'relative', cursor: 'pointer', transition: 'background 0.3s'
                      }}>
                      <div style={{
                        width: '16px', height: '16px', borderRadius: '50%', background: '#fff',
                        position: 'absolute', top: '2px', left: useStrictMode ? '18px' : '2px',
                        transition: 'left 0.3s'
                      }} />
                    </div>
                    <span style={{ color: useStrictMode ? 'var(--accent-blue)' : 'var(--text-muted)', cursor: 'pointer' }} onClick={() => setUseStrictMode(!useStrictMode)}>
                      Strict Framework Mode
                    </span>
                  </div>

                  {/* LLM Council Toggle */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} title="LLM Council ON: Simulates a multi-agent architectural review board (Mock)">
                    <div 
                      onClick={() => setUseLlmCouncil(!useLlmCouncil)}
                      style={{
                        width: '36px', height: '20px', borderRadius: '10px', 
                        background: useLlmCouncil ? '#f59e0b' : '#4b5563',
                        position: 'relative', cursor: 'pointer', transition: 'background 0.3s'
                      }}>
                      <div style={{
                        width: '16px', height: '16px', borderRadius: '50%', background: '#fff',
                        position: 'absolute', top: '2px', left: useLlmCouncil ? '18px' : '2px',
                        transition: 'left 0.3s'
                      }} />
                    </div>
                    <span style={{ color: useLlmCouncil ? '#f59e0b' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={() => setUseLlmCouncil(!useLlmCouncil)}>
                      LLM Council <span style={{ fontSize: '10px', background: 'rgba(245, 158, 11, 0.2)', color: '#f59e0b', padding: '2px 6px', borderRadius: '4px' }}>[UI Demo Only]</span>
                    </span>
                  </div>
                </div>

                <button onClick={() => setShowModeInfoModal(true)} style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '6px', padding: '0.4rem 0.6rem', cursor: 'pointer', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.4rem' }} title="Detailed Mode Explanation">
                  <Info size={16} /> <span style={{ fontSize: '0.8rem' }}>Help</span>
                </button>
                <button onClick={() => setChatMessages([])} style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '6px', padding: '0.4rem 0.6rem', cursor: 'pointer', color: '#ef4444', display: 'flex', alignItems: 'center', gap: '0.4rem' }} title="Clear Chat History">
                  <RefreshCw size={16} /> <span style={{ fontSize: '0.8rem' }}>Clear</span>
                </button>

                <select 
                  className="dropdown-select" 
                  value={activeChatAgent} 
                  onChange={(e) => setActiveChatAgent(e.target.value)}
                  style={{ width: '250px', background: 'rgba(0,0,0,0.2)', border: '1px solid var(--border-color)', color: '#fff', padding: '0.5rem', borderRadius: '8px' }}
                >
                  {chatAgents.map(agent => (
                    <option key={agent.id} value={agent.id}>{agent.name} ({agent.role})</option>
                  ))}
                </select>

                <button 
                  className="icon-btn" 
                  onClick={() => exportToDoc('chat_transcript', 'chat-export-content')}
                  data-tooltip="Export Chat to Word"
                  style={{ background: 'transparent', border: '1px solid var(--border-color)', color: '#fff', padding: '0.5rem', borderRadius: '8px', cursor: 'pointer' }}
                >
                  <Download size={18} />
                </button>
              </div>
            </div>

            <div className="chat-area" id="chat-export-content">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`chat-message ${msg.role}`}>
                  <div className={`avatar ${msg.role}`}>{msg.role === 'ai' ? 'NA' : 'U'}</div>
                  <div className="message-bubble"><ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown></div>
                </div>
              ))}
              {isTyping && (
                <div className="chat-message ai">
                  <div className="avatar ai">NA</div>
                  <div className="message-bubble">...</div>
                </div>
              )}
            </div>

            {chatMessages.length === 1 && (
              <div style={{ padding: '0 1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                {SAMPLE_QUESTIONS[activeChatAgent].map((q, idx) => (
                  <button 
                    key={idx} 
                    className="sample-question-btn"
                    onClick={() => setChatInput(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form className="chat-input-area" onSubmit={handleChatSubmit}>
              <input 
                type="text" 
                className="chat-input" 
                placeholder="Ask about compliance..." 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
              />
              <button type="submit" className="chat-send-btn" disabled={!chatInput.trim() || isTyping}>
                <Send size={20} color="#fff" />
              </button>
            </form>
          </div>
        ) : (
          <div className="library-container">
            <div className="content-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2>Command Library</h2>
                <p>Execute any Australian-specialised NinjArchi architecture command against the selected scenario: <strong style={{ color: '#10b981' }}>{activeScenario.title}</strong>.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }} title="Strict Mode ON: Generates formal, compliant architecture documents (Markdown). OFF: Provides casual, lightweight chatbot advice for this domain.">
                  <span style={{ color: useStrictMode ? 'var(--accent-blue)' : 'var(--text-muted)' }}>Strict Mode</span>
                  <div 
                    onClick={() => setUseStrictMode(!useStrictMode)}
                    style={{
                      width: '36px', height: '20px', borderRadius: '10px', 
                      background: useStrictMode ? 'var(--accent-blue)' : '#4b5563',
                      position: 'relative', cursor: 'pointer', transition: 'background 0.3s'
                    }}>
                    <div style={{
                      width: '16px', height: '16px', borderRadius: '50%', background: '#fff',
                      position: 'absolute', top: '2px', left: useStrictMode ? '18px' : '2px',
                      transition: 'left 0.3s'
                    }} />
                  </div>
                </div>
                <button onClick={() => setShowModeInfoModal(true)} style={{ background: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.3)', borderRadius: '6px', padding: '0.4rem 0.6rem', cursor: 'pointer', color: 'var(--accent-blue)', display: 'flex', alignItems: 'center', gap: '0.4rem' }} title="Detailed Mode Explanation">
                  <Info size={16} /> <span style={{ fontSize: '0.8rem' }}>Help</span>
                </button>
              </div>
            </div>

            {/* Search Bar */}
            <div style={{ padding: '0 2rem', marginBottom: '1.5rem' }}>
              <div style={{ position: 'relative' }}>
                <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  placeholder="Search commands... (e.g. privacy, IRAP, devops)"
                  value={commandSearch}
                  onChange={e => setCommandSearch(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.75rem 1rem 0.75rem 2.5rem',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '10px',
                    color: '#fff',
                    fontSize: '0.95rem',
                    outline: 'none',
                    transition: 'border-color 0.2s',
                    boxSizing: 'border-box'
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent-blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-color)'}
                />
              </div>
            </div>

            {(() => {
              const searchTerm = commandSearch.toLowerCase().trim();
              const filteredFeatured = FEATURED_COMMANDS.filter(cmd =>
                !searchTerm || cmd.title.toLowerCase().includes(searchTerm) || cmd.cmd.toLowerCase().includes(searchTerm) || cmd.desc.toLowerCase().includes(searchTerm)
              );
              const filteredExtended = EXTENDED_COMMANDS.filter(cmd =>
                !searchTerm || cmd.title.toLowerCase().includes(searchTerm) || cmd.cmd.toLowerCase().includes(searchTerm) || cmd.desc.toLowerCase().includes(searchTerm)
              );
              const isSearching = searchTerm.length > 0;

              return (
                <>
                  {/* Featured Commands */}
                  {filteredFeatured.length > 0 && (
                    <>
                      {!isSearching && (
                        <h3 style={{ padding: '0 2rem', margin: '0 0 1rem 0', fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px' }}>
                          ⭐ Featured Commands ({filteredFeatured.length})
                        </h3>
                      )}
                      <div className="command-grid">
                        {filteredFeatured.map(cmd => (
                          <div key={cmd.cmd} className="command-card" onClick={() => executeCommand(cmd.cmd, activeScenario.context)}>
                            <div className="cmd-header">
                              {cmd.icon}
                              <h3>{cmd.title}</h3>
                            </div>
                            <div className="terminal-badge" style={{ marginBottom: '1rem' }}>{cmd.cmd}</div>
                            <p>{cmd.desc}</p>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  {/* Extended Commands - Progressive Disclosure */}
                  {filteredExtended.length > 0 && (
                    <>
                      {!isSearching && (
                        <button
                          onClick={() => setShowExtendedCommands(!showExtendedCommands)}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            margin: '1.5rem 2rem 1rem 2rem',
                            padding: '0.75rem 1.25rem',
                            background: 'rgba(59, 130, 246, 0.1)',
                            border: '1px solid rgba(59, 130, 246, 0.3)',
                            borderRadius: '10px',
                            color: 'var(--accent-blue)',
                            cursor: 'pointer',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            transition: 'all 0.2s',
                            width: 'calc(100% - 4rem)'
                          }}
                          onMouseEnter={e => { e.target.style.background = 'rgba(59, 130, 246, 0.2)'; }}
                          onMouseLeave={e => { e.target.style.background = 'rgba(59, 130, 246, 0.1)'; }}
                        >
                          <span style={{ transform: showExtendedCommands ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', display: 'inline-block' }}>▶</span>
                          {showExtendedCommands ? 'Hide' : 'Show'} More Commands ({filteredExtended.length})
                        </button>
                      )}

                      {(isSearching || showExtendedCommands) && (
                        <>
                          {!isSearching && (
                            <h3 style={{ padding: '0.5rem 2rem 0', margin: '0 0 1rem 0', fontSize: '0.85rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '1px' }}>
                              📦 All Commands ({filteredExtended.length})
                            </h3>
                          )}
                          <div className="command-grid">
                            {filteredExtended.map(cmd => (
                              <div key={cmd.cmd} className="command-card" onClick={() => executeCommand(cmd.cmd, activeScenario.context)}>
                                <div className="cmd-header">
                                  {cmd.icon}
                                  <h3>{cmd.title}</h3>
                                </div>
                                <div className="terminal-badge" style={{ marginBottom: '1rem' }}>{cmd.cmd}</div>
                                <p>{cmd.desc}</p>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  )}

                  {/* No Results */}
                  {isSearching && filteredFeatured.length === 0 && filteredExtended.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      <Search size={48} style={{ opacity: 0.3, marginBottom: '1rem' }} />
                      <h3 style={{ margin: 0 }}>No commands found for "{commandSearch}"</h3>
                      <p>Try searching by keyword (e.g. "privacy", "IRAP", "devops")</p>
                    </div>
                  )}
                </>
              );
            })()}
            
            {loading && (
              <div className="library-overlay">
                <div className="spinner"></div>
                <h3>Executing Command...</h3>
              </div>
            )}
            
            {result && !loading && (
              <div className="library-result-modal">
                <div className="modal-content glass-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                    <button 
                      onClick={() => exportToDoc('Command_Library', 'library-export-content')}
                      className="export-btn"
                    >
                      <Download size={18} /> Export to Word
                    </button>
                    <button className="close-btn" style={{ position: 'relative', top: 0, right: 0 }} onClick={() => setResult('')}>✕ Close Result</button>
                  </div>
                  <div id="library-export-content" className="markdown-body">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>{result}</ReactMarkdown>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {showModeInfoModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
          <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border-color)', borderRadius: '12px', padding: '2rem', maxWidth: '600px', width: '90%', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Info size={24} color="var(--accent-blue)" /> Chat Mode Explained</h3>
              <button onClick={() => setShowModeInfoModal(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '0.9rem', lineHeight: '1.6' }}>
              <div>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#fff' }}>1. Casual Chat (Strict Mode OFF)</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>When Strict Mode is not enabled, the LLM provides lightweight, conversational guidance. It dynamically understands the requested domain (e.g., GCP, Privacy) but does NOT generate a rigid, formal Markdown document. Use this for quick brainstorming and advice.</p>
              </div>
              
              <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: 'var(--accent-blue)' }}>2. Strict Framework Mode (ON)</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>Overrides casual chat. The backend dynamically intercepts the request and injects massive, 500+ line Markdown rule sets and rigid output schemas. The LLM behaves like an automated compiler, generating compliant Markdown documents (e.g., PIAs, HLDs) matching strict Australian government templates.</p>
              </div>

              <div>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#f59e0b' }}>3. LLM Council (Aspirational Mock)</h4>
                <p style={{ margin: 0, color: 'var(--text-muted)' }}>Simulates a multi-model consensus architecture. In a production environment, this mode would distribute your prompt to multiple foundational models (Claude, Gemini, Copilot). It aggregates their responses to mitigate hallucination risks, ensuring critical compliance decisions aren't reliant on a single AI.</p>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
