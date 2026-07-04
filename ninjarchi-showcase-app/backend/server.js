import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { GoogleAIFileManager } from '@google/generative-ai/server';
import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { execFile } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load the .env file from the root ninjarchi directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

const app = express();
app.use(cors()); // NOTE: Wide-open CORS is intentional for local demo. Lock down for production.
app.use(express.json());

const port = process.env.PORT || 3001;
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error('ERROR: GEMINI_API_KEY is not set in the .env file.');
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);
const fileManager = new GoogleAIFileManager(apiKey);


// Configure Multer for temp storage
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}
const upload = multer({ dest: path.join(__dirname, 'uploads'), limits: { fileSize: 50 * 1024 * 1024, files: 10 } });

// --- Shared Helpers ---

// Resolve command IDs to filenames. Common aliases are mapped explicitly;
// everything else falls back to `${commandId}.md`.
const COMMAND_ALIASES = {
  'dta': 'au-dta.md',
  'irap': 'au-irap.md',
  'privacy': 'au-privacy.md',
  'cps230': 'cps-230.md',
  'buyict': 'buyict.md',
  'au-nsw-ai': 'au-nsw-ai.md',
  'data-sovereignty': 'au-data-sovereignty.md',
  'soci': 'soci.md',
  'finops': 'finops.md',
  'sbc': 'sbc.md'
};

const COMMANDS_DIR = path.join(__dirname, '../../ninjarchi-claude/commands');
const TEMPLATES_DIR = path.join(__dirname, '../../ninjarchi-claude/templates');

// Cache for file contents
const fileCache = new Map();

/**
 * Reads a file from cache if available, otherwise reads from disk and caches it.
 */
function readFileCached(filePath) {
  if (fileCache.has(filePath)) {
    return fileCache.get(filePath);
  }
  const content = fs.readFileSync(filePath, 'utf8');
  fileCache.set(filePath, content);
  return content;
}

/**
 * Resolves a commandId to the path of its command .md file.
 * Returns null if the file doesn't exist.
 */
function resolveCommandPath(commandId) {
  const fileName = COMMAND_ALIASES[commandId] || `${commandId}.md`;
  const filePath = path.join(COMMANDS_DIR, fileName);
  return fs.existsSync(filePath) ? filePath : null;
}

/**
 * Attempts to find and load the matching output template for a command.
 * Uses naming conventions: command "au-privacy" → template "au-pia-template.md"
 * Falls back to `${commandBaseName}-template.md`.
 */
function resolveTemplatePath(commandId) {
  const fileName = COMMAND_ALIASES[commandId] || `${commandId}.md`;
  const baseName = fileName.replace('.md', '');

  // Try exact match first: e.g. "sbc-template.md"
  const directTemplate = path.join(TEMPLATES_DIR, `${baseName}-template.md`);
  if (fs.existsSync(directTemplate)) return directTemplate;

  // If direct match found above, we already returned. Fall through to TEMPLATE_ALIASES.

  // Special mappings for commands whose template names differ
  const TEMPLATE_ALIASES = {
    'au-privacy': 'au-pia-template.md',
    'au-dta': 'au-dta-template.md',
    'au-irap': 'au-irap-template.md',
    'au-essential8': 'au-essential8-template.md',
    'au-data-sovereignty': 'au-data-sovereignty-template.md',
    'au-nsw-ai': 'au-nsw-ai-template.md',
    'au-nsw-daf': 'au-nsw-daf-template.md',
    'au-ai-ethics': 'au-ai-ethics-template.md',
    'au-cpr': 'au-cpr-template.md',
    'cps-230': 'cps-230-template.md',
    'sbc': 'sbc-template.md',
    'buyict': 'buyict-template.md',
    'soci': 'soci-template.md',
    'finops': 'finops-template.md',
    'devops': 'devops-template.md',
    'risk': 'risk-register-template.md',
    'roadmap': 'roadmap-template.md',
    'backlog': 'backlog-template.md',
    'data-model': 'data-model-template.md',
    'wardley': 'wardley-template.md',
    'adr': 'adr-template.md',
    'pia': 'au-pia-template.md',
    'ism': 'au-security-alignment-template.md',
    'strategy': 'strategy-template.md',
    'analyze': 'analyze-template.md',
    'dld-review': 'dld-review-template.md',
    'hld-review': 'hld-review-template.md',
    'dfd': 'dfd-template.md',
    'mlops': 'mlops-template.md',
    'tdif': 'tdif-template.md',
    'tga-samd': 'tga-samd-template.md',
    'cdr': 'cdr-template.md',
    'statement-of-work': 'sow-template.md',
    'requirements': 'requirements-template.md',
    'principles': 'architecture-principles-template.md',
    'conformance': 'conformance-template.md',
    'evaluate': 'evaluate-template.md',
    'framework': 'framework-template.md',
    'glossary': 'glossary-template.md',
    'health': 'health-template.md',
    'narrative': 'narrative-template.md',
    'plan': 'project-plan-template.md',
    'platform-design': 'platform-design-template.md',
    'research': 'research-findings-template.md',
    'traceability': 'traceability-template.md',
    'data-mesh-contract': 'data-mesh-contract-template.md',
    'datascout': 'datascout-template.md',
    'maturity-model': 'maturity-model-template.md',
    'aws-research': 'aws-research-template.md',
    'aws-resilience': 'aws-resilience-template.md',
    'azure-research': 'azure-research-template.md',
    'gcp-research': 'gcp-research-template.md',
    'austender-search': 'austender-search-template.md',
  };

  // Resolve the base command name (strip the au- prefix alias)
  const resolvedBase = COMMAND_ALIASES[commandId]
    ? COMMAND_ALIASES[commandId].replace('.md', '')
    : commandId;

  const aliasTemplate = TEMPLATE_ALIASES[resolvedBase];
  if (aliasTemplate) {
    const aliasPath = path.join(TEMPLATES_DIR, aliasTemplate);
    if (fs.existsSync(aliasPath)) return aliasPath;
  }

  return null;
}

/**
 * Utility to run a NinjArchi pre-hook script via child_process.
 * Feeds input data to the script's stdin as JSON and parses stdout.
 */
function runPreHook(scriptPath, inputData) {
  return new Promise((resolve) => {
    const child = execFile('node', [scriptPath], (error, stdout, stderr) => {
      // The hook script handles its own internal errors and should always exit 0
      // with a JSON payload on stdout.
      
      // Fail-closed: If the script fails, crashes, or returns an error, we BLOCK the request.
      if (error) {
        console.error('Hook execution error:', error, 'Stderr:', stderr);
        resolve({ decision: 'block', reason: 'Security hook execution failed (crashed).' });
        return;
      }

      try {
        if (!stdout || !stdout.trim()) {
          // Fail-closed: Empty output is suspicious and violates the contract
          console.warn('Hook returned empty output. Failing closed.');
          resolve({ decision: 'block', reason: 'Security hook returned no output.' });
          return;
        }
        const result = JSON.parse(stdout);
        resolve(result);
      } catch (parseError) {
        console.error('Hook parse error:', parseError, 'Raw output:', stdout);
        resolve({ decision: 'block', reason: 'Security hook returned invalid payload.' }); // Fail closed
      }
    });

    // Write the JSON payload to the hook's stdin
    child.stdin.write(JSON.stringify(inputData));
    child.stdin.end();
  });
}

// Endpoint to upload documents to Gemini File API
app.post('/api/upload', (req, res, next) => {
  upload.array('documents')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({ error: `Upload error: ${err.message}` });
    } else if (err) {
      return res.status(400).json({ error: err.message });
    }
    next();
  });
}, async (req, res) => {
  try {
    const uploadedFiles = [];
    
    for (const file of req.files) {
      // Sanitise display name: strip path separators and control characters
      const safeName = path.basename(file.originalname).replace(/[^\w.\-]/g, '_');
      console.log(`Uploading ${safeName} to Gemini...`);
      const uploadResponse = await fileManager.uploadFile(file.path, {
        mimeType: file.mimetype,
        displayName: safeName,
      });
      
      uploadedFiles.push({
        uri: uploadResponse.file.uri,
        mimeType: uploadResponse.file.mimeType,
        name: uploadResponse.file.displayName
      });
      
      // Clean up local temp file
      fs.unlinkSync(file.path);
    }
    
    res.json({ files: uploadedFiles });
  } catch (error) {
    console.error('Error uploading to Gemini:', error);
    res.status(500).json({ error: error.message });
  }
});

// Endpoint to fetch raw prompt markdown for the UI Inspector
app.get('/api/prompt/:commandId', (req, res) => {
  try {
    const { commandId } = req.params;
    const commandPath = resolveCommandPath(commandId);
    
    if (commandPath) {
      const content = readFileCached(commandPath);
      res.json({ content });
    } else {
      res.status(404).json({ error: `Command template ${commandId}.md not found in repository.` });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Endpoint to execute a NinjArchi command
app.post('/api/execute', async (req, res) => {
  try {
    const { command, projectContext, useStrictMode, chatHistory } = req.body;
    
    let systemPrompt = "You are a Big4 Principal Enterprise Architect and Australian Government Governance Assessor.";
    
    if (useStrictMode) {
      // --- Strict Mode: Load the command file + its output template ---
      const commandPath = resolveCommandPath(command);
      if (commandPath) {
        const commandContent = readFileCached(commandPath);
        systemPrompt = "STRICT FRAMEWORK MODE ENABLED. Follow these rules exactly:\n\n" + commandContent;

        // Inject the output template if one exists
        const templatePath = resolveTemplatePath(command);
        if (templatePath) {
          const templateContent = readFileCached(templatePath);
          systemPrompt += "\n\n---\n\nOUTPUT TEMPLATE: You MUST output your final assessment exactly matching the Markdown structure defined below. Do not deviate from this schema.\n\n" + templateContent;
        }
      }
    } else {
      // Casual Mode — provide lightweight domain guidance
      const CASUAL_PROMPTS = {
        'sbc': " Generate a Strategic Business Case (SBC) aligned to the Australia Benefit Realisation Framework and NSW Treasury TPG24-29.",
        'buyict': " Evaluate the scenario against the DTA BuyICT Cloud Marketplace, enforcing 20% SME target and Cloud-First mandates.",
        'au-nsw-ai': " Perform a NSW AI Assurance Framework (AIAF) assessment, mapping to EU AI Act risk categories where relevant.",
        'au-privacy': " Conduct a Data Protection Impact Assessment (DPIA) against the 13 Australian Privacy Principles (APPs).",
        'privacy': " Conduct a Data Protection Impact Assessment (DPIA) against the 13 Australian Privacy Principles (APPs).",
        'data-sovereignty': " Evaluate cloud hosting specifically against the DTA Hosting Certification Framework (HCF). Ensure data centers are 'Certified Strategic' and analyze cross-border data transfer risks.",
        'soci': " Audit this architecture against the Security of Critical Infrastructure (SOCI) Act 2018. Focus on mandatory incident reporting and supply chain integrity.",
        'finops': " Perform a FinOps review. Identify cloud waste, recommend spot/reserved instance strategies, and analyze Total Cost of Ownership (TCO).",
        'dta': " Assess this architecture against the 10 criteria of the DTA Digital Service Standard V2.0.",
        'irap': " Conduct an IRAP readiness assessment against the Australian ISM controls and PSPF framework.",
        'cps230': " Evaluate operational resilience against APRA CPS 230 requirements including MTPD and critical operations mapping.",
        'cps-230': " Evaluate operational resilience against APRA CPS 230 requirements including MTPD and critical operations mapping.",
        'au-essential8': " Audit the architecture against the ACSC Essential Eight Maturity Model.",
        'risk': " Conduct a STRIDE threat model targeting Australian-specific threat vectors.",
        'hld-review': " Review and generate a High-Level Design blueprint with conceptual architecture models.",
        'dld-review': " Review and generate a Detailed Low-Level Design document.",
        'devops': " Define a CI/CD pipeline strategy with security gates and DevSecOps automation.",
        'roadmap': " Sequence delivery aligned with DTA Alpha/Beta/Live phases.",
        'backlog': " Generate epics, stories, and acceptance criteria for agile delivery.",
        'start': " Output an ASCII decision tree for NinjArchi and ask the user what they want to work on.",
        'init': " Output a script to scaffold the standardized NinjArchi projects/ directory structure.",
        'principles': " Act as a Principal Enterprise Architect and define 5-7 core architecture principles based on the scenario.",
      };

      const casualAddition = CASUAL_PROMPTS[command];
      if (casualAddition) {
        systemPrompt += casualAddition;
      } else {
        systemPrompt += ` Provide a casual, lightweight architectural assessment focusing on the domain of '${command}'. Do not generate a formal report. Offer high-level advice based on the project context.`;
      }
    }

    let formattingInstructions = useStrictMode 
      ? "Synthesize all information and generate the formal markdown artifact output. Use professional formatting, tables, and headers." 
      : "Synthesize all information and respond conversationally. Do not generate a formal report or rigid document structure unless explicitly asked.";

    const fullSystemPrompt = `${systemPrompt}\n\nProject Context:\n${JSON.stringify(projectContext, null, 2)}\n\nPlease read any attached reference documents. ${formattingInstructions}`;

    // Extract ALL user messages for comprehensive secret scanning
    let userMessageText = "";
    if (chatHistory && chatHistory.length > 0) {
      userMessageText = chatHistory
        .filter(msg => msg.role === 'user')
        .map(msg => msg.content)
        .join('\n');
    } else {
      userMessageText = JSON.stringify(projectContext);
    }

    // --- ENFORCE GOVERNANCE HOOKS ---
    // Execute the secret-detection hook before allowing the LLM call
    const secretHookPath = path.join(__dirname, '../../ninjarchi-claude/hooks/secret-detection.mjs');
    if (!fs.existsSync(secretHookPath)) {
      console.error('SECURITY: Hook file missing at', secretHookPath);
      return res.status(500).json({ error: 'Security hook not found. Request blocked (fail-closed).' });
    }
    const hookResult = await runPreHook(secretHookPath, { prompt: userMessageText });
    
    if (hookResult && hookResult.decision === 'block') {
      console.warn('NinjArchi Hook Blocked Request:', hookResult.reason);
      return res.status(400).json({ error: hookResult.reason });
    }

    let contents = [];
    
    // Multi-turn processing
    if (chatHistory && chatHistory.length > 0) {
      for (const msg of chatHistory) {
        contents.push({
          role: msg.role === 'ai' ? 'model' : 'user',
          parts: [{ text: msg.content }]
        });
      }
    } else {
      // If there is no chat history, the user implicitly just submitted the project context
      contents = [{ role: 'user', parts: [{ text: "Please assess the provided project context." }] }];
    }

    // Inject Gemini File URIs if the user uploaded reference documents
    if (projectContext && projectContext.referenceFiles && projectContext.referenceFiles.length > 0) {
      for (const refFile of projectContext.referenceFiles) {
        // Find the first user message and attach the files to it
        const firstUserMessage = contents.find(c => c.role === 'user');
        if (firstUserMessage) {
          firstUserMessage.parts.push({
            fileData: {
              mimeType: refFile.mimeType,
              fileUri: refFile.uri
            }
          });
        }
      }
    }

    const requestModel = genAI.getGenerativeModel({ 
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash",
      systemInstruction: fullSystemPrompt
    });

    const result = await requestModel.generateContent({ contents });
    let text = result.response.text();
    
    if (!text.includes('**Disclaimer:** This document was generated by an AI')) {
      text += '\n\n---\n> ⚠️ **Disclaimer:** This document was generated by an AI architecture assistant. AI can make mistakes or hallucinate regulatory nuances. Always double-check facts and consult a human compliance officer before proceeding.';
    }
    
    res.json({ output: text });
  } catch (error) {
    console.error('Error calling Gemini:', error);
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint for Docker and load balancers
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', version: '1.3.0' });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(port, () => {
    console.log(`Backend running on http://localhost:${port}`);
  });
}

export default app;
