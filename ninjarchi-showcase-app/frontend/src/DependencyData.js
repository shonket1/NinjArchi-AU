// DependencyData.js
// This file stores the massive matrix of commands and their dependencies for React Flow.

const createNode = (id, label, description, x, y, type = 'default') => ({
  id,
  type,
  position: { x, y },
  data: { label, description },
  style: {
    background: 'rgba(0, 240, 255, 0.05)',
    border: '1px solid rgba(0, 240, 255, 0.3)',
    color: '#fff',
    borderRadius: '8px',
    padding: '10px 15px',
    fontSize: '0.85rem',
    width: 180,
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    fontFamily: 'Inter, sans-serif'
  }
});

const createEdge = (source, target) => ({
  id: `e-${source}-${target}`,
  source,
  target,
  animated: true,
  style: { stroke: 'rgba(0, 240, 255, 0.5)', strokeWidth: 2 }
});

export const initialNodes = [
  // Column 1: Initiation (x: 100)
  createNode('init', '/ninjarchi.init\n(Project Setup)', 'Initializes the project structure and sets baseline context.', 50, 100, 'input'),
  createNode('research', '/ninjarchi.research\n(Market Scan)', 'Analyzes the market for COTS products versus custom builds.', 50, 220),
  createNode('sbc', '/ninjarchi.sbc\n(Strategic Business Case)', 'Generates an outcome-driven Strategic Business Case aligned with Treasury frameworks.', 50, 340),
  createNode('strategy', '/ninjarchi.strategy\n(Digital Strategy)', 'Defines the overarching digital strategy and technology roadmaps.', 50, 460),

  // Column 2: Design (x: 350)
  createNode('hld-review', '/ninjarchi.hld-review\n(High-Level Design)', 'Validates the High-Level Design (HLD) against architectural principles and patterns.', 350, 150),
  createNode('data-model', '/ninjarchi.data-model\n(Logical Data Model)', 'Reviews data entities, relationships, and classifications for the platform.', 350, 270),
  createNode('risk', '/ninjarchi.risk\n(STRIDE Threat & Risk)', 'Performs a STRIDE-based threat and risk modeling exercise on the architecture.', 350, 390),
  createNode('pia', '/ninjarchi.pia\n(Privacy Impact Assessment)', 'Generates the formal PIA document based on a validated architecture.', 350, 510),

  // Column 3: Compliance Gates (x: 650)
  createNode('au-dta', '/ninjarchi.au-dta\n(Digital Service Standard)', 'Audits the solution against the DTA Digital Service Standard for public service delivery.', 650, 50),
  createNode('au-irap', '/ninjarchi.au-irap\n(ACSC ISM Security)', 'Validates the architecture against the Australian Cyber Security Centre (ACSC) Information Security Manual (ISM).', 650, 150),
  createNode('au-privacy', '/ninjarchi.au-privacy\n(13 APP Audit Tool)', 'Audit architectures against the 13 Australian Privacy Principles (APPs) to find gaps.', 650, 250),
  createNode('cps-230', '/ninjarchi.cps-230\n(APRA Resilience)', 'Checks operational risk and resilience against APRA CPS 230 standards.', 650, 350),
  createNode('buyict', '/ninjarchi.buyict\n(Cloud Procurement)', 'Evaluates procurement alignment with DTA BuyICT, SME targets, and Cloud-First mandates.', 650, 450),
  createNode('au-nsw-ai', '/ninjarchi.au-nsw-ai\n(AI Assurance Framework)', 'Performs an assessment against the NSW AI Assurance Framework for automated decision-making models.', 650, 550),
  createNode('soci', '/ninjarchi.soci\n(Critical Infrastructure)', 'Audits compliance with the Security of Critical Infrastructure (SOCI) Act 2018 reporting requirements.', 650, 650),
  createNode('data-sov', '/ninjarchi.au-data-sovereignty\n(Hosting Cert Framework)', 'Validates data center hosting against the DTA Hosting Certification Framework (Certified Strategic).', 650, 750),
  createNode('finops', '/ninjarchi.finops\n(Cloud Cost Optimization)', 'Identifies cloud waste, spot/reserved instance strategies, and calculates Total Cost of Ownership (TCO).', 650, 850),

  // Column 4: Delivery (x: 950)
  createNode('roadmap', '/ninjarchi.roadmap\n(Execution Sequence)', 'Builds a delivery roadmap and implementation schedule post-compliance validation.', 950, 300),
  createNode('backlog', '/ninjarchi.backlog\n(Agile Epics & Stories)', 'Generates Agile epics, user stories, and acceptance criteria for development teams.', 950, 420),
  createNode('sow', '/ninjarchi.statement-of-work\n(Vendor Contracting)', 'Drafts a Statement of Work (SOW) outlining deliverables, milestones, and vendor responsibilities.', 950, 540, 'output'),
  createNode('devops', '/ninjarchi.devops\n(CI/CD Pipeline)', 'Defines the continuous integration and deployment pipelines, including DevSecOps integration.', 950, 660, 'output')
];

export const initialEdges = [
  // Initiation -> Design
  createEdge('init', 'sbc'),
  createEdge('research', 'sbc'),
  createEdge('strategy', 'hld-review'),
  createEdge('sbc', 'hld-review'),
  createEdge('hld-review', 'data-model'),
  createEdge('hld-review', 'risk'),
  createEdge('data-model', 'pia'),

  // Design -> Compliance Gates
  createEdge('hld-review', 'au-dta'),
  createEdge('hld-review', 'buyict'),
  createEdge('hld-review', 'finops'),
  createEdge('risk', 'au-irap'),
  createEdge('risk', 'soci'),
  createEdge('risk', 'cps-230'),
  createEdge('data-model', 'au-privacy'),
  createEdge('data-model', 'data-sov'),
  createEdge('pia', 'au-privacy'),
  createEdge('data-model', 'au-nsw-ai'),

  // Compliance Gates -> Delivery
  createEdge('au-dta', 'roadmap'),
  createEdge('au-irap', 'roadmap'),
  createEdge('au-privacy', 'roadmap'),
  createEdge('cps-230', 'roadmap'),
  createEdge('buyict', 'sow'),
  createEdge('soci', 'roadmap'),
  
  createEdge('roadmap', 'backlog'),
  createEdge('roadmap', 'devops'),
  createEdge('backlog', 'sow')
];
