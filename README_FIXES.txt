RESTAURANT MENU MANAGEMENT SYSTEM - FIXED PROJECT

What was fixed:
- React import path casing and missing component references.
- AuthProvider now renders children correctly.
- React root is created only once.
- Menu page variable and component name errors.
- Login redirects to /menu.
- API paths and Spring Security permissions now use /api/managers.
- Customer registration creates CUSTOMER users.
- Menu price is stored as BigDecimal in MySQL.
- Database credentials are read from environment variables instead of a hard-coded password.

LOCAL RUN
1. Install Java 17+ and MySQL.
2. Create/start your MySQL service. The application creates the Menudb database if the MySQL user has permission.
3. Backend:
   cd Backend
   Windows: .\mvnw.cmd spring-boot:run
   macOS/Linux: ./mvnw spring-boot:run
   Default local database settings: username root, blank password.
   If your MySQL password is not blank, set DB_PASSWORD before starting the backend.
4. Frontend:
   Open another terminal:
   cd Frontend
   npm install
   npm run dev
   Open http://localhost:5173

DEFAULT ADMIN LOGIN
Username: admin
Password: admin123

Change this password and set a strong JWT_SECRET before deployment.
For deployment, set DB_URL, DB_USERNAME, DB_PASSWORD, JWT_SECRET and (optionally) PORT in the backend host.
Set VITE_API_URL in the frontend deployment to the backend base API URL, ending in /api.

NOTE
The project uses the existing Manager Java class and /api/managers route names internally for compatibility, but the UI labels these records as restaurant menu items.
