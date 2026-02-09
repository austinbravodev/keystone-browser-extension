const PAGE_PATHS = [
  "posts",
  "topics",
  "pages",
  "journalists",
  "shows",
  "regions",
];

let linkURLIntervalID = null;

function clearLinkURLIntervalID(intervalID) {
  clearInterval(intervalID);
  linkURLIntervalID = null;
}

const observer = new MutationObserver(() => {
  if (linkURLIntervalID) clearLinkURLIntervalID(linkURLIntervalID);
  const pathArr = window.location.pathname.slice(1).split("/");

  if (pathArr.length > 1 && PAGE_PATHS.includes(pathArr[0])) {
    let linkURLTry = 1;

    linkURLIntervalID = setInterval(() => {
      console.log("Link URL attempt: " + linkURLTry);

      const linkURLTries = 8;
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

      if (linkURLTry > linkURLTries) clearLinkURLIntervalID(linkURLIntervalID);
    }, 1000);
  }
});

observer.observe(document.querySelector("#__next"), {
  childList: true,
});
