let commands = [];

// Load JSON file
fetch("./data/commands.json")
  .then(response => response.json())
  .then(data => {
      commands = data;
  })
  .catch(error => console.error("Error loading JSON:", error));


// Search Function
document.getElementById("searchBox").addEventListener("input", function () {
    let query = this.value.toLowerCase();
    let resultsDiv = document.getElementById("results");

    resultsDiv.innerHTML = "";

    let filtered = commands.filter(cmd =>
        cmd.command.toLowerCase().includes(query)
    );

    filtered.forEach(cmd => {
        resultsDiv.innerHTML += `
        <div class="command-card">
            <strong>${cmd.command}</strong><br>
            <p>${cmd.description}</p>
        </div>`;
    });

    if (filtered.length === 0 && query !== "") {
        resultsDiv.innerHTML = "<p>No command found.</p>";
    }
});


// Terminal Simulator
document.getElementById("terminalInput").addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        let input = event.target.value.trim();
        runCommand(input);
        event.target.value = "";
    }
});


function runCommand(cmd) {
    let outputDiv = document.getElementById("terminalOutput");

    // Find command in JSON
    let match = commands.find(c => c.command === cmd);

    if (match) {
        outputDiv.innerHTML += `<div>> <strong>${cmd}</strong>: ${match.description}</div>`;
    } else {
        outputDiv.innerHTML += `<div>> Command not found: ${cmd}</div>`;
    }

    outputDiv.scrollTop = outputDiv.scrollHeight;
}
