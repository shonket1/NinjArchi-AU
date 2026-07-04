import os
import glob

# Files to delete
targets = [
    "docs/guides/dos.md",
    "docs/guides/aus-cloud-search.md",
    "docs/guides/aus-cloud-clarify.md",
    "docs/guides/gcloud-search.md",
    "docs/guides/gcloud-clarify.md",
    "templates/gcloud-clarify-template.md"
]

# Root directory of the repository
workspace_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))

# Find all platform directories
platform_dirs = [d for d in os.listdir(workspace_root) if d.startswith('ninjarchi-') and os.path.isdir(os.path.join(workspace_root, d))]

deleted_count = 0

print("Starting cleanup of legacy Australian/G-Cloud files...\n")

for platform in platform_dirs:
    for target in targets:
        file_path = os.path.join(workspace_root, platform, target)
        if os.path.exists(file_path):
            try:
                os.remove(file_path)
                print(f"Deleted: {os.path.relpath(file_path, workspace_root)}")
                deleted_count += 1
            except Exception as e:
                print(f"Error deleting {file_path}: {e}")

print(f"\nCleanup complete. Successfully deleted {deleted_count} files.")
