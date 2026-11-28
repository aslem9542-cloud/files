---
name: project-conventions
description: Conventions for the Security Movement Log app (Arabic RTL, data model D, site scoping, esc() for XSS, exit completes entry, generated files). Use whenever editing src/, tests/ or tools/.
user-invocable: false
---

# Project conventions

- Source of truth is `src/` (modules in `src/js/NN-name.js`, concatenated in numeric order). Never edit generated files (`www/index.html`, `dist/`, `desktop/www`, `android/www`); run `npm run build` after changes.
- All UI text is Arabic, RTL. Format numbers with `N()`, dates with `dt()`/`dl()`.
- Every interpolation of user-controlled data into an HTML template string must go through `esc()`.
- Reads and writes of site-bound data must respect `SC()`, `evS`, `psS`, `scN`, `visForms()`. Non-admin accounts with no site have `SC() == -1` (empty scope).
- A traffic exit completes the entry record (`pass[].out`); never create a second record for an exit.
- Sensitive actions call `aud('...')` and then `save()`.
- Passwords: use `mkPw()` / `auth()` (PBKDF2 + salt). Never store plain or unsalted hashes.
- Add or update a test in `tests/*.test.js` for each behaviour change and run `npm test`.
