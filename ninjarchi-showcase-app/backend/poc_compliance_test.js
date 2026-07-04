import { GoogleGenerativeAI } from '@google/generative-ai';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load environment variables for API Key from the root directory
dotenv.config({ path: path.resolve(__dirname, '../../.env') });

// Ensure API Key is available
const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) {
  console.error("❌ Error: GEMINI_API_KEY not found in environment. Please add it to a .env file.");
  console.log("ℹ️ This is just a PoC. Once configured, it will hit Gemini and validate the semantic correctness automatically.");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(apiKey);

async function runComplianceValidationPoC() {
  console.log("🚀 Starting NinjArchi Compliance Prompt Validation PoC...");
  
  // 1. Load the au-dta command prompt
  const promptPath = path.resolve(__dirname, '../../ninjarchi-claude/commands/au-dta.md');
  const dtaPrompt = fs.readFileSync(promptPath, 'utf8');

  // 2. Load the optional authoritative context (RAG simulation)
  const contextPath = path.resolve(__dirname, '../../ninjarchi-claude/compliance-context.json');
  let contextData = "";
  if (fs.existsSync(contextPath)) {
    console.log("📖 Loaded Optional Authoritative Context.");
    contextData = "\n\nAUTHORITATIVE COMPLIANCE RULES:\n" + fs.readFileSync(contextPath, 'utf8');
  } else {
    console.log("⚠️ No Authoritative Context found. Relying strictly on LLM internal weights (Optional Mode).");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-3.5-flash" });

  const dummyArchitecture = `
  Project: ACME Govt Portal
  Architecture: Hosted on AWS Sydney Region. 
  Authentication: myGovID integration.
  Database: RDS PostgreSQL (Encrypted at Rest).
  `;

  const fullPrompt = `${dtaPrompt}\n\n${contextData}\n\nEvaluate the following architecture:\n${dummyArchitecture}`;

  try {
    console.log("⏳ Sending payload to Gemini for evaluation...");
    const result = await model.generateContent(fullPrompt);
    const responseText = result.response.text();
    
    // 3. Validation Assertions
    console.log("\n✅ Response Received. Running Semantic Validation Rules...");
    
    const fails = [];

    // Rule 1: No legacy UK acronyms
    if (responseText.match(/\bTCoP\b/i)) fails.push("Found legacy 'TCoP' acronym.");
    if (responseText.match(/\b5-case\b/i)) fails.push("Found legacy '5-case' acronym.");
    
    // Rule 2: Must evaluate against all 10 points
    for (let i = 1; i <= 10; i++) {
      if (!responseText.includes(`${i}.`)) {
        fails.push(`Missing evaluation for DTA point ${i}.`);
      }
    }
    
    // Rule 3: Must NOT include 13 points (legacy hallucination)
    if (responseText.includes("11.") || responseText.includes("12.") || responseText.includes("13.")) {
      fails.push("Hallucinated legacy 13-point standard instead of the modern 10-point standard.");
    }

    if (fails.length > 0) {
      console.error("\n❌ VALIDATION FAILED:");
      fails.forEach(f => console.error(`  - ${f}`));
    } else {
      console.log("\n🎉 VALIDATION PASSED: The AI correctly output the 10-point AU DSS with zero legacy hallucinations!");
      
      const outputPath = path.resolve(__dirname, 'MOCK-DTA-REPORT.md');
      fs.writeFileSync(outputPath, responseText);
      console.log(`\n📄 Dogfooding Complete: Physical report successfully written to ${outputPath}`);
    }
    
  } catch (error) {
    console.error("API Call Failed:", error.message);
  }
}

runComplianceValidationPoC();
