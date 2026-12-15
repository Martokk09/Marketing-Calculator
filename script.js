
// GET HTML ELEMENTS
const totalRevenueInput = document.getElementById("totalRevenue");
const avgOrderValueInput = document.getElementById("avgOrderValue");

const leadRateInput = document.getElementById("leadRate");
const prospectRateInput = document.getElementById("prospectRate");

// RESULT ELEMENTS
const prospectsResult = document.getElementById("prospectsResult");
const leadsResult = document.getElementById("leadsResult");
const customersResult = document.getElementById("customersResult");

const chartProspects = document.getElementById("chartProspects");
const chartLeads = document.getElementById("chartLeads");
const chartCustomers = document.getElementById("chartCustomers");

// SLIDER LABELS
const leadRateValue = document.getElementById("leadRateValue");
const prospectRateValue = document.getElementById("prospectRateValue");

// MAIN CALCULATION FUNCTION
function calculateResults() {

    // GET INPUT VALUES
    const revenue = Number(totalRevenueInput.value);
    const averageOrder = Number(avgOrderValueInput.value);

    const leadRate = Number(leadRateInput.value);
    const prospectRate = Number(prospectRateInput.value);

    // CHECK INPUT VALUES
    if (
        !Number.isFinite(revenue) ||
        !Number.isFinite(averageOrder) ||
        revenue < 0 ||
        averageOrder <= 0
    ) {
        prospectsResult.textContent = "Invalid input";
        leadsResult.textContent = "Invalid input";
        customersResult.textContent = "Invalid input";
        return;
    }

    // FORMULA 1: CUSTOMERS
    const customers = revenue / averageOrder;

    // FORMULA 2: LEADS
    const leads = leadRate > 0
        ? (customers * 100) / leadRate
        : 0;

    // FORMULA 3: PROSPECTS
    const prospects = prospectRate > 0
        ? (leads * 100) / prospectRate
        : 0;

    // ROUND RESULTS UP TO WHOLE PEOPLE
    const roundedCustomers = Math.ceil(customers);
    const roundedLeads = Math.ceil(leads);
    const roundedProspects = Math.ceil(prospects);

    // UPDATE RESULT CARDS
    customersResult.textContent = roundedCustomers.toLocaleString("en-US");
    leadsResult.textContent = roundedLeads.toLocaleString("en-US");
    prospectsResult.textContent = roundedProspects.toLocaleString("en-US");

    // UPDATE FUNNEL CHART
    chartCustomers.textContent = roundedCustomers.toLocaleString("en-US");
    chartLeads.textContent = roundedLeads.toLocaleString("en-US");
    chartProspects.textContent = roundedProspects.toLocaleString("en-US");

    // UPDATE SLIDER PERCENTAGES
    leadRateValue.textContent = leadRate + "%";
    prospectRateValue.textContent = prospectRate + "%";
}

// LISTEN FOR INPUT CHANGES
totalRevenueInput.addEventListener("input", calculateResults);
avgOrderValueInput.addEventListener("input", calculateResults);

leadRateInput.addEventListener("input", calculateResults);
prospectRateInput.addEventListener("input", calculateResults);

// CALCULATE WHEN PAGE LOADS
calculateResults();
const currencySelect = document.getElementById("currency");
currencySelect.addEventListener("change", () => {
    document.title = `Marketing Calculator (${currencySelect.value})`;
});
document.getElementById("resetBtn").addEventListener("click", () => {
    totalRevenueInput.value = 10000;
    avgOrderValueInput.value = 100;
    leadRateInput.value = 20;
    prospectRateInput.value = 40;
    calculateResults();
});// temporary debug test
