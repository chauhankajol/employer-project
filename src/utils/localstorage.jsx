

export const employees = [
  {
    "id": 101,
    "name": "Rahul Sharma",
    "email": "rahul.sharma@company.com",
    "password": "emp@123",
     
        "title": "Create Login UI",
        "description": "Design login page using React and Tailwind",
        "date": "2026-02-05",
        "category": "Frontend",
        "active": 3,
        "newtask": 1,
        "completed": 2,
        "failed": 0,
      
    "tasks": [
     
      {
        "title": "Fix Navbar Bug",
        "description": "Resolve responsive navbar issue",
        "date": "2026-02-03",
        "category": "Bug Fix",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "API Integration",
        "description": "Integrate login API with frontend",
        "date": "2026-02-01",
        "category": "Backend",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 102,
    "name": "Priya Verma",
    "email": "e@e.com",
    "password": "123",
    "title": "Design Dashboard",
        "description": "Create dashboard UI wireframe",
        "date": "2026-02-06",
        "category": "UI/UX",
        "active": 1,
        "newtask": 3,
        "completed": 2,
        "failed": 0,
    "tasks": [ 
    
      {
        "title": "Update Color Theme",
        "description": "Apply new brand colors",
        "date": "2026-02-04",
        "category": "UI",
        "active": true,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Accessibility Audit",
        "description": "Check WCAG accessibility issues",
        "date": "2026-02-02",
        "category": "Testing",
        "active": true,
        "newtask": false,
        "completed": false,
        "failed": false
      }]
    
  },
  {
    "id": 103,
    "name": "Amit Singh",
    "email": "amit.singh@company.com",
    "password": "emp@789",
    "title": "Create REST API",
        "description": "Build CRUD APIs for tasks",
        "date": "2026-02-05",
        "category": "Backend",
        "active": 2,
        "newtask": 1,
        "completed": 2,
        "failed": 1,
    "tasks": [
      
      {
        "title": "Database Schema",
        "description": "Design MongoDB schema",
        "date": "2026-02-03",
        "category": "Database",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "JWT Auth",
        "description": "Implement JWT authentication",
        "date": "2026-02-01",
        "category": "Security",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": true
      }
    ]
  },
  {
    "id": 104,
    "name": "Neha Gupta",
    "email": "neha.gupta@company.com",
    "password": "emp@321",
    "title": "Write Test Cases",
        "description": "Unit testing for task module",
        "date": "2026-02-06",
        "category": "Testing",
        "active": 2,
        "newtask": 3,
        "completed": 1,
        "failed": 0,
    "tasks": [
    
      {
        "title": "Bug Reporting",
        "description": "Report UI and API bugs",
        "date": "2026-02-04",
        "category": "QA",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "Regression Testing",
        "description": "Re-test fixed issues",
        "date": "2026-02-02",
        "category": "QA",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ]
  },
  {
    "id": 105,
    "name": "Karan Mehta",
    "email": "karan.mehta@company.com",
    "password": "emp@654",
    "title": "Deploy App",
        "description": "Deploy app on Vercel",
        "date": "2026-02-06",
        "category": "DevOps",
        "active": 1,
        "newtask": 2,
        "completed": 1,
        "failed": 0,
    "tasks": [
    
      {
        "title": "Environment Setup",
        "description": "Setup production environment variables",
        "date": "2026-02-04",
        "category": "DevOps",
        "active": false,
        "newtask": false,
        "completed": true,
        "failed": false
      },
      {
        "title": "CI/CD Pipeline",
        "description": "Configure GitHub Actions",
        "date": "2026-02-02",
        "category": "Automation",
        "active": false,
        "newtask": false,
        "completed": false,
        "failed": false
      }
    ]
  }
];


  const admin= [{
      "id": 1,
      "email": "admin1@company.com",
      "password": "admin@123"
    }]

export const setLocalStorage = () => {
    localStorage.setItem("employees", JSON.stringify(employees))
    localStorage.setItem("admin",JSON.stringify(admin))
}

export const getLocalStorage=()=>{
  const data= localStorage.getItem("employees")
  console.log(JSON.parse(data))
  return{employees,admin}
}