import os
import re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMA_DIR = os.path.join(BASE_DIR, "src", "schemas", "commands")

# The 2026 Taxonomy Tier Mapping
TIER_MAP = {
    # Tier 0: Foundation
    "na.plan": 0, "na.principles": 0, "na.stakeholders": 0, "na.init": 0,
    
    # Tier 1: Strategic Context
    "na.sbc": 1, "na.wardley": 1, "na.risk": 1, "na.onboard": 1, "na.glossary": 1, "na.strategy": 1,
    
    # Tier 2: Business Justification & Benefits
    "na.dfd": 2, "na.data-mesh-contract": 2, "na.platform-design": 2, "na.pia": 2, "na.maturity-model": 2, "na.traceability": 2, "na.health": 2,
    
    # Tier 3: Requirements & Architecture Vision
    "na.requirements": 3, "na.data-model": 3, "na.datascout": 3, "na.evaluate": 3, "na.framework": 3, "na.statement-of-work": 3,
    
    # Tier 4: Detailed Design & Research
    "na.hld-review": 4, "na.dld-review": 4, "na.research": 4, "na.conformance": 4, "na.cps-234": 4, "na.principles-compliance": 4, "na.gcp-research": 4, "na.aws-research": 4, "na.azure-research": 4,
    
    # Tier 5: Compliance & Sovereignty
    "na.diagram": 5, "na.finops": 5, "na.devops": 5, "na.mlops": 5, "na.operationalize": 5, "na.narrative": 5, "na.deck": 5,
    
    # Tier 6: Procurement & Sourcing
    "na.docs-site": 6, "na.cmdb-export": 6,
    
    # Tier 7: Delivery Planning
    "na.scaffold-template": 7, "na.theme-manager": 7, "na.trello": 7,
}

def sync_tiers():
    files = [f for f in os.listdir(SCHEMA_DIR) if f.endswith(".yaml")]
    updated_count = 0
    
    for filename in files:
        filepath = os.path.join(SCHEMA_DIR, filename)
        cmd_id = filename.replace(".yaml", "")
        
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
            
        # Determine correct tier
        # If it's explicitly in our map, use it.
        # Otherwise, if it has 'tier: 14' or 'tier: 13' in the text, it goes to Tier 10 (Regulated Industry)
        if cmd_id in TIER_MAP:
            new_tier = TIER_MAP[cmd_id]
        elif "tier: 14" in content or "tier: 13" in content or "tier: 10" in content:
            new_tier = 10
        elif "tier: 11" in content or "tier: 12" in content:
            new_tier = 11
        else:
            # Fallback to Regulated if it has AU/SOCI/TGA traits
            if any(x in cmd_id for x in ["au-", "soci", "tga", "cps", "tdif", "cdr"]):
                new_tier = 10
            else:
                continue # Skip if we don't know and it doesn't match patterns
                
        # Replace the tier: X line
        new_content = re.sub(r"^tier:\s*\d+(\.\d+)?", f"tier: {new_tier}", content, flags=re.MULTILINE)
        
        if new_content != content:
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Updated {cmd_id} to Tier {new_tier}")
            updated_count += 1
            
    print(f"\nSuccessfully migrated {updated_count} YAML schemas to the 2026 Taxonomy (Tiers 0-12)!")

if __name__ == "__main__":
    print("Executing Downstream Schema Sync...")
    sync_tiers()
