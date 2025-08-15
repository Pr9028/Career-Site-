const Service = require('../models/Service');
const User = require('../models/User');
const connectDB = require('../config/database');

const seedServices = [
  {
    title: "Web Development",
    description: "Custom web applications built with modern technologies like React, Node.js, and more.",
    icon: "bi-code-slash",
    color: "primary",
    category: "web-development",
    order: 1,
    features: [
      "Responsive Design",
      "Modern UI/UX",
      "Performance Optimization",
      "SEO Friendly"
    ]
  },
  {
    title: "Mobile Development",
    description: "Cross-platform mobile applications for iOS and Android using React Native.",
    icon: "bi-phone",
    color: "success",
    category: "mobile-development",
    order: 2,
    features: [
      "Cross-platform Development",
      "Native Performance",
      "App Store Optimization",
      "Push Notifications"
    ]
  },
  {
    title: "UI/UX Design",
    description: "Beautiful and intuitive user interfaces designed with user experience in mind.",
    icon: "bi-palette",
    color: "info",
    category: "design",
    order: 3,
    features: [
      "User Research",
      "Wireframing & Prototyping",
      "Visual Design",
      "Usability Testing"
    ]
  },
  {
    title: "Cloud Solutions",
    description: "Scalable cloud infrastructure and deployment solutions for your applications.",
    icon: "bi-cloud",
    color: "warning",
    category: "cloud",
    order: 4,
    features: [
      "AWS/Azure/GCP Setup",
      "CI/CD Pipelines",
      "Monitoring & Logging",
      "Auto-scaling"
    ]
  },
  {
    title: "Database Design",
    description: "Efficient database architecture and optimization for better performance.",
    icon: "bi-database",
    color: "danger",
    category: "database",
    order: 5,
    features: [
      "Database Architecture",
      "Performance Optimization",
      "Data Migration",
      "Backup & Recovery"
    ]
  },
  {
    title: "API Development",
    description: "RESTful APIs and microservices to power your applications and integrations.",
    icon: "bi-gear",
    color: "secondary",
    category: "api",
    order: 6,
    features: [
      "RESTful APIs",
      "GraphQL",
      "Authentication",
      "Rate Limiting"
    ]
  }
];

const seedAdminUser = {
  name: "Admin User",
  email: "admin@example.com",
  password: "admin123",
  role: "admin"
};

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    await Service.deleteMany({});
    await User.deleteMany({ email: seedAdminUser.email });

    // Seed services
    const services = await Service.insertMany(seedServices);
    console.log(`✅ ${services.length} services seeded`);

    // Seed admin user
    const adminUser = await User.create(seedAdminUser);
    console.log(`✅ Admin user created: ${adminUser.email}`);

    console.log('🎉 Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

// Run seeding if this file is executed directly
if (require.main === module) {
  seedDatabase();
}

module.exports = seedDatabase; 