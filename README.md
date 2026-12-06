# LJ Catering demo

Responsive English/Sesotho catering website demo with Home, About, Services, Booking, Contact, and customer feedback pages/sections. No build step or login is required.

## Roles and flow

- Use the visible role selector in the header to switch between Customer, Manager, and Admin. The manager and admin both see each application, customer contact email, requested service, date, guests, location, and notes.
- A submitted booking appears with **Pending** status. Manager can accept/decline it, edit food/decor/planning notes and an estimate, or mark accepted work complete. Customer status changes are visible in Customer view.
- After completion, customers can rate food quality, decoration, and employee service separately, and leave suggestions. Admin sees these ratings and can download a bookings CSV.
- Choose English or Sesotho in the header. Page copy, forms, navigation, status workspaces, and feedback labels switch language.

## Email and demo limits

Manager actions prepare a friendly `mailto:` message to the supplied customer email; the email application still requires the sender to press Send. This static front-end uses browser local storage, so bookings are only shared between roles in the same browser and device. For real shared data and automatic emails, connect a secure backend/database and email provider. The email link shown in Contact is a demo placeholder and must be replaced with a real business address before launch.
