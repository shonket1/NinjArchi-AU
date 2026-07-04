import os
import re

# The Single Source of Truth for the new tiering
OLD_TIER = r"Tier-14"
NEW_TIER = "Tier 10 (Regulated Industry)"
OLD_TIER_NO_HYPHEN = r"Tier 14"

# Load the list of files to update
files_to_update = []
with open("Tier14_List.md", "r") as f:
    for line in f:
        # Match lines like "1. `path/to/file.md`" or similar
        match = re.search(r"`(.+?)`", line)
        if match:
            files_to_update.append(match.group(1))

print(f"Starting migration for {len(files_to_update)} files...")

count = 0
for file_path in files_to_update:
    if not os.path.exists(file_path):
        print(f"Warning: File not found: {file_path}")
        continue
    
    try:
        with open(file_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        # Perform replacements
        new_content = re.sub(OLD_TIER, NEW_TIER, content)
        new_content = re.sub(OLD_TIER_NO_HYPHEN, NEW_TIER, new_content)
        
        if new_content != content:
            with open(file_path, "w", encoding="utf-8") as f:
                f.write(new_content)
            count += 1
            print(f"Updated: {file_path}")
        else:
            print(f"No changes needed for: {file_path}")
            
    except Exception as e:
        print(f"Error updating {file_path}: {e}")

print(f"\nMigration complete. {count} files updated.")
