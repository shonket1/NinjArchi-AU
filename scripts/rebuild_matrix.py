import os
import re

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SCHEMA_DIR = os.path.join(BASE_DIR, "src", "schemas", "commands")
MATRIX_FILE = os.path.join(BASE_DIR, "docs", "DEPENDENCY-MATRIX.md")

TIER_HEADERS = {
    0: "### Tier 0: Foundation (No Mandatory Dependencies)",
    1: "### Tier 1: Strategic Context (Depends on Foundation)",
    2: "### Tier 2: Business Justification & Benefits",
    3: "### Tier 3: Requirements & Architecture Vision",
    4: "### Tier 4: Detailed Design & Research",
    5: "### Tier 5: Compliance & Sovereignty",
    6: "### Tier 6: Procurement & Sourcing",
    7: "### Tier 7: Delivery Planning",
    8: "### Tier 8: Implementation & Operations",
    9: "### Tier 9: Quality Assurance & Governance",
    10: "### Tier 10: Regulated Industry",
    11: "### Tier 11: Documentation & Communication",
    12: "### Tier 12: Utilities & Export"
}

def rebuild_matrix():
    # 1. Read the YAML schemas to build a map of command -> tier
    tier_map = {}
    for filename in os.listdir(SCHEMA_DIR):
        if not filename.endswith(".yaml"):
            continue
        cmd_id = filename.replace(".yaml", "").replace("na.", "")
        filepath = os.path.join(SCHEMA_DIR, filename)
        with open(filepath, "r", encoding="utf-8") as f:
            content = f.read()
            match = re.search(r"^tier:\s*(\d+)", content, re.MULTILINE)
            if match:
                tier_map[cmd_id] = int(match.group(1))

    # 2. Parse DEPENDENCY-MATRIX.md to extract command blocks
    with open(MATRIX_FILE, "r", encoding="utf-8") as f:
        markdown = f.read()

    # The section to replace starts at "## Command Groups by Dependency Level"
    # and ends right before "## Critical Paths"
    start_str = "## Command Groups by Dependency Level\n"
    end_str = "## Critical Paths\n"
    
    start_idx = markdown.find(start_str)
    end_idx = markdown.find(end_str)
    
    if start_idx == -1 or end_idx == -1:
        print("Could not find the target section in DEPENDENCY-MATRIX.md")
        return

    section = markdown[start_idx + len(start_str):end_idx]
    
    # Extract blocks: A block is a bullet starting with "- **cmd_name**" 
    # followed by any sub-bullets up to the next primary bullet or header.
    
    # We will use regex to find all main bullets
    block_pattern = re.compile(r"^- \*\*([a-zA-Z0-9\-\.]+)\*\*.*?(?=(^- \*\*|^###|^##|\Z))", re.MULTILINE | re.DOTALL)
    
    blocks = {} # command_name -> block text
    for match in block_pattern.finditer(section):
        cmd_name = match.group(1)
        block_text = match.group(0).strip()
        blocks[cmd_name] = block_text

    # Let's also catch any commands that don't perfectly match (like "start")
    if "start" not in blocks and "- **start**" in section:
        start_match = re.search(r"^- \*\*start\*\*.*?(?=(^- \*\*|^###))", section, re.MULTILINE | re.DOTALL)
        if start_match:
            blocks["start"] = start_match.group(0).strip()
            tier_map["start"] = 0

    # 3. Group the blocks into their new 2026 Taxonomy Tiers
    grouped_blocks = {t: [] for t in range(13)}
    
    for cmd_name, block_text in blocks.items():
        # Clean up some na. vs non na. inconsistencies
        lookup_name = cmd_name
        if lookup_name not in tier_map and f"na.{lookup_name}" in tier_map:
            lookup_name = f"na.{lookup_name}"
            
        tier = tier_map.get(lookup_name, None)
        if tier is not None and 0 <= tier <= 12:
            grouped_blocks[tier].append((cmd_name, block_text))
        else:
            # Fallback for unknown commands
            grouped_blocks[12].append((cmd_name, block_text))

    # 4. Generate the new markdown section
    new_section_lines = [""]
    for t in range(13):
        new_section_lines.append(TIER_HEADERS[t])
        new_section_lines.append("")
        if not grouped_blocks[t]:
            new_section_lines.append("*(No commands currently in this tier)*")
            new_section_lines.append("")
            continue
            
        # Sort alphabetically within the tier
        sorted_cmds = sorted(grouped_blocks[t], key=lambda x: x[0])
        for cmd_name, block_text in sorted_cmds:
            new_section_lines.append(block_text)
        new_section_lines.append("")

    new_section = "\n".join(new_section_lines)
    
    # 5. Overwrite DEPENDENCY-MATRIX.md
    new_markdown = markdown[:start_idx + len(start_str)] + new_section + "\n" + markdown[end_idx:]
    
    with open(MATRIX_FILE, "w", encoding="utf-8") as f:
        f.write(new_markdown)
        
    print(f"Successfully rebuilt DEPENDENCY-MATRIX.md into the 13-Tier 2026 Taxonomy!")
    print(f"Processed {len(blocks)} command blocks.")

if __name__ == "__main__":
    rebuild_matrix()
