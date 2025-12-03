async function loadCommands() {
const res = await fetch("data/commands.json");
const commands = await res.json();
return commands;
}


function renderCommands(commands) {
const list = document.getElementById("commandsList");
list.innerHTML = "";


commands.forEach(cmd => {
const box = document.createElement("div");
box.className = "command-box";
box.innerHTML = `
<h3>${cmd.command}</h3>
<p>${cmd.description}</p>
<pre>Example: ${cmd.example}</pre>
`;
list.appendChild(box);
});
}


function filterCommands(commands, query) {
return commands.filter(c => c.command.includes(query) || c.description.includes(query));
}


function setupTerminal(commands) {
const input = document.getElementById("terminalInput");
const output = document.getElementById("terminalOutput");


input.addEventListener("keypress", e => {
if (e.key === "Enter") {
const cmd = input.value.trim();
input.value = "";


const found = commands.find(c => c.command === cmd);
output.innerHTML += `\n$ ${cmd}`;


if (found) {
output.innerHTML += `\n${found.fake_output}\n`;
} else {
output.innerHTML += `\nCommand not found.\n`;
}


output.scrollTop = output.scrollHeight;
}
});
}


// Main
loadCommands().then(commands => {
renderCommands(commands);


document.getElementById("search").addEventListener("input", e => {
const q = e.target.value.toLowerCase();
const filtered = filterCommands(commands, q);
renderCommands(filtered);
});


setupTerminal(commands);
});