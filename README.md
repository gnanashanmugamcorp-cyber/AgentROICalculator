# Agentic AI ROI/Cost Calculator

A lightweight browser app to estimate monthly costs and ROI for agentic AI systems on major hyperscalers.

## Highlights

- Supports **AWS**, **Azure**, and **GCP** assumptions.
- Automatically maps provider-specific services:
  - AWS → Amazon Bedrock AgentCore + EKS/EC2
  - Azure → Azure AI Agent Service + AKS/VMSS
  - GCP → Vertex AI Agent Builder + GKE/Compute Engine
- Calculates:
  - Monthly platform cost
  - Monthly business value
  - Net benefit
  - ROI percentage
  - Estimated payback period

## Run locally

1. From the repo root, start a local static server:

   ```bash
   python3 -m http.server 8000
   ```

2. Open the app in your browser:

   ```
   http://127.0.0.1:8000
   ```

3. Stop the server with `Ctrl+C` when done.

## How to test the app

### 1) Syntax check (quick sanity)

Run a JavaScript parse check:

```bash
node --check script.js
```

Expected: command exits successfully with no syntax errors.

### 2) Browser smoke test (manual)

1. Start the server:

   ```bash
   python3 -m http.server 8000
   ```

2. Open `http://127.0.0.1:8000`.
3. Verify default AWS mappings are shown:
   - Agent orchestration service: `Amazon Bedrock AgentCore`
   - Hosting platform: `Amazon EKS + EC2`
4. Change **Hyperscaler** to Azure and GCP and confirm the service labels update.
5. Change values like `Active agents`, `tasks per day`, `model cost`, and `revenue uplift`.
6. Confirm result cards update immediately:
   - Monthly Platform Cost
   - Monthly Business Value
   - Net Benefit
   - ROI
   - Estimated Payback

### 3) HTTP availability check (optional)

With server running:

```bash
curl -I http://127.0.0.1:8000
```

Expected: `HTTP/1.0 200 OK` (or equivalent success status).
