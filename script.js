// HW8: Form with Validation and API Fetch
// All event listeners are added here (no inline handlers).

const form = document.querySelector("#signup-form");
const formStatus = document.querySelector("#form-status");

// The fields to check. Each one has a function that returns an error message
// or an empty string when the value is fine.
const fields = [
  {
    input: document.querySelector("#full-name"),
    check: function (value) {
      if (value === "") return "Enter your full name.";
      if (value.length < 2) return "Name must be at least 2 characters.";
      return "";
    }
  },
  {
    input: document.querySelector("#email"),
    check: function (value) {
      if (value === "") return "Enter your email address.";
      // Format check: text, then @, then a domain with a dot (name@example.com)
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(value)) return "Enter an email like name@example.com.";
      return "";
    }
  },
  {
    input: document.querySelector("#phone"),
    check: function (value) {
      if (value === "") return "Enter your phone number.";
      // Format check: remove spaces, dashes, dots and brackets, then need exactly 10 digits
      const digits = value.replace(/[\s\-.()]/g, "");
      if (!/^\d{10}$/.test(digits)) return "Enter 10 digits, like 555-123-4567.";
      return "";
    }
  },
  {
    input: document.querySelector("#day"),
    check: function (value) {
      if (value === "") return "Choose a study day.";
      return "";
    }
  },
  {
    input: document.querySelector("#goal"),
    check: function (value) {
      if (value === "") return "Tell us what you want to study.";
      if (value.length < 10) return "Write at least 10 characters.";
      return "";
    }
  }
];

function getErrorBox(input) {
  return document.querySelector("#" + input.id + "-error");
}

function showError(input, message) {
  input.setAttribute("aria-invalid", "true");
  getErrorBox(input).textContent = message;
}

function clearError(input) {
  input.removeAttribute("aria-invalid");
  getErrorBox(input).textContent = "";
}

// Returns true when the field is valid, and shows the error when it is not
function validateField(field) {
  const message = field.check(field.input.value.trim());
  if (message === "") {
    clearError(field.input);
    return true;
  }
  showError(field.input, message);
  return false;
}

function showFormStatus(type, message) {
  formStatus.className = "form-status " + (type === "success" ? "is-success" : "is-error");
  formStatus.textContent = message;
}

// The error goes away as soon as the user starts typing or changes the field
fields.forEach(function (field) {
  const eventName = field.input.tagName === "SELECT" ? "change" : "input";
  field.input.addEventListener(eventName, function () {
    clearError(field.input);
    formStatus.className = "form-status";
    formStatus.textContent = "";
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Check every field so all errors show at once
  const results = fields.map(validateField);
  const errorCount = results.filter(function (ok) { return !ok; }).length;

  if (errorCount > 0) {
    const word = errorCount === 1 ? "error" : "errors";
    showFormStatus("error", "Please fix " + errorCount + " " + word + " below.");
    // Move focus to the first field with a problem
    fields[results.indexOf(false)].input.focus();
    return;
  }

  const name = fields[0].input.value.trim();
  const day = fields[3].input.value;
  showFormStatus("success", "Thank you, " + name + ". You are signed up for " + day + ". This is a demo form and nothing is sent.");
  form.reset();
});

// ------------------------------
// Bonus: fetch() a free public API and show the result in the DOM
const weatherButton = document.querySelector("#weather-button");
const weatherResult = document.querySelector("#weather-result");

// Open-Meteo needs no key. This URL asks for the current weather in New York.
const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=40.71&longitude=-74.01" +
  "&current=temperature_2m,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph";

function showWeather(type, message) {
  weatherResult.className = "weather-result " + (type === "success" ? "is-success" : "is-error");
  weatherResult.textContent = message;
}

weatherButton.addEventListener("click", function () {
  weatherButton.disabled = true;
  weatherResult.className = "weather-result";
  weatherResult.textContent = "Loading the weather...";

  fetch(weatherUrl)
    .then(function (response) {
      // response.ok is false for errors like 404 or 500
      if (!response.ok) {
        throw new Error("Bad response: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      const temp = Math.round(data.current.temperature_2m);
      const wind = Math.round(data.current.wind_speed_10m);
      showWeather("success", "New York right now: " + temp + " degrees F, wind " + wind + " mph.");
    })
    .catch(function () {
      showWeather("error", "Sorry, the weather could not load. Check your connection and try again.");
    })
    .finally(function () {
      weatherButton.disabled = false;
    });
});
