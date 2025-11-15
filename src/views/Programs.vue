<template>
  <div class="programs">
    <section class="page-hero">
      <div class="container">
        <h1>Our Programs</h1>
        <p>Discover Your Path to Success in Technology</p>
      </div>
    </section>

    <section class="programs-section">
      <div class="container">
        <div class="programs-grid">
          <div v-for="(program, index) in programs" :key="index" class="program-card">
            <div class="program-icon">{{ program.icon }}</div>
            <h3>{{ program.title }}</h3>
            <p class="program-duration">{{ program.duration }}</p>
            <p class="program-description">{{ program.description }}</p>
            <ul class="program-highlights">
              <li v-for="(highlight, idx) in program.highlights" :key="idx">{{ highlight }}</li>
            </ul>
            <button class="program-button" @click="openModal(program)">Learn More</button>
          </div>
        </div>
      </div>
    </section>

    <section class="certification-section">
      <div class="container">
        <h2>Industry Certifications</h2>
        <p class="certification-text">
          Our programs prepare you for leading industry certifications including AWS, Microsoft,
          CompTIA, and more. Graduate with both a diploma and professional certifications.
        </p>
      </div>
    </section>

    <CourseModal
      :show="showModal"
      :course="selectedCourse"
      @close="closeModal"
      @apply="openApplicationForm"
    />
    <ApplicationForm
      :show="showApplicationForm"
      :program-id="selectedProgramId"
      :program-title="selectedProgramTitle"
      @close="closeApplicationForm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import CourseModal from '../components/CourseModal.vue';
import ApplicationForm from '../components/ApplicationForm.vue';
import { api } from '../services/api';

interface Course {
  icon: string;
  title: string;
  duration: string;
  description: string;
  fullDescription: string;
  highlights: string[];
  learningOutcomes: string[];
  careers: string[];
  prerequisites: string;
  tuition: string;
}

const showModal = ref(false);
const selectedCourse = ref<Course | null>(null);
const showApplicationForm = ref(false);
const selectedProgramId = ref('');
const selectedProgramTitle = ref('');

const programs = ref<Course[]>([
  {
    icon: '💻',
    title: 'Software Development',
    duration: '2 Years | Full-Time',
    description: 'Master modern programming languages, software architecture, and development methodologies. Learn to build scalable applications from concept to deployment.',
    fullDescription: 'Our comprehensive Software Development program equips students with the skills needed to excel in the modern tech industry. Through hands-on projects and real-world scenarios, you will master multiple programming languages, understand software architecture principles, and learn industry-standard development practices. The curriculum covers everything from fundamental programming concepts to advanced topics like microservices, cloud deployment, and continuous integration.',
    highlights: [
      'Full-stack development',
      'Database design and management',
      'Version control and DevOps',
      'Agile methodologies'
    ],
    learningOutcomes: [
      'Design and implement scalable software applications',
      'Work proficiently with modern programming languages including Java, Python, and JavaScript',
      'Develop both frontend and backend components of web applications',
      'Apply software design patterns and best practices',
      'Implement CI/CD pipelines and DevOps practices',
      'Collaborate effectively in agile development teams'
    ],
    careers: [
      'Software Engineer',
      'Full-Stack Developer',
      'Backend Developer',
      'DevOps Engineer',
      'Solutions Architect',
      'Technical Lead'
    ],
    prerequisites: 'High school diploma or equivalent. Basic computer skills required. No prior programming experience necessary.',
    tuition: '$15,000 per year'
  },
  {
    icon: '🌐',
    title: 'Web Development',
    duration: '18 Months | Full-Time',
    description: 'Create stunning, responsive websites and web applications using cutting-edge technologies and frameworks. Build your portfolio with real-world projects.',
    fullDescription: 'The Web Development program focuses on creating beautiful, functional, and responsive web applications. Students will learn the latest web technologies and frameworks, mastering both client-side and server-side development. Through project-based learning, you will build a professional portfolio demonstrating your ability to create modern web solutions.',
    highlights: [
      'HTML, CSS, JavaScript mastery',
      'Modern frameworks (React, Vue)',
      'Responsive design principles',
      'Performance optimization'
    ],
    learningOutcomes: [
      'Create responsive websites that work across all devices',
      'Develop interactive web applications using modern JavaScript frameworks',
      'Implement RESTful APIs and integrate with backend services',
      'Optimize website performance and loading times',
      'Apply web accessibility standards and best practices',
      'Deploy and maintain web applications in production environments'
    ],
    careers: [
      'Frontend Developer',
      'Web Developer',
      'UI Developer',
      'JavaScript Developer',
      'WordPress Developer',
      'Web Designer'
    ],
    prerequisites: 'High school diploma or equivalent. Interest in design and technology. No prior experience required.',
    tuition: '$12,500 per year'
  },
  {
    icon: '📊',
    title: 'Data Science & Analytics',
    duration: '2 Years | Full-Time',
    description: 'Transform data into actionable insights using statistical analysis, machine learning, and data visualization techniques. Work with big data technologies.',
    fullDescription: 'The Data Science & Analytics program prepares students to extract meaningful insights from complex datasets. Learn to apply statistical methods, machine learning algorithms, and data visualization techniques to solve real-world problems. The curriculum covers the entire data science pipeline from data collection and cleaning to model deployment and interpretation.',
    highlights: [
      'Python and R programming',
      'Machine learning algorithms',
      'Data visualization tools',
      'Statistical modeling'
    ],
    learningOutcomes: [
      'Analyze and interpret complex datasets using statistical methods',
      'Build predictive models using machine learning techniques',
      'Create compelling data visualizations and dashboards',
      'Work with big data tools and technologies',
      'Apply natural language processing and computer vision techniques',
      'Communicate insights effectively to technical and non-technical audiences'
    ],
    careers: [
      'Data Scientist',
      'Data Analyst',
      'Machine Learning Engineer',
      'Business Intelligence Analyst',
      'Quantitative Analyst',
      'AI Specialist'
    ],
    prerequisites: 'High school diploma with strong mathematics background. Basic programming knowledge helpful but not required.',
    tuition: '$16,000 per year'
  },
  {
    icon: '🔒',
    title: 'Cybersecurity',
    duration: '2 Years | Full-Time',
    description: 'Protect digital assets and infrastructure from cyber threats. Learn ethical hacking, network security, and security compliance frameworks.',
    fullDescription: 'The Cybersecurity program trains students to protect organizations from cyber threats and attacks. Through hands-on labs and simulations, you will learn to identify vulnerabilities, implement security measures, and respond to security incidents. The curriculum covers network security, ethical hacking, cryptography, and compliance frameworks.',
    highlights: [
      'Network security fundamentals',
      'Penetration testing',
      'Security compliance (ISO, NIST)',
      'Incident response'
    ],
    learningOutcomes: [
      'Identify and mitigate security vulnerabilities in systems and networks',
      'Conduct ethical hacking and penetration testing',
      'Implement security controls and best practices',
      'Respond to and investigate security incidents',
      'Understand compliance requirements and frameworks',
      'Secure cloud environments and applications'
    ],
    careers: [
      'Security Analyst',
      'Penetration Tester',
      'Security Engineer',
      'Incident Response Specialist',
      'Security Consultant',
      'Chief Information Security Officer'
    ],
    prerequisites: 'High school diploma or equivalent. Basic understanding of computer networks and systems recommended.',
    tuition: '$16,500 per year'
  },
  {
    icon: '📱',
    title: 'Mobile App Development',
    duration: '18 Months | Full-Time',
    description: 'Design and develop mobile applications for iOS and Android platforms. Learn cross-platform development and mobile UI/UX best practices.',
    fullDescription: 'The Mobile App Development program teaches students to create engaging mobile applications for iOS and Android platforms. Learn native development as well as cross-platform frameworks. The curriculum emphasizes user experience design, performance optimization, and app store deployment strategies.',
    highlights: [
      'iOS and Android development',
      'React Native & Flutter',
      'Mobile UI/UX design',
      'App store deployment'
    ],
    learningOutcomes: [
      'Develop native iOS applications using Swift',
      'Build Android apps using Kotlin',
      'Create cross-platform apps with React Native or Flutter',
      'Design intuitive mobile user interfaces',
      'Integrate mobile apps with backend services and APIs',
      'Publish apps to Apple App Store and Google Play Store'
    ],
    careers: [
      'Mobile App Developer',
      'iOS Developer',
      'Android Developer',
      'React Native Developer',
      'Mobile UI/UX Designer',
      'Mobile Solutions Architect'
    ],
    prerequisites: 'High school diploma or equivalent. Basic programming knowledge helpful. Familiarity with mobile devices required.',
    tuition: '$13,000 per year'
  },
  {
    icon: '☁️',
    title: 'Cloud Computing',
    duration: '2 Years | Full-Time',
    description: 'Master cloud platforms and services. Learn to design, deploy, and manage scalable cloud infrastructure and applications.',
    fullDescription: 'The Cloud Computing program prepares students for careers in cloud infrastructure and services. Master leading cloud platforms including AWS, Azure, and Google Cloud. Learn to design scalable, reliable, and secure cloud architectures. The curriculum covers infrastructure as code, containerization, serverless computing, and cloud security.',
    highlights: [
      'AWS, Azure, Google Cloud',
      'Cloud architecture design',
      'Containerization (Docker, Kubernetes)',
      'Cloud security'
    ],
    learningOutcomes: [
      'Design and implement scalable cloud architectures',
      'Deploy and manage applications on major cloud platforms',
      'Automate infrastructure using IaC tools like Terraform',
      'Implement containerized applications with Docker and Kubernetes',
      'Configure cloud security and implement best practices',
      'Optimize cloud costs and resource utilization'
    ],
    careers: [
      'Cloud Engineer',
      'Cloud Architect',
      'DevOps Engineer',
      'Site Reliability Engineer',
      'Cloud Security Engineer',
      'Cloud Consultant'
    ],
    prerequisites: 'High school diploma or equivalent. Basic understanding of networking and Linux systems recommended.',
    tuition: '$15,500 per year'
  }
]);

const openModal = (program: Course) => {
  selectedCourse.value = program;
  showModal.value = true;
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  showModal.value = false;
  selectedCourse.value = null;
  document.body.style.overflow = 'auto';
};

const openApplicationForm = (programId: string, programTitle: string) => {
  selectedProgramId.value = programId;
  selectedProgramTitle.value = programTitle;
  showApplicationForm.value = true;
  document.body.style.overflow = 'hidden';
};

const closeApplicationForm = () => {
  showApplicationForm.value = false;
  selectedProgramId.value = '';
  selectedProgramTitle.value = '';
  document.body.style.overflow = 'auto';
};

onMounted(async () => {
  try {
    const fetchedPrograms = await api.programs.getAll();
    if (fetchedPrograms && fetchedPrograms.length > 0) {
      programs.value = fetchedPrograms.map(p => ({
        id: p.id || '',
        icon: p.icon,
        title: p.title,
        duration: p.duration,
        description: p.description,
        fullDescription: p.full_description,
        highlights: p.highlights,
        learningOutcomes: p.learning_outcomes,
        careers: p.careers,
        prerequisites: p.prerequisites,
        tuition: p.tuition,
      }));
    }
  } catch (error) {
    console.error('Failed to load programs:', error);
  }
});
</script>

<style scoped>
.programs {
  min-height: 100vh;
}

.page-hero {
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
  padding: 80px 24px;
  text-align: center;
}

.page-hero h1 {
  font-size: 48px;
  font-weight: 700;
  margin: 0 0 16px 0;
}

.page-hero p {
  font-size: 20px;
  margin: 0;
  opacity: 0.95;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.programs-section {
  padding: 80px 24px;
  background: #f9fafb;
}

.programs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 32px;
}

.program-card {
  background: white;
  padding: 40px 32px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border: 2px solid transparent;
  display: flex;
  flex-direction: column;
}

.program-card:hover {
  border-color: #3b82f6;
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.15);
}

.program-icon {
  font-size: 56px;
  margin-bottom: 16px;
}

.program-card h3 {
  font-size: 24px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 8px 0;
}

.program-duration {
  font-size: 14px;
  color: #6b7280;
  font-weight: 600;
  margin: 0 0 16px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.program-description {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.6;
  margin: 0 0 20px 0;
}

.program-highlights {
  list-style: none;
  padding: 0;
  margin: 0 0 24px 0;
  flex-grow: 1;
}

.program-highlights li {
  font-size: 15px;
  color: #374151;
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
}

.program-highlights li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #3b82f6;
  font-weight: 700;
}

.program-button {
  background: #1e40af;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
}

.program-button:hover {
  background: #1e3a8a;
  transform: translateY(-1px);
}

.certification-section {
  padding: 80px 24px;
  background: white;
  text-align: center;
}

.certification-section h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 24px 0;
}

.certification-text {
  font-size: 18px;
  line-height: 1.8;
  color: #4b5563;
  max-width: 800px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .page-hero h1 {
    font-size: 36px;
  }

  .page-hero p {
    font-size: 18px;
  }

  .programs-grid {
    grid-template-columns: 1fr;
  }

  .certification-section h2 {
    font-size: 28px;
  }
}
</style>
