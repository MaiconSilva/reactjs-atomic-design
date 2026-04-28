# ReactJS Atomic Design

**Customer Management System with React + Atomic Design**

A portfolio project demonstrating frontend development best practices with focus on scalable architecture, security, and performance.

---

## Technologies

### Core
- **React 18** - UI library with Concurrent Features
- **TypeScript** - Static typing for safer code
- **Vite** - Ultra-fast build tool with HMR

### Styling
- **Tailwind CSS** - Utility-first CSS framework
- **CSS Custom Properties** - Design system tokens
- **PostCSS** - Advanced CSS processing

### Forms & Validation
- **React Hook Form** - Performant form management
- **Zod** - Type-safe schema validation

### UX/UI
- **Lucide React** - Modern and consistent icons
- **Atomic Design** - Component organization methodology

### Security
- **Input Sanitization** - XSS protection
- **Rate Limiting** - Brute force prevention
- **CSP Headers** - Content Security Policy
- **Secure localStorage** - Encoded data

### Performance
- **Code Splitting** - Route lazy loading
- **React.memo** - Strategic memoization
- **useMemo/useCallback** - Re-render optimization
- **Debounce** - Optimized search

---

## Project Structure

```
src/
├── components/
│   ├── atoms/           # Atomic components (Button, Input, Icon)
│   ├── molecules/       # Simple compositions (FormField, SearchBar)
│   ├── organisms/       # Complex components (CustomerTable, Sidebar)
│   └── templates/       # Page layouts (MainLayout, AuthLayout)
├── pages/
│   ├── Dashboard.tsx    # Dashboard with metrics
│   ├── CustomerList/    # Customer listing
│   ├── CustomerForm/    # Customer registration form
│   ├── Login.tsx        # Authentication
│   └── ForgotPassword.tsx
├── hooks/               # Custom hooks (useDebounce, useAuth)
├── services/            # Integrations and APIs
├── utils/               # Helpers and security
├── types/               # TypeScript interfaces
├── schemas/             # Zod validations
├── context/             # React contexts (Auth)
└── data/                # Mock data
```

### Atomic Design

The project strictly follows the **Atomic Design** methodology:

| Level | Description | Examples |
|-------|-----------|----------|
| **Atoms** | Basic indivisible elements | Button, Input, Label, Icon |
| **Molecules** | Simple groups of atoms | FormField, SearchBar, CardHeader |
| **Organisms** | Complex components | CustomerTable, CustomerForm, Sidebar |
| **Templates** | Page layouts | MainLayout, AuthLayout |
| **Pages** | Concrete instances | Dashboard, CustomerList |

---

## Installation

### Prerequisites
- Node.js 18+
- npm or yarn

### Steps

```bash
# Clone the repository
git clone https://github.com/MaiconSilva/reactjs-atomic-design.git
cd reactjs-atomic-design

# Install dependencies
npm install

# Start development server
npm run dev

# Access http://localhost:5173
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Features

### Dashboard
- Real-time metrics cards
- Distribution charts
- Top customers by value
- Recent registrations

### Customer CRUD
- Listing with pagination
- Debounced search (300ms)
- Advanced filters
- Registration with validation
- Inline editing

### Forms
- Real-time validation with Zod
- Masks for SSN/TaxID, phone
- Automatic ZIP code lookup (ViaCEP)
- Loading states
- Visual error feedback

### Authentication
- Login with rate limiting (5 attempts/15min)
- Protected routes
- Encrypted data in localStorage
- Secure logout

---

## Security

The project implements multiple security layers:

### Sanitization
```typescript
// utils/security.ts
sanitizeInput(text)      // Remove HTML tags and scripts
sanitizeHTML(html)       // Allow only safe tags
escapeHTML(text)         // Escape special characters
deepSanitize(obj)        // Recursively sanitize objects
```

### Rate Limiting
```typescript
// Prevents brute force on authentication
authRateLimiter.check(email)   // Check limits
authRateLimiter.record(email)  // Record attempt
```

### Security Headers
- Content-Security-Policy
- X-Content-Type-Options
- X-Frame-Options
- X-XSS-Protection
- Referrer-Policy

---

## Performance

### Implemented Optimizations:

1. **Code Splitting**
   - Lazy loading of all pages
   - Separate vendor chunks

2. **Memoization**
   - `React.memo` on heavy components
   - `useMemo` for complex calculations
   - `useCallback` for stable handlers

3. **Debounce**
   - Customer search: 300ms
   - ZIP code search: waits for complete typing

4. **Vite Optimizations**
   - Tree shaking
   - Esbuild minification
   - Inline assets for files <4KB
   - ES2020 target

---

## Testing

### Demo
Access `http://localhost:5173` and log in with any email/password (demo mode).

### Mock Users
The system includes 12 mock customers for testing.

---

## Technical Decisions

### Why Atomic Design?
- **Scalability**: Reusable and predictable components
- **Maintainability**: Clear separation of concerns
- **Testability**: Small and decoupled components
- **Documentation**: Self-documented structure

### Why Zod + React Hook Form?
- **Type Safety**: Validations with type inference
- **Performance**: Controlled and optimized re-renders
- **DX**: Easy custom error messages
- **Validation**: Declarative and reusable schemas

### Why Vite?
- **Instant HMR**: Immediate feedback during development
- **Fast Build**: Esbuild for optimized production
- **Modern**: Native ESM, no unnecessary bundling
- **Tree Shaking**: Eliminates unused code

---

## Documentation

- [Atomic Design](https://bradfrost.com/blog/post/atomic-web-design/) - Methodology
- [React Best Practices](https://react.dev/learn) - Official documentation
- [Tailwind CSS](https://tailwindcss.com/docs) - Utilities guide
- [Zod](https://zod.dev/) - Schema validation

---

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the project
2. Create your branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## License

This project is under the MIT license. See the [LICENSE](./LICENSE) file for details.

---

## Author

**Maicon Silva**

- GitHub: [@MaiconSilva](https://github.com/MaiconSilva)
- LinkedIn: [Your LinkedIn](https://www.linkedin.com/in/maiconpsilva/)

---

Developed to demonstrate React best practices
