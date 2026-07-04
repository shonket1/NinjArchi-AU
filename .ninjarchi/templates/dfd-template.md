# Logical Data Flow Diagram (DFD)

> **Template Origin**: Official | **NinjArchi Version**: [VERSION] | **Command**: `/ninjarchi.dfd`

## 1. Context Statement
**Scope**: [Description of the system boundaries]

## 2. Level 0 / Level 1 DFD (Mermaid)
```mermaid
graph TD
    %% Define Styles (Yourdon-DeMarco approximations)
    classDef external fill:#f9f9f9,stroke:#333,stroke-width:2px;
    classDef process fill:#e1f5fe,stroke:#01579b,stroke-width:2px,shape:circle;
    classDef datastore fill:#fff3e0,stroke:#e65100,stroke-width:2px,shape:cylinder;

    %% Entities
    E1[External Entity: User]:::external
    
    %% Processes
    P1((Process: 1.0 Handle Request)):::process
    
    %% Data Stores
    D1[(Data Store: D1 Inventory)]:::datastore

    %% Data Flows
    E1 -- "Data Flow: Order Details" --> P1
    P1 -- "Data Flow: Inventory Check" --> D1
    D1 -- "Data Flow: Stock Status" --> P1
```

## 3. Data Flow Dictionary
| Flow Name | Source | Destination | Data Elements Included |
|-----------|--------|-------------|------------------------|
| [Order Details] | [User] | [Process 1.0] | [Item ID, Quantity, User ID] |
| [Inventory Check] | [Process 1.0] | [D1 Inventory] | [Item ID] |
