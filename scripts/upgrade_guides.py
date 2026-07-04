import os
import glob

def upgrade_guides():
    base_dir = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "docs", "guides")
    md_files = glob.glob(os.path.join(base_dir, "**", "*.md"), recursive=True)
    
    tier_14_injection = """
## Tier 10 (Regulated Industry) Governance & 2026 AU Mandates
When using this command, the NinjArchi AI will automatically enforce the following Big4 Principal baselines:
- **DAF/DSS v2.0**: Ensures all outputs strictly align with Digital Service Standard v2.0 milestones.
- **Security**: Mandates CPS 230 "Severe but Plausible" resilience modelling and IRAP PROTECTED isolation for sensitive data.
- **Traceability**: Hard-links the output to the parent SBC, Risk Register, and Architecture Decision Records.
"""

    count = 0
    for file_path in md_files:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
            
        if "Tier 10 (Regulated Industry) Governance" not in content:
            with open(file_path, "a", encoding="utf-8") as f:
                f.write(tier_14_injection)
            count += 1
            
    print(f"Successfully upgraded {count} legacy documentation guides to Tier 10 (Regulated Industry)!")

if __name__ == "__main__":
    upgrade_guides()

