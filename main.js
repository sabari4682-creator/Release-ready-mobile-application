import { summarizeText } from "./summarizer.js";
import "./style.css";

const input = document.querySelector("#sourceText");
const output = document.querySelector("#summary");
const button = document.querySelector("#summarizeButton");
const status = document.querySelector("#status");

button.addEventListener("click", async () => {
  const text = input.value.trim();
  if (!text) {
    status.textContent = "Please enter some text first.";
    input.focus();
    return;
  }

  button.disabled = true;
  status.textContent = "Generating summary...";
  output.value = "";

  try {
    output.value = await summarizeText(text);
    status.textContent = "Summary generated successfully.";
  } catch (error) {
    status.textContent = error.message || "Something went wrong.";
  } finally {
    button.disabled = false;
  }
});