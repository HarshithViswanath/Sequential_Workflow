const form = document.getElementById("form");
const input = document.getElementById("raw");
const btn = document.getElementById("run");
const status = document.getElementById("status");

const outputs = {
  edited_text: document.getElementById("out-edited"),
  script_text: document.getElementById("out-script"),
  final_output: document.getElementById("out-final"),
};

function setOutput(el, text, placeholder = false) {
  el.textContent = text;
  el.classList.toggle("placeholder", placeholder);
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  btn.disabled = true;
  status.className = "status";
  status.textContent = "Running all three stages…";
  Object.values(outputs).forEach((el) => setOutput(el, "Working…", true));

  try {
    const res = await fetch("/api/run", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ raw_input: input.value }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.detail || "Request failed");

    for (const key in outputs) setOutput(outputs[key], data[key]);
    status.textContent = "Done.";
  } catch (err) {
    Object.values(outputs).forEach((el) => setOutput(el, "", true));
    status.className = "status error";
    status.textContent = err.message;
  } finally {
    btn.disabled = false;
  }
});
