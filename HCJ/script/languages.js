// Base languages list + 20 Indian languages
const languages = [
  // Original 59 languages...
  {
    no: "0",
    name: "Auto",
    native: "Detect",
    code: "auto",
    supported: true,
  },
  {
    no: "1",
    name: "Afrikaans",
    native: "Afrikaans",
    code: "af",
    supported: true,
  },
  {
    no: "2",
    name: "Albanian",
    native: "Shqip",
    code: "sq",
    supported: true,
  },
  {
    no: "3",
    name: "Arabic",
    native: "عربي",
    code: "ar",
    supported: true,
  },
  {
    no: "4",
    name: "Armenian",
    native: "Հայերէն",
    code: "hy",
    supported: true,
  },
  {
    no: "5",
    name: "Azerbaijani",
    native: "آذربایجان دیلی",
    code: "az",
    supported: true,
  },
  {
    no: "6",
    name: "Basque",
    native: "Euskara",
    code: "eu",
    supported: true,
  },
  {
    no: "7",
    name: "Belarusian",
    native: "Беларуская",
    code: "be",
    supported: true,
  },
  {
    no: "8",
    name: "Bulgarian",
    native: "Български",
    code: "bg",
    supported: true,
  },
  {
    no: "9",
    name: "Catalan",
    native: "Català",
    code: "ca",
    supported: true,
  },
  {
    no: "10",
    name: "Chinese (Simplified)",
    native: "中文简体",
    code: "zh-CN",
    supported: true,
  },
  {
    no: "11",
    name: "Chinese (Traditional)",
    native: "中文繁體",
    code: "zh-TW",
    supported: true,
  },
  {
    no: "12",
    name: "Croatian",
    native: "Hrvatski",
    code: "hr",
    supported: true,
  },
  {
    no: "13",
    name: "Czech",
    native: "Čeština",
    code: "cs",
    supported: true,
  },
  {
    no: "14",
    name: "Danish",
    native: "Dansk",
    code: "da",
    supported: true,
  },
  {
    no: "15",
    name: "Dutch",
    native: "Nederlands",
    code: "nl",
    supported: true,
  },
  {
    no: "16",
    name: "English",
    native: "English",
    code: "en",
    supported: true,
  },
  {
    no: "17",
    name: "Estonian",
    native: "Eesti keel",
    code: "et",
    supported: true,
  },
  {
    no: "18",
    name: "Filipino",
    native: "Filipino",
    code: "tl",
    supported: true,
  },
  {
    no: "19",
    name: "Finnish",
    native: "Suomi",
    code: "fi",
    supported: true,
  },
  {
    no: "20",
    name: "French",
    native: "Français",
    code: "fr",
    supported: true,
  },
  {
    no: "21",
    name: "Galician",
    native: "Galego",
    code: "gl",
    supported: true,
  },
  {
    no: "22",
    name: "Georgian",
    native: "ქართული",
    code: "ka",
    supported: true,
  },
  {
    no: "23",
    name: "German",
    native: "Deutsch",
    code: "de",
    supported: true,
  },
  {
    no: "24",
    name: "Greek",
    native: "Ελληνικά",
    code: "el",
    supported: true,
  },
  {
    no: "25",
    name: "Gujarati",
    native: "ગુજરાતી",
    code: "gu",
    supported: true,
  },
  {
    no: "26",
    name: "Hindi",
    native: "हिन्दी",
    code: "hi",
    supported: true,
  },
  {
    no: "27",
    name: "Kannada",
    native: "ಕನ್ನಡ",
    code: "kn",
    supported: true,
  },
  {
    no: "28",
    name: "Kashmiri",
    native: "کٲشُر",
    code: "ks",
    supported: false,
  },
  {
    no: "29",
    name: "Konkani",
    native: "कोंकणी",
    code: "kok",
    supported: false,
  },
  {
    no: "30",
    name: "Maithili",
    native: "मैथिली",
    code: "mai",
    supported: false,
  },
  {
    no: "31",
    name: "Malayalam",
    native: "മലയാളം",
    code: "ml",
    supported: true,
  },
  {
    no: "32",
    name: "Manipuri",
    native: "মেইতেই লোন্",
    code: "mni",
    supported: false,
  },
  {
    no: "33",
    name: "Marathi",
    native: "मराठी",
    code: "mr",
    supported: true,
  },
  {
    no: "34",
    name: "Nepali",
    native: "नेपाली",
    code: "ne",
    supported: true,
  },
  {
    no: "35",
    name: "Odia",
    native: "ଓଡ଼ିଆ",
    code: "or",
    supported: true,
  },
  {
    no: "36",
    name: "Punjabi",
    native: "ਪੰਜਾਬੀ",
    code: "pa",
    supported: true,
  },
  {
    no: "37",
    name: "Sanskrit",
    native: "संस्कृतम्",
    code: "sa",
    supported: false,
  },
  {
    no: "38",
    name: "Santali",
    native: "ᱥᱟᱱᱛᱟᱲᱤ",
    code: "sat",
    supported: false,
  },
  {
    no: "39",
    name: "Sindhi",
    native: "سنڌي",
    code: "sd",
    supported: true,
  },
  {
    no: "40",
    name: "Tamil",
    native: "தமிழ்",
    code: "ta",
    supported: true,
  },
  {
    no: "41",
    name: "Telugu",
    native: "తెలుగు",
    code: "te",
    supported: true,
  },
  {
    no: "42",
    name: "Urdu",
    native: "اردو",
    code: "ur",
    supported: true,
  },
];

// Populate dropdown with support check
function populateDropdown(dropdown, options) {
  const ul = dropdown.querySelector("ul");
  ul.innerHTML = "";

  options.forEach((option) => {
    const li = document.createElement("li");
    li.innerHTML = `${option.name} (${option.native})`;
    li.dataset.value = option.code;
    li.classList.add("option");

    if (!option.supported) {
      li.classList.add("disabled");
      li.title = "Not supported by Google Translate";
    }

    ul.appendChild(li);
  });

  ul.addEventListener("click", (e) => {
    if (e.target.classList.contains("option") && !e.target.classList.contains("disabled")) {
      dropdown.querySelectorAll(".option").forEach((opt) => opt.classList.remove("active"));
      e.target.classList.add("active");

      const selected = dropdown.querySelector(".selected");
      selected.innerHTML = e.target.innerHTML;
      selected.dataset.value = e.target.dataset.value;

      translate();
    }
  });
}

// Initialize dropdowns
populateDropdown(document.querySelector("#input-language"), languages);
populateDropdown(document.querySelector("#output-language"), languages);
