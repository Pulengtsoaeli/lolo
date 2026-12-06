# LJ Catering demo

A responsive, browser-only catering website sample featuring English and Sesotho, booking requests, a customer view, a manager workspace, and an admin overview.

## Run it

Open `index.html` in a browser, or publish the repository with GitHub Pages. No build step, framework, account, or password is required. The role switcher is a demonstration only, not a security boundary.

## Demo flow

1. In Customer view, submit a booking with a valid email address. New requests are saved locally with **Pending** status.
2. Switch to Manager view in the same browser. The new booking appears in the manager list. The manager can accept or decline it, record food/decor/planning details and an optional estimate, and mark an accepted event complete.
3. The customer's booking status is shown in Customer view. After an event is completed, the customer can rate the service; Admin view includes booking totals, ratings, CSV export, and a sample-data reset.
4. Manager status actions open a pre-filled `mailto:` message addressed to the customer's submitted email. The manager must press Send in their configured email application.

## Email and data limitations

This static sample does not have a server, shared database, or email-sending service. Browser JavaScript cannot reliably send email in the background. `mailto:` opens the visitor's email application with the recipient, subject, and friendly update filled in; it does not send automatically. Bookings are stored in that browser's local storage and do not sync between different devices or browsers. A production deployment needs a backend/database and an email provider (with credentials kept server-side) for real shared bookings and automatic delivery. Do not put email-service secrets in this public repository.
