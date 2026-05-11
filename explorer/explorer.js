const fileTree = document.getElementById("fileTree");

async function refreshExplorer() {
    const data = await apiFS();

    kernelState.cwd = data.cwd;

    renderTree(data.tree, fileTree, "");
}

function renderTree(nodes, parent, path) {

    parent.innerHTML = "";

    nodes.forEach(node => {

        const full = path + "/" + node.name;

        const div = document.createElement("div");

        if (node.type === "folder") {

            const open = kernelState.expanded.has(full);

            div.textContent = (open ? "📂 " : "📁 ") + node.name;

            div.onclick = () => {
                if (open) kernelState.expanded.delete(full);
                else kernelState.expanded.add(full);
                refreshExplorer();
            };

        } else {
            div.textContent = "📄 " + node.name;
        }

        parent.appendChild(div);
    });
}

refreshExplorer();