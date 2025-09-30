# Realmstack

**Kubernetes-native agent infrastructure for realms, loops, and federated AI orchestration.**  

Realmstacks is an open, technology-neutral platform for deploying and coordinating AI agents inside **secure realms**. Built on Kubernetes with Istio service mesh, Realmstacks makes agent code clean, portable, and unconcerned with security or routing.  

At its core, Realmstacks provides:  
- **Control Plane** – APIs and runtime for creating realms, deploying agents, and managing realm contracts.  
- **Console** – A UI for simplifying YAML, managing agents, and tracing loops.  
- **Agent SDK** – TypeScript SDK with decorators, schemas, and runtime support.  
- **Base Image** – Docker image for running native Realmstacks agents.  
- **Helm Deployments** – One-shot install of control-plane, console, and Postgres schema.  

---

## Why Realmstack?

Modern AI orchestration is fragmented. Frameworks differ, integrations are ad-hoc, and security is bolted on. Realmstacks provides:  

- **Agent Neutrality**: Run LangChain, LlamaIndex, or custom agents inside universal containers.  
- **Inversion of Control**: Delegate all security and routing to Kubernetes + Istio — agent code stays clean.  
- **Realm Contracts**: Define how realms connect, what events can broadcast, and how loops span across boundaries.  
- **Distributed Federation**: Edge realms, core realms, and cross-internet connections form a recursive global intelligence fabric.  
- **Transparent Governance**: Realm routing and loop orchestration are auditable by design.  

---

## Architecture

- **Control Plane**  
  - REST/gRPC APIs: create realm, get realm info, deploy agent  
  - Postgres schema: realms, agents, contracts, loops  
  - Helm chart for deployment  

- **Console**  
  - Web UI for managing realms and agents  
  - Screenshots coming soon  

- **Agent SDK**  
  - TypeScript runtime and decorators  
  - Config schema for agent instances  
  - Simple resource claiming (Postgres tables, Mongo docs, etc.)  
  - Event subscriptions + loop participation  

- **Base Image**  
  - Runs native Realmstacks agents  
  - Enforces **stateless agent pattern** with shared cache memory  
  - High availability via Kubernetes scaling  

- **Platform Helm**  
  - Deploys control-plane, console, Postgres, Redis, Elasticsearch  
  - Incremental add-ons: tracing, auditing, schema registry  

---

## MVP Use Cases

- **Education Realm (DunkPilot)**:  
  Teachers load coursework into vector DBs. Student realms connect to school edge realms, enabling private Q&A, course-specific loops, and parent-child realm contracts.  

- **Cross-Domain Federation**:  
  Two Realmstacks instances exchange events/contracts securely across the internet, demonstrating recursive federated AI.  

---

## Roadmap

- ✅ Helm deployment of control-plane + console  
- ✅ Postgres schema for realms/agents/contracts  
- 🚧 SDK decorators for loops + events  
- 🚧 Agent registry + universal runtime containers  
- 🚧 Schema registry for agent config + contracts  
- 🚧 RealmChain (longer-term) for realm IDs + transparent verification  

---

## Philosophy 


> *Realmstacks isn’t about forcing choices — it’s about providing neutral, Kubernetes-native abstractions where agents can coordinate transparently, securely, and at scale.*  

> Agents live in **realms**. Realms enforce boundaries. Loops coordinate intelligence. And governance is baked into the architecture, not bolted on.  
