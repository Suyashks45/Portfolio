# Suyash Kumar - Personal Developer Portfolio

A modern, full-stack personal portfolio website showcasing projects, skills, and experience.

## 🚀 Tech Stack

**Backend:**
- Java 17
- Spring Boot 3.x
- REST APIs
- Maven
- H2 In-Memory Database

**Frontend:**
- React.js
- Vite
- Tailwind CSS
- Axios

## 📁 Project Structure

```
portfolio/
├── backend/                          # Spring Boot Backend
│   ├── src/main/java/com/suyash/portfolio/
│   │   ├── PortfolioApplication.java
│   │   ├── controller/
│   │   │   ├── ContactController.java       (POST /api/contact)
│   │   │   ├── ProjectController.java       (GET /api/projects)
│   │   │   └── SkillController.java         (GET /api/skills)
│   │   ├── model/
│   │   │   ├── ContactMessage.java
│   │   │   ├── Project.java
│   │   │   └── Skill.java
│   │   ├── service/
│   │   │   └── ContactService.java
│   │   └── repository/
│   │       └── ContactRepository.java
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── frontend/                         # React Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Footer.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── README.md
```

## 🎨 Design Aesthetic

- **Dark Theme:** Deep navy/slate background (#0a0f1e)
- **Accent Color:** Electric cyan (#00f5d4)
- **Typography:** 'Syne' for headings, 'DM Sans' for body
- **Features:**
  - Subtle grid/dot pattern background overlay
  - Smooth scroll behavior throughout
  - Page-load fade-in animations with Intersection Observer
  - Responsive mobile-first design

## 🔧 Setup & Installation

### Prerequisites
- Java 17 or higher
- Maven 3.6+
- Node.js 16+ and npm

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Build the project:
```bash
mvn clean install
```

3. Run the Spring Boot application:
```bash
mvn spring-boot:run
```

The backend will start on **http://localhost:8080**

**Available Endpoints:**
- `GET /api/projects` - Fetch all projects
- `GET /api/skills` - Fetch all skills
- `POST /api/contact` - Submit contact form
- `http://localhost:8080/h2-console` - H2 Database Console (optional)

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will start on **http://localhost:5173**

4. Build for production:
```bash
npm run build
```

## 🌐 API Integration

The frontend communicates with the backend via REST APIs:

- **Projects API**: Fetches dynamic project data
- **Skills API**: Fetches categorized skills
- **Contact API**: Submits contact form messages to H2 database

All API calls use the Vite proxy configuration that routes `/api` requests to `http://localhost:8080`.

## 📝 Features

### Backend
- ✅ Spring Boot REST API with CORS support
- ✅ H2 in-memory database for contact form submissions
- ✅ Dynamic project and skills data endpoints
- ✅ Request validation and error handling

### Frontend
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Smooth scroll navigation with active section highlighting
- ✅ Typewriter animation in hero section
- ✅ Intersection Observer for fade-in animations
- ✅ Dynamic data fetching from backend APIs
- ✅ Contact form with validation and feedback
- ✅ Dark theme with cyan accent colors

## 📄 Components Overview

### Navbar
- Fixed top navigation with logo
- Smooth scroll to sections
- Active section highlighting
- Mobile-responsive hamburger menu

### Hero
- Full-screen landing section
- Typewriter animation cycling through roles
- CTA buttons and social links
- Scroll indicator

### About
- Bio paragraph
- Education timeline
- DSA stats callout

### Experience
- Vertical timeline layout
- Experience cards with details
- Bullet points for achievements

### Projects
- Grid layout (3 columns on desktop)
- Dynamic data from backend
- Tech stack badges
- GitHub links

### Skills
- Grouped by category
- Icon indicators for each category
- Pill/badge style tags

### Certifications
- Certification cards
- CSI membership display

### Contact
- Contact form with validation
- Direct contact information
- Social links

### Footer
- Copyright information
- Social media links

## 🚀 Running Locally

### Terminal 1 - Backend
```bash
cd backend
mvn spring-boot:run
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Then open **http://localhost:5173** in your browser.

## 📱 Responsive Design

The portfolio is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop (1024px and up)

## 🔐 Features & Best Practices

- ✅ CORS enabled for development
- ✅ Environment-based configuration
- ✅ Error handling on both frontend and backend
- ✅ Modern CSS practices with Tailwind
- ✅ RESTful API design
- ✅ Component-based architecture
- ✅ Smooth animations and transitions

## 📧 Contact Information

- **Email:** suyashkumar.273311@gmail.com
- **Phone:** +91-8756654223
- **Location:** Maharajganj, Uttar Pradesh, India
- **LinkedIn:** [suyash-kumar-781114263](https://www.linkedin.com/in/suyash-kumar-781114263/)
- **GitHub:** [Suyashks45](https://github.com/Suyashks45)
- **LeetCode:** [SuyashKumar45](https://leetcode.com/u/SuyashKumar45/)

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Credits

Built with ❤️ by Suyash Kumar using Spring Boot and React.js

---

**Note:** For the resume PDF feature, add your resume file to the `frontend/public/` directory and update the download link in the Hero component.
