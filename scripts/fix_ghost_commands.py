"""
Bulk fix non-standardized ghost commands to their canonical equivalents.

Ghost command mapping:
  /ninjarchi.au-data-sovereignty  ->  /ninjarchi.secure
  /ninjarchi.aus-gov-atrs         ->  /ninjarchi.atrs
  /ninjarchi.pia                  ->  /ninjarchi.au-privacy
"""
import os
import re

WORKSPACE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

REPLACEMENTS = [
    # au-data-sovereignty -> secure (handles bare command and backtick variants)
    (r"`/ninjarchi\.au-data-sovereignty`", "`/ninjarchi.secure`"),
    (r"/ninjarchi\.au-data-sovereignty", "/ninjarchi.secure"),
    # aus-gov-atrs -> atrs
    (r"`/ninjarchi\.aus-gov-atrs`", "`/ninjarchi.atrs`"),
    (r"/ninjarchi\.aus-gov-atrs", "/ninjarchi.atrs"),
    # pia -> au-privacy  (careful: only match the ninjarchi.pia command, not words like "pia" standalone)
    (r"`/ninjarchi\.pia`", "`/ninjarchi.au-privacy`"),
    (r"/ninjarchi\.pia\b", "/ninjarchi.au-privacy"),
]

EXTENSIONS = {".md", ".yaml", ".yml"}

changed_files = []

for root, dirs, files in os.walk(WORKSPACE):
    # Skip hidden dirs and git internals
    dirs[:] = [d for d in dirs if not d.startswith(".")]
    for fname in files:
        ext = os.path.splitext(fname)[1].lower()
        if ext not in EXTENSIONS:
            continue
        fpath = os.path.join(root, fname)
        try:
            with open(fpath, "r", encoding="utf-8", errors="replace") as f:
                original = f.read()
        except Exception as e:
            print(f"  SKIP (read error): {fpath}: {e}")
            continue

        updated = original
        for pattern, replacement in REPLACEMENTS:
            updated = re.sub(pattern, replacement, updated)

        if updated != original:
            with open(fpath, "w", encoding="utf-8") as f:
                f.write(updated)
            rel = os.path.relpath(fpath, WORKSPACE)
            changed_files.append(rel)
            print(f"  FIXED: {rel}")

print(f"\n✅ Done. {len(changed_files)} files updated.")
