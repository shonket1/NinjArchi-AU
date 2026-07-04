# Visual Workflow Diagram

```mermaid
flowchart TD
    A[Start: /ninjarchi.init] --> B[Strategy & Business Case]
    B --> C[/ninjarchi.strategy]
    B --> D[/ninjarchi.sbc]
    C & D --> E[Compliance & Sovereignty Layer]
    E --> F[/ninjarchi.secure]
    E --> G[/ninjarchi.au-irap]
    E --> H[/ninjarchi.au-essential8]
    F & G & H --> I[Risk & Governance]
    I --> J[/ninjarchi.risk]
    I --> K[/ninjarchi.au-ai-ethics]
    J & K --> L[Delivery Layer]
    L --> M[/ninjarchi.backlog]
    L --> N[/ninjarchi.roadmap]
    L --> O[/ninjarchi.plan]
    M & N & O --> P[Quality Gate]
    P --> Q[/ninjarchi.analyze]
    Q --> R[✅ Ready for Gateway / ATO / Board]

    style A fill:#87CEEB
    style R fill:#90EE90
```

**How to use**: Copy the Mermaid code above into any Mermaid-compatible viewer (GitHub, Obsidian, Notion, VS Code Mermaid plugin, etc.).
