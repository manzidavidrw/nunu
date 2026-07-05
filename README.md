# Nusaiba, a question for you 💌

A tiny Vue 3 + Tailwind CSS app: ask, dodge, pick a date, celebrate.

## Run it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Structure

```
src/
  App.vue                     # switches between the three stages
  components/
    AskStage.vue              # Yes / dodging No buttons
    CalendarStage.vue         # July + August calendar and time picker
    ConfirmedStage.vue        # celebration screen with floating hearts
  style.css                   # Tailwind directives + small custom CSS
tailwind.config.js
postcss.config.js
vite.config.js
```

The calendar always shows the current month and the following month
(so right now that's July and August), and disables any day before today.
