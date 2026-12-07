# Homework 8: Form with Validation and API Fetch

DEV 140 Web Development. A study group sign up form with JavaScript validation, plus a weather button that uses fetch().

Files: `index.html`, `style.css`, `script.js`

## Requirements

1. **Accessible form.** Five fields (name, email, phone, study day, goal). Each has a `<label for>` linked to its input `id`. Input types match the data: `text`, `email`, `tel`, `select`, `textarea`.
2. **Empty field validation.** The submit event uses `event.preventDefault()`. Empty fields show an error message under the field in the page (no `alert()`). The errors are in `aria-live` regions and the fields use `aria-invalid`.
3. **Format validation.** Email must look like `name@example.com`. Phone must have exactly 10 digits. Each error clears as soon as the user starts typing in that field.
4. **Bonus fetch.** The button calls the free Open-Meteo API, shows the New York temperature and wind in the page, and handles errors with `response.ok` and `.catch()`.
