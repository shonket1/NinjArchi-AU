# Platform-Specific Troubleshooting Tips

#### **Claude (Claude.ai / Projects)**
- Best performance when used inside a **Claude Project** (keeps full context).
- If context feels lost: Type `/ninjarchi.analyze` to force a full workspace refresh.
- For long sessions, occasionally type “Summarise current state” to keep Claude focused.

#### **Gemini (gemini.google.com or VS Code extension)**
- Gemini can lose context faster than Claude. Always use the **Attach files** feature and attach the main `.ninjarchi/` folder when starting a new session.
- If Gemini refuses a command: Prefix with “Using the NinjArchi framework:” and retry.



#### **GitHub Copilot (VS Code)**
- Always use `@workspace` before every command:
  ```text
  @workspace /ninjarchi.init
  ```
- If Copilot ignores commands, type “Using NinjArchi framework rules:” first, then the command.

**General Tip for All Platforms**:  
After any major command, always run:
```text
/ninjarchi.analyze
```
This acts as the Quality Gate and catches inconsistencies early.
