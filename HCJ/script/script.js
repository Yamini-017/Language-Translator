const dropdowns = document.querySelectorAll(".dropdown-container"),
  inputLanguageDropdown = document.querySelector("#input-language"),
  outputLanguageDropdown = document.querySelector("#output-language");

// Populate dropdown and bind event listener
function populateDropdown(dropdown, options) {
  const ul = dropdown.querySelector("ul");
  ul.innerHTML = "";
  options.forEach((option) => {
    const li = document.createElement("li");
    li.innerHTML = `${option.name} (${option.native})`;
    li.dataset.value = option.code;
    li.classList.add("option");
    ul.appendChild(li);
  });

  // Delegate click event for options
  ul.addEventListener("click", (e) => {
    if (e.target.classList.contains("option")) {
      dropdown.querySelectorAll(".option").forEach((opt) =>
        opt.classList.remove("active")
      );
      e.target.classList.add("active");

      const selected = dropdown.querySelector(".selected");
      selected.innerHTML = e.target.innerHTML;
      selected.dataset.value = e.target.dataset.value;

      translate();
    }
  });
}

populateDropdown(inputLanguageDropdown, languages);
populateDropdown(outputLanguageDropdown, languages);

// Toggle dropdown visibility
dropdowns.forEach((dropdown) => {
  dropdown.addEventListener("click", () => {
    dropdown.classList.toggle("active");
  });
});

// Close dropdown if clicked outside
document.addEventListener("click", (e) => {
  dropdowns.forEach((dropdown) => {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove("active");
    }
  });
});

// Swap languages and text
const swapBtn = document.querySelector(".swap-position"),
  inputLanguage = inputLanguageDropdown.querySelector(".selected"),
  outputLanguage = outputLanguageDropdown.querySelector(".selected"),
  inputTextElem = document.querySelector("#input-text"),
  outputTextElem = document.querySelector("#output-text");

swapBtn.addEventListener("click", () => {
  // Swap selected languages
  const tempHTML = inputLanguage.innerHTML;
  inputLanguage.innerHTML = outputLanguage.innerHTML;
  outputLanguage.innerHTML = tempHTML;

  const tempValue = inputLanguage.dataset.value;
  inputLanguage.dataset.value = outputLanguage.dataset.value;
  outputLanguage.dataset.value = tempValue;

  // Swap text
  const tempText = inputTextElem.value;
  inputTextElem.value = outputTextElem.value;
  outputTextElem.value = tempText;

  translate();
});

// Translation function
function translate() {
  const inputText = inputTextElem.value;
  const inputLang = inputLanguageDropdown.querySelector(".selected").dataset.value;
  const outputLang = outputLanguageDropdown.querySelector(".selected").dataset.value;

  if (!inputText.trim()) {
    outputTextElem.value = "";
    return;
  }

  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${inputLang}&tl=${outputLang}&dt=t&q=${encodeURIComponent(
    inputText
  )}`;

  fetch(url)
    .then((response) => response.json())
    .then((json) => {
      outputTextElem.value = json[0].map((item) => item[0]).join("");
    })
    .catch((error) => {
      console.error("Translation error:", error);
    });
}

// Handle text input, character limit & live translation
const inputChars = document.querySelector("#input-chars");

inputTextElem.addEventListener("input", () => {
  // Limit input
  if (inputTextElem.value.length > 5000) {
    inputTextElem.value = inputTextElem.value.slice(0, 5000);
  }

  // Update character count
  inputChars.innerHTML = inputTextElem.value.length;

  // Trigger translation
  translate();
});

// Upload document
const uploadDocument = document.querySelector("#upload-document"),
  uploadTitle = document.querySelector("#upload-title");

uploadDocument.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (
    file &&
    [
      "application/pdf",
      "text/plain",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ].includes(file.type)
  ) {
    uploadTitle.innerHTML = file.name;
    const reader = new FileReader();
    reader.readAsText(file);
    reader.onload = (e) => {
      inputTextElem.value = e.target.result;
      inputChars.innerHTML = inputTextElem.value.length;
      translate();
    };
  } else {
    alert("Please upload a valid file type (PDF, TXT, DOC, DOCX)");
  }
});

// Download translated text
const downloadBtn = document.querySelector("#download-btn");

downloadBtn.addEventListener("click", () => {
  const outputText = outputTextElem.value;
  const outputLang = outputLanguageDropdown.querySelector(".selected").dataset.value;

  if (outputText) {
    const blob = new Blob([outputText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.download = `translated-to-${outputLang}.txt`;
    a.href = url;
    a.click();
    URL.revokeObjectURL(url);
  } else {
    alert("No translated text to download.");
  }
});

// Dark mode toggle
const darkModeCheckbox = document.getElementById("dark-mode-btn");

darkModeCheckbox.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});
