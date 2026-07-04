import os
import glob
import re
import yaml

COMMANDS_DIR = "ninjarchi-claude/commands"
DOCS_COMMANDS_DIR = "docs/commands"

os.makedirs(DOCS_COMMANDS_DIR, exist_ok=True)

# Clear old commands
for f in glob.glob(f"{DOCS_COMMANDS_DIR}/**/*.md", recursive=True):
    os.remove(f)

commands = []

for filepath in glob.glob(f"{COMMANDS_DIR}/*.md"):
    filename = os.path.basename(filepath)
    command_id = filename.replace('.md', '')
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Extract description from frontmatter
    desc_match = re.search(r'description:\s*"(.*?)"', content)
    description = desc_match.group(1) if desc_match else "No description available."
    
    # Extract title
    title_match = re.search(r'# Command:\s*(.*?)\n', content)
    title = title_match.group(1).strip() if title_match else command_id
    
    # Create doc page
    doc_content = f"""# {title}

**Command:** `/ninjarchi.{command_id}`

{description}

## Usage Instructions

This command is part of the open-source NinjArchi framework. To use it, simply invoke the command name in your connected AI assistant.

### Context Required
Provide the LLM with relevant architectural context such as:
- Project Agency/Department
- Data Classification (e.g. OFFICIAL:Sensitive, PROTECTED)
- High-level business goals

### Expected Output
The LLM will generate a strictly formatted Markdown document adhering to Australian government standards (e.g. ACSC ISM, DTA, Privacy Act) based on the exact template definitions in the NinjArchi engine.
"""
    
    doc_path = os.path.join(DOCS_COMMANDS_DIR, filename)
    with open(doc_path, 'w', encoding='utf-8') as f:
        f.write(doc_content)
        
    commands.append((title, command_id, f"commands/{filename}"))

# Sort commands alphabetically
commands.sort(key=lambda x: x[0])

# Update mkdocs.yml
with open("mkdocs.yml", 'r', encoding='utf-8') as f:
    mkdocs = f.read()

# Replace the Core Commands and Governed Commands sections with a unified Command Reference
nav_commands = "  - Command Reference:\n"
for title, cmd, path in commands:
    nav_commands += f"      - {title}: {path}\n"

# Regex replace the old nav sections
import re
new_mkdocs = re.sub(
    r'  - Core Commands:.*?  - Examples & Tutorials:', 
    nav_commands + '  - Examples & Tutorials:', 
    mkdocs, 
    flags=re.DOTALL
)

with open("mkdocs.yml", 'w', encoding='utf-8') as f:
    f.write(new_mkdocs)

print(f"Successfully rebuilt documentation for {len(commands)} commands.")
