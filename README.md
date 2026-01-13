# appFact - Billing Management Web App

> A student project to learn full-stack web development with React and Node.js

## About This Project

This is a billing management application I built as a learning project to practice modern web development. It allows users to create quotes, manage clients, generate PDF invoices, and send them via email. 

The app is **mostly frontend-focused** - all the business logic, PDF generation, and data management happens in the browser using React. I only added a simple Express backend to handle email sending (since browsers can't send emails directly for security reasons).

While it's a simple implementation, it helped me understand how real-world business applications work and gave me hands-on experience with React's ecosystem.

**Note:** This project is not fully finished and may have some visual bugs or incomplete features. As I progressed, I started learning more optimal approaches and better patterns, which made me realize I would do many things differently now. I decided to move forward with new projects applying those learnings rather than refactoring this one completely. It remains valuable as a snapshot of my learning journey.

## What It Does

- Create and manage client information
- Build quotes with automatic price calculations
- Generate PDF documents (invoices and quotes)
- Send documents via email
- Basic authentication system
- Multi-language support (Spanish, English, Catalan)

## Technologies & Tools

**Frontend:**
- React 19 (my first time working with the latest version)
- Vite (for faster development)
- TailwindCSS (learned utility-first CSS)
- jsPDF (PDF generation in the browser)
- React Router (client-side routing)
- LocalStorage (for data persistence)

**Backend (minimal):**
- Node.js with Express (only for email sending)
- Nodemailer (to handle SMTP, since browsers can't send emails directly)

## What I Learned

### 1. **React & Modern JavaScript**
- **Hooks**: Worked extensively with `useState`, `useEffect`, and `useContext` to manage component state and side effects
- **Custom Hooks**: Created reusable hooks (`useClientes`, `useEmail`, `usePDF`) to separate business logic from UI
- **Context API**: Implemented global state management for user authentication and company configuration without external libraries
- **Component composition**: Learned to break down complex UIs into smaller, reusable components
- **Props management**: Understanding when to use props vs. context for data flow

### 2. **Full-Stack Architecture (Lightweight)**
- **Frontend-heavy design**: Most of the app logic runs in the browser
- **Minimal backend**: Built a simple Express server solely for email functionality (learned why browsers can't send emails)
- **API endpoint design**: Created a single `/api/send-budget` endpoint
- **CORS handling**: Configured cross-origin requests between frontend and backend
- **Environment variables**: Used `.env` files to keep sensitive data (email credentials) secure

### 3. **Asynchronous Programming**
- **Promises & async/await**: Managed asynchronous operations for API calls
- **Loading states**: Handled pending, success, and error states in the UI
- **Race conditions**: Learned to prevent issues with multiple simultaneous requests

### 4. **State Management**
- **Local vs global state**: Decided when to lift state up or keep it local
- **Data persistence**: Used LocalStorage to save clients and configuration (no database needed for this learning project)
- **State synchronization**: Kept UI in sync with data changes
- **Browser storage**: Learned the limitations and use cases of LocalStorage

### 5. **Working with External Libraries**
- **jsPDF**: Learned to generate PDF documents programmatically in the browser - this was challenging but rewarding
- **Nodemailer**: Configured email sending with SMTP on the backend
- **TailwindCSS**: Adopted utility-first CSS methodology
- **Client-side PDF generation**: Discovered how to create complex documents without server-side processing

### 6. **Development Practices**
- **Project structure**: Organized code by feature and responsibility
- **Environment configuration**: Worked with dev and production builds
- **Debugging**: Used browser DevTools and console logging effectively
- **Version control**: Managed the project with Git (though I'm still learning best practices)

### 7. **Internationalization (i18n)**
- Built a simple translation system from scratch
- Learned about context switching and dynamic content rendering
- Managed language state across the application

### 8. **Authentication Basics**
- Implemented a basic JWT authentication flow
- Learned about protected routes and authorization
- Understanding security considerations (though this is just a learning project)

## Running the Project

```bash
# Install dependencies
npm install

# Run frontend (dev mode)
npm run dev

# Run backend server
npm run server:dev

# Build for production
npm run build
```

## Project Structure
```
app-factures/
├── src/
│   ├── components/     # Reusable UI components
│   ├── views/         # Main page views
│   ├── context/       # React Context providers
│   ├── hooks/         # Custom React hooks
│   ├── i18n/          # Translation files
│   └── auth/          # Authentication logic
├── server.js          # Express backend
└── public/            # Static assets
```

## Challenges I Faced

- **PDF Generation**: Getting jsPDF to format documents correctly took a lot of trial and error - especially handling tables and making everything look professional
- **State Management**: Deciding between local state, context, and LocalStorage for different types of data
- **Asynchronous Flow**: Understanding when components re-render and how to handle loading states properly
- **Email Configuration**: Setting up Nodemailer with Gmail required learning about app passwords and SMTP
- **Styling Consistency**: Learning TailwindCSS patterns while keeping the UI coherent
- **Browser Limitations**: Understanding what can and can't be done in the browser (like sending emails directly)

## What I'd Improve

If I were to revisit this project or start it from scratch with what I know now:

- Fix remaining visual bugs and polish the UI
- Add a proper database (PostgreSQL or MongoDB) instead of LocalStorage
- Implement better error handling and validation
- Add unit and integration tests
- Improve the authentication system with refresh tokens and proper session management
- Refactor some components that got too large - better component separation
- Use a state management library like Redux or Zustand for more complex state
- Implement proper logging on the backend
- Add more detailed documentation in the code
- Use TypeScript for better type safety

## Reflection

This project taught me a lot about building real-world applications, especially how much you can accomplish with just frontend technologies. I learned that not every app needs a complex backend - sometimes a simple, targeted solution is better. 

As I progressed through this project, I kept learning new concepts and better patterns, which made me realize there are more optimal ways to structure the code and handle certain functionalities. Rather than constantly refactoring, I decided to apply these new learnings to future projects. This project remains a valuable learning experience and shows my growth as a developer.

I made plenty of mistakes along the way (like initially trying to send emails directly from the browser!), but each one helped me understand web development better. Looking back at this code now, I can see how much I've learned - which is exactly the point of a learning project.

---

*This is a learning project - feedback and suggestions are always welcome!*