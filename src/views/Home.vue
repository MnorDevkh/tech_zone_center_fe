<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">Empowering Future Innovators</h1>
        <p class="hero-subtitle">Where Technology Meets Excellence</p>
        <button class="cta-button" @click="handleEnroll">Enroll Now</button>
      </div>
    </section>

    <section class="welcome">
      <div class="container">
        <h2 class="section-title">Welcome to មជ្ឈមណ្ឌលតិចហ្សូន - TechZone Center</h2>
        <p class="welcome-text">
          We are committed to providing world-class education in technology and innovation.
          Our programs are designed to prepare students for successful careers in the digital age.
        </p>
      </div>
    </section>

    <section class="highlights">
      <div class="container">
        <div class="highlight-grid">
          <div class="highlight-card">
            <div class="highlight-icon">🎓</div>
            <h3>Quality Education</h3>
            <p>Industry-leading curriculum designed by experts</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">👨‍🏫</div>
            <h3>Expert Faculty</h3>
            <p>Learn from experienced professionals</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">💼</div>
            <h3>Career Support</h3>
            <p>Comprehensive job placement assistance</p>
          </div>
          <div class="highlight-card">
            <div class="highlight-icon">🌐</div>
            <h3>Modern Facilities</h3>
            <p>State-of-the-art labs and equipment</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <h2>Ready to Start Your Journey?</h2>
        <p>Join thousands of successful graduates who started their careers with us</p>
        <button class="cta-button-secondary" @click="handleEnroll">Apply Today</button>
      </div>
    </section>

    <section class="contact-section">
      <div class="container">
        <ContactForm
          title="Have Questions?"
          subtitle="Get in touch with us and we'll respond as soon as possible"
        />
      </div>
    </section>

    <ApplicationForm
      :show="showApplicationForm"
      :program-id="''"
      :program-title="'General Enrollment'"
      @close="closeApplicationForm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ContactForm from '../components/ContactForm.vue';
import ApplicationForm from '../components/ApplicationForm.vue';

const showApplicationForm = ref(false);

const handleEnroll = () => {
  showApplicationForm.value = true;
  document.body.style.overflow = 'hidden';
};

const closeApplicationForm = () => {
  showApplicationForm.value = false;
  document.body.style.overflow = 'auto';
};
</script>

<style scoped>
.home {
  min-height: 100vh;
}

.hero {
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
  padding: 120px 24px;
  text-align: center;
}

.hero-content {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 56px;
  font-weight: 800;
  margin: 0 0 24px 0;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 24px;
  margin: 0 0 40px 0;
  opacity: 0.95;
  font-weight: 400;
}

.cta-button {
  display: inline-block;
  background: white;
  color: #1e40af;
  padding: 16px 48px;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  font-size: 18px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  font-family: inherit;
}

.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}

.welcome {
  padding: 80px 24px;
  background: white;
  text-align: center;
}

.section-title {
  font-size: 40px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 24px 0;
}

.welcome-text {
  font-size: 18px;
  line-height: 1.8;
  color: #4b5563;
  max-width: 800px;
  margin: 0 auto;
}

.highlights {
  padding: 80px 24px;
  background: #f9fafb;
}

.highlight-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 32px;
}

.highlight-card {
  background: white;
  padding: 40px 24px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.highlight-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.highlight-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.highlight-card h3 {
  font-size: 22px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 12px 0;
}

.highlight-card p {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

.cta-section {
  padding: 80px 24px;
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
  text-align: center;
}

.cta-section h2 {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 16px 0;
}

.cta-section p {
  font-size: 18px;
  margin: 0 0 32px 0;
  opacity: 0.95;
}

.cta-button-secondary {
  display: inline-block;
  background: white;
  color: #1e40af;
  padding: 16px 48px;
  border-radius: 8px;
  border: none;
  font-weight: 600;
  font-size: 18px;
  transition: all 0.3s ease;
  cursor: pointer;
  font-family: inherit;
}

.cta-button-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

.contact-section {
  padding: 80px 24px;
  background: #f9fafb;
}

@media (max-width: 768px) {
  .hero {
    padding: 80px 24px;
  }

  .hero-title {
    font-size: 36px;
  }

  .hero-subtitle {
    font-size: 18px;
  }

  .section-title {
    font-size: 32px;
  }

  .highlight-grid {
    grid-template-columns: 1fr;
  }
}
</style>
