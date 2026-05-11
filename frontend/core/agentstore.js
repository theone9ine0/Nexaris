const STORAGE_KEY = "nexaris_agents";

export function loadAgents() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
}

export function saveAgents(store) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

export function createAgent(goal) {

    const store = loadAgents();

    const id = crypto.randomUUID();

    store[id] = {
        id,
        goal,
        status: "running",
        steps: [],
        createdAt: Date.now(),
        lastUpdated: Date.now()
    };

    saveAgents(store);

    return store[id];
}

export function updateAgent(id, patch) {

    const store = loadAgents();

    if (!store[id]) return;

    store[id] = {
        ...store[id],
        ...patch,
        lastUpdated: Date.now()
    };

    saveAgents(store);
    return store[id];
}

export function getAgent(id) {
    return loadAgents()[id];
}