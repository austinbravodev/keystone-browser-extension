const enhanceFileInputs = () => {
  for (const fileInput of document.querySelectorAll("input[type=file]")) {
    const fileInputParent = fileInput.parentElement;

    fileInputParent.classList.add("fileInputParent");

    fileInput.addEventListener("change", (ev) => {
      console.log("Change event fired");
    });
    fileInput.addEventListener("input", (ev) => {
      console.log("Input event fired");
    });
    fileInput.addEventListener("click", (ev) => {
      console.log("Click event fired");
    });

    fileInputParent.addEventListener("drop", (ev) => {
      // Prevent default behavior (Prevent file from being opened)
      ev.preventDefault();

      if (/*ev.dataTransfer.items*/ false) {
        // Use DataTransferItemList interface to access the file(s)
        [...ev.dataTransfer.items].forEach((item, i) => {
          // If dropped items aren't files, reject them
          if (item.kind === "file") {
            const file = item.getAsFile();
          }
        });
      } else {
        // Use DataTransfer interface to access the file(s)
        fileInput.files = ev.dataTransfer.files;

        fileInput.dispatchEvent(new Event("change"));
        fileInput.dispatchEvent(new Event("input"));

        const $btn =
          fileInput.previousElementSibling.lastElementChild.firstElementChild
            .firstElementChild.firstElementChild;

        fileInput.dispatchEvent(new Event("click"));
        $btn.dispatchEvent(new Event("click"));

        console.log(fileInput.files);
      }
    });

    fileInputParent.addEventListener("dragover", (ev) => {
      // Prevent default behavior (Prevent file from being opened)
      ev.preventDefault();
    });
  }
};

// chrome.scripting.executeScript({
//   target: { tabId: tab.id },
//   func: enhanceFileInputs,
// });

// enhanceFileInputs();

const linkURLIntervalID = setInterval(linkURL, 1000);
let linkURLTry = 1;

function linkURL() {
  console.log("Link URL attempt: " + linkURLTry);

  const linkURLTries = 5;
  const $labels = document.querySelectorAll(
    ".css-bkb1wo label.css-11ditgu:not([for])",
  );

  for (const $label of $labels) {
    if ($label.textContent === "URL") {
      const $link = document.createElement("a");
      const url = $label.nextSibling;
      $link.href = url.nodeValue;
      $link.target = "_blank";

      const $icon = document.createElement("span");
      $icon.id = "linkURLIcon";
      $icon.innerHTML = "&nearr;";

      url.replaceWith($link);
      $link.appendChild(url);
      $link.insertAdjacentElement("afterend", $icon);

      linkURLTry = linkURLTries;
    }
  }

  linkURLTry += 1;

  if (linkURLTry > linkURLTries) clearInterval(linkURLIntervalID);
}
