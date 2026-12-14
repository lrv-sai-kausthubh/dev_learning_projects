const input = document.getElementById("input-el");
const save_btn = document.getElementById("input-btn");
const tab_btn = document.getElementById("tab-btn");
const delete_btn = document.getElementById("delete-btn");
const UlEl = document.getElementById("ul-el");

// Safely load saved leads from localStorage (resets if invalid JSON is found)
let leads = [];
try {
    const savedLeads = JSON.parse(localStorage.getItem("leads"));
    if (Array.isArray(savedLeads)) {
        leads = savedLeads;
    }
} catch (error) {
    localStorage.removeItem("leads");
}

for (let i = 0; i < leads.length; i++) {
    render_lead(leads[i]);
}

// Reusable function to push any lead and sync localStorage
function push_ele(lead) {
    leads.push(lead);
    localStorage.setItem("leads", JSON.stringify(leads));
}

// Appends a single <li> to the list
function render_lead(lead) {
    let list_item = `
        <li>
            <a target="_blank" href="${lead}">
                ${lead}
            </a>
        </li>
    `;
    UlEl.innerHTML += list_item;
}

// 1. Save Input button
save_btn.addEventListener("click", () => {
    if (input.value.trim() !== "") {
        render_lead(input.value);
        push_ele(input.value);
        input.value = "";
    } else {
        alert("Please type something");
    }
});

// 2. Save Current Chrome Tab button
tab_btn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        let currentUrl = tabs[0].url;
        render_lead(currentUrl);
        push_ele(currentUrl);
    });
});

// 3. Delete All button (double-click to prevent accidental deletion)
delete_btn.addEventListener("dblclick", () => {
    localStorage.clear();
    leads = [];
    UlEl.innerHTML = "";
});
