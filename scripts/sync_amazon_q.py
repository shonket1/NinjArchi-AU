import os
import shutil

def sync_directories(src_dir, dest_dir, prefix="", is_template=False):
    if not os.path.exists(src_dir):
        print(f"Source directory not found: {src_dir}")
        return
    
    if not os.path.exists(dest_dir):
        os.makedirs(dest_dir)
        print(f"Created destination directory: {dest_dir}")
        
    for item in os.listdir(src_dir):
        src_path = os.path.join(src_dir, item)
        
        # If it's a directory, recursively sync it (useful for skills/)
        if os.path.isdir(src_path):
            dest_path = os.path.join(dest_dir, item)
            sync_directories(src_path, dest_path, prefix, is_template)
            continue
            
        if not item.endswith('.md'):
            continue
            
        # Determine destination filename
        dest_filename = f"{prefix}{item}" if prefix and not is_template else item
        dest_path = os.path.join(dest_dir, dest_filename)
        
        # Copy file
        shutil.copy2(src_path, dest_path)
        print(f"Synced: {item} -> {dest_path}")

def main():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    
    print("==================================================")
    print("🚀 SYNCING Tier 10 (Regulated Industry) UPDATES TO AMAZON Q...")
    print("==================================================")
    
    # 1. Sync Commands to Amazon Q Prompts
    claude_cmds = os.path.join(base_dir, "ninjarchi-claude", "commands")
    amazon_q_prompts = os.path.join(base_dir, "ninjarchi-amazon-q", "prompts")
    sync_directories(claude_cmds, amazon_q_prompts, prefix="ninjarchi-")
    
    # 2. Sync Templates to Amazon Q Templates
    core_templates = os.path.join(base_dir, ".ninjarchi", "templates")
    amazon_q_templates = os.path.join(base_dir, "ninjarchi-amazon-q", "templates")
    sync_directories(core_templates, amazon_q_templates, is_template=True)
    
    # 3. Sync Skills to Amazon Q Skills
    claude_skills = os.path.join(base_dir, "ninjarchi-claude", "skills")
    amazon_q_skills = os.path.join(base_dir, "ninjarchi-amazon-q", "skills")
    sync_directories(claude_skills, amazon_q_skills)

    print("\n✅ Synchronization Complete!")

if __name__ == "__main__":
    main()

