import os

OLD_VERSION = "4.8.0"
NEW_VERSION = "1.3.0"

files_to_update = [
    "VERSION",
    "README.md",
    "pyproject.toml",
    r"ninjarchi-kiro\skills\architecture-workflow\README.md",
    r"ninjarchi-gemini\VERSION",
    r"ninjarchi-copilot\VERSION",
    r"ninjarchi-copilot\skills\architecture-workflow\README.md",
    r"ninjarchi-gemini\gemini-extension.json",
    r"ninjarchi-claude\VERSION",
    r"ninjarchi-claude\skills\architecture-workflow\README.md",
    r"ninjarchi-claude\CHANGELOG.md",
    r"ninjarchi-amazon-q\skills\architecture-workflow\README.md",
    "Folder_Details.md",
    r"docs\README.md",
    "COMMAND_DETAILS.md",
    r".claude-plugin\marketplace.json"
]

print(f"Starting version update from {OLD_VERSION} to {NEW_VERSION}...")

count = 0
for file_path in files_to_update:
    # Handle windows/unix path compatibility
    normalized_path = file_path.replace("\\", os.sep).replace("/", os.sep)
    
    if not os.path.exists(normalized_path):
        print(f"Warning: File not found: {normalized_path}")
        continue
    
    try:
        with open(normalized_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        # Replace the version string
        new_content = content.replace(OLD_VERSION, NEW_VERSION)
        
        if new_content != content:
            with open(normalized_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            count += 1
            print(f"Updated: {normalized_path}")
        else:
            print(f"No changes needed for: {normalized_path}")
            
    except Exception as e:
        print(f"Error updating {normalized_path}: {e}")

print(f"\nVersion update complete. {count} files updated.")
