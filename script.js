const providerConfig = {
  aws: {
    label: "AWS",
    agentService: "Amazon Bedrock AgentCore",
    hostingService: "Amazon EKS + EC2",
    orchestrationBase: 0.0021,
    managedOps: 460,
  },
  azure: {
    label: "Azure",
    agentService: "Azure AI Agent Service",
    hostingService: "AKS + Virtual Machine Scale Sets",
    orchestrationBase: 0.0023,
    managedOps: 500,
  },
  gcp: {
    label: "GCP",
    agentService: "Vertex AI Agent Builder",
    hostingService: "GKE + Compute Engine",
    orchestrationBase: 0.002,
    managedOps: 440,
  },
};

const inputIds = [
  "provider",
  "agents",
  "tasksPerDay",
  "tokensPerTask",
  "modelCostPerM",
  "computeNodes",
  "nodeCost",
  "k8sPremium",
  "hoursSaved",
  "laborRate",
  "revenueUplift",
  "riskOverhead",
];

const els = Object.fromEntries(inputIds.map((id) => [id, document.getElementById(id)]));
const providerName = document.getElementById("agentService");
const hostingName = document.getElementById("hostingService");

function asNumber(value) {
  const num = Number(value);
  return Number.isFinite(num) ? num : 0;
}

function currency(amount) {
  return amount.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
}

function percent(value) {
  return `${value.toFixed(1)}%`;
}

function syncProviderLabels() {
  const selected = providerConfig[els.provider.value];
  providerName.value = selected.agentService;
  hostingName.value = selected.hostingService;
}

function calculate() {
  const provider = providerConfig[els.provider.value];
  const agents = asNumber(els.agents.value);
  const tasksPerDay = asNumber(els.tasksPerDay.value);
  const tokensPerTask = asNumber(els.tokensPerTask.value);
  const modelCostPerM = asNumber(els.modelCostPerM.value);
  const computeNodes = asNumber(els.computeNodes.value);
  const nodeCost = asNumber(els.nodeCost.value);
  const k8sPremium = asNumber(els.k8sPremium.value);
  const hoursSaved = asNumber(els.hoursSaved.value);
  const laborRate = asNumber(els.laborRate.value);
  const revenueUplift = asNumber(els.revenueUplift.value);
  const riskOverhead = asNumber(els.riskOverhead.value);

  const monthlyTasks = agents * tasksPerDay * 30;
  const monthlyTokens = monthlyTasks * tokensPerTask;
  const modelSpend = (monthlyTokens / 1_000_000) * modelCostPerM;
  const orchestrationSpend = monthlyTasks * provider.orchestrationBase;
  const hostingSpend = computeNodes * nodeCost + k8sPremium + provider.managedOps;
  const monthlyCost = modelSpend + orchestrationSpend + hostingSpend + riskOverhead;

  const laborSavings = monthlyTasks * hoursSaved * laborRate;
  const monthlyValue = laborSavings + revenueUplift;
  const netBenefit = monthlyValue - monthlyCost;
  const roi = monthlyCost > 0 ? (netBenefit / monthlyCost) * 100 : 0;
  const paybackMonths = netBenefit > 0 ? monthlyCost / netBenefit : null;

  document.getElementById("monthlyCost").textContent = currency(monthlyCost);
  document.getElementById("monthlyValue").textContent = currency(monthlyValue);
  document.getElementById("netBenefit").textContent = currency(netBenefit);
  document.getElementById("roi").textContent = percent(roi);
  document.getElementById("payback").textContent = paybackMonths ? `${paybackMonths.toFixed(2)} months` : "No payback (negative net)";
  document.getElementById("assumptionNote").textContent =
    `${provider.label} assumption: ${provider.agentService} orchestration at $${provider.orchestrationBase.toFixed(4)} per task and ${provider.hostingService} managed operations baseline of ${currency(provider.managedOps)}/month.`;
}

els.provider.addEventListener("change", () => {
  syncProviderLabels();
  calculate();
});

for (const id of inputIds) {
  if (id !== "provider") {
    els[id].addEventListener("input", calculate);
  }
}

document.getElementById("calculate").addEventListener("click", calculate);

syncProviderLabels();
calculate();
