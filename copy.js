// Adds a Copy button to each command block. It stores nothing and sends nothing.
"use strict";
if (navigator.clipboard) {
  const status = document.createElement("p");
  status.className = "hidden-status";
  status.setAttribute("role", "status");
  document.body.append(status);

  for (const block of document.querySelectorAll("pre.command")) {
    const box = document.createElement("div");
    const button = document.createElement("button");
    const label = block.getAttribute("aria-label");
    let timer;
    box.className = "copy-box";
    button.className = "copy";
    button.type = "button";
    button.textContent = "Copy";
    button.setAttribute("aria-label", "Copy: " + label);
    block.replaceWith(box);
    box.append(block, button);

    button.addEventListener("click", async () => {
      let result = "Copied";
      try {
        await navigator.clipboard.writeText(block.textContent.trim());
      } catch {
        // The browser refused, so select the text for the visitor to copy.
        getSelection().selectAllChildren(block);
        result = "Selected";
      }
      button.textContent = result;
      const message = result + ": " + label;
      status.textContent = message;
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = "Copy";
        if (status.textContent === message) status.textContent = "";
      }, 2000);
    });
  }
}
