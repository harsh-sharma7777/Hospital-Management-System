
Hospital Management System - local demo
Run with: python -m http.server 8000
Open: http://localhost:8000/

Seeded credentials:
- Admin: admin@hms.test / admin123
- Receptionist: reception@hms.test / recept123

Features:
- Signup for Doctor & Patient
- Role-based dashboards
- Receptionist: book appointments, billing, view patients
- Doctor: view patients, appointments, create/edit reports
- Patient: view appointments, bills, reports
- Admin: full access (including delete patient/doctor/appointment)
- Persistent theme toggle, profile page, centered responsive login
Data stored in localStorage keys: hms_users, hms_doctors, hms_patients, hms_appointments, hms_bills, hms_reports, hms_notifications
