const API = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

const loadIssues = async () => {
    const res = await fetch(API);
    const data = await res.json();

    displayIssues(data.data);
};

const displayIssues = (issues) => {
    const container = document.getElementById("issues-container");
    container.innerHTML = "";

    issues.forEach(issue => {
        const div = document.createElement("div");

        div.className = getBorderClass(issue.status) + " bg-white p-4 rounded shadow cursor-pointer";

        div.onclick = () => showDetails(issue.id);

        div.innerHTML = `
            <h3 class="text-lg font-bold mb-2">${issue.title}</h3>
            <p class="text-gray-600 mb-2">${issue.description}</p>

            <p class="text-sm">
                <span class="font-semibold">Status:</span>
                <span class="${issue.status === "open" ? "text-green-600" : "text-purple-600"}">
                    ${issue.status}
                </span>
            </p>

            <p class="text-sm">
                <span class="font-semibold">Author:</span>
                ${issue.author}
            </p>
        `;

        container.appendChild(div);
    });
};

const filterOpen = async () => {
    const res = await fetch(API);
    const data = await res.json();

    const open = data.data.filter(i => i.status === "open");
    displayIssues(open);
};

const filterClosed = async () => {
    const res = await fetch(API);
    const data = await res.json();

    const closed = data.data.filter(i => i.status === "closed");
    displayIssues(closed);
};

const searchIssue = async () => {
    const value = document.getElementById("search").value;

    const res = await fetch(
        `https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${value}`
    );

    const data = await res.json();
    displayIssues(data.data);
};

loadIssues();

/* Spinner */
const toggleSpinner = (status) => {
    const spinner = document.getElementById("spinner");

    if (status) {
        spinner.classList.remove("hidden");
    } else {
        spinner.classList.add("hidden");
    }
};

/* Active tab */
const setActive = (btn) => {
    const buttons = document.querySelectorAll("button");

    buttons.forEach(b => b.classList.remove("active"));

    btn.classList.add("active");
};

/* Border color */
const getBorderClass = (status) => {
    return status === "open"
        ? "border-l-4 border-green-500"
        : "border-l-4 border-purple-500";
};

/* Modal */
const showDetails = async (id) => {
    const res = await fetch(
        `https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`
    );

    const data = await res.json();
    const issue = data.data;

    document.getElementById("modal-content").innerHTML = `
        <h2 class="text-xl font-bold mb-2">${issue.title}</h2>
        <p class="mb-2">${issue.description}</p>
        <p><b>Status:</b> ${issue.status}</p>
        <p><b>Author:</b> ${issue.author}</p>
        <p><b>Created:</b> ${issue.createdAt}</p>
    `;

    document.getElementById("modal").showModal();
};