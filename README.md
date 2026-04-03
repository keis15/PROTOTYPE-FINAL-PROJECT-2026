# RapidAid – Community Emergency Response Prototype

A **frontend-only** React prototype for a community emergency reporting and incident management system. Built with React (JSX), Vite, Tailwind CSS, and React Router. Uses dummy data and simulated actions to demonstrate the full system flow.

## Features

- **User Registration & Authentication**: Login, Register, Forgot Password, role-based dashboards (Citizen, Community Member, Responder, Coordinator, Administrator)
- **Landing**: Hero, Capabilities, How it Works, CTA, Footer, Impact stats
- **Community Portal**: Quick actions (Report Emergency, Notifications, My Reports), My Reports list, Recent Alerts
- **Report Emergency**: Incident type, severity, location, description, photos/evidence, contact (optional), anonymous option, confirmation
- **Incident Management**: Incident list with search/filters, severity and status tags, responders count
- **Dashboard (Command Center)**: KPI cards, Weekly Overview bar chart, By Type donut chart, Recent Incidents
- **Responders**: Stats (Total, On Duty, Available, On Incidents), search, filter tabs, responder cards with status
- **Incident Map**: Map placeholder, legend, right panel (Selected Incident, Nearby Resources, Active Incidents list), tabs (Incidents / Heatmap / Resources)
- **Analytics**: KPI cards, period selector (Weekly/Monthly/Yearly), Export, Incident Volume, By Category, Response Time Trend, Incidents by District, Hourly Pattern, Performance Metrics
- **Notifications**: Filter tabs (All, Unread, Critical, Warning, Info, Success), Mark all read, notification cards with icons and actions
- **Settings**: Profile (name, email, role), Notification preferences (toggles), Security (Change Password, 2FA, Login History), Data & Privacy (Export, Privacy, Delete Account)

## Tech Stack

- **React 18** (functional components)
- **Vite**
- **React Router v6**
- **Tailwind CSS**
- **Recharts** (charts)
- **Lucide React** (icons)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run development server**
   ```bash
   npm run dev
   ```
   Open the URL shown (e.g. `http://localhost:5173`).

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Preview production build**
   ```bash
   npm preview
   ```

## Project Structure

```
src/
  components/
    layout/     # Sidebar, Header, DashboardLayout
    ui/         # Logo
  context/      # AuthContext
  data/         # constants, incidents, responders, notifications, analytics (dummy data)
  pages/
    auth/       # Login, Register, ForgotPassword
    landing/     # Landing
    dashboard/  # Dashboard, Incidents, Responders, Map, Analytics
    portal/     # Portal
    report/     # ReportEmergency
    notifications/ # Notifications
    settings/   # Settings
  App.jsx
  main.jsx
  index.css
```

## Demo Flow

1. **Landing** (`/`) – Features, How it Works, CTA.
2. **Sign In** (`/login`) – Use any email/password; you’re signed in as Coordinator and redirected to Dashboard.
3. **Register** (`/register`) – Create account and choose role; redirects to Portal for Community Member.
4. **Report** (`/report`) – Submit emergency report (no auth required); see confirmation and reference number.
5. **Dashboard** (`/dashboard`) – Command Center with KPIs, charts, recent incidents.
6. **Incidents, Responders, Map, Analytics** – Use sidebar; all use dummy data.
7. **Portal** (`/portal`) – Citizen view: Report, Notifications, My Reports, Recent Alerts.
8. **Notifications** (`/notifications`) – Filter and “Mark all read”.
9. **Settings** (`/settings`) – Profile, notification toggles, security and privacy links.

## Requirements Coverage

- React functional components
- Clean folder structure
- Responsive layout (Tailwind breakpoints)
- Tailwind CSS
- Smooth transitions and hover states
- Reusable components (Logo, Sidebar, Header, DashboardLayout, cards, buttons)
- Cross-browser friendly (standard React + Tailwind)
- Frontend-only prototype with dummy data and simulated actions

## License

For academic purposes; data is simulated.
