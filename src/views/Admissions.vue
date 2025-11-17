<template>
  <div class="admissions">
    <section class="page-hero">
      <div class="container">
        <h1>Admissions</h1>
        <p>Start Your Journey With Us</p>
      </div>
    </section>

    <section class="intro-section">
      <div class="container">
        <h2>Join មជ្ឈមណ្ឌលតិចហ្សូន - TechZone Center</h2>
        <p class="intro-text">
          We welcome motivated individuals who are passionate about technology and eager to learn.
          Our admissions process is designed to be straightforward and supportive.
        </p>
      </div>
    </section>

    <section class="process-section">
      <div class="container">
        <h2 class="section-title">Application Process</h2>
        <div class="process-timeline">
          <div class="process-step">
            <div class="step-number">1</div>
            <div class="step-content">
              <h3>Submit Application</h3>
              <p>Complete our online application form with your personal information and educational background</p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">2</div>
            <div class="step-content">
              <h3>Document Submission</h3>
              <p>Upload required documents including transcripts, ID, and any relevant certificates</p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">3</div>
            <div class="step-content">
              <h3>Assessment Test</h3>
              <p>Take our entrance assessment to evaluate your aptitude and readiness for the program</p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">4</div>
            <div class="step-content">
              <h3>Interview</h3>
              <p>Meet with our admissions team to discuss your goals and answer any questions</p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">5</div>
            <div class="step-content">
              <h3>Admission Decision</h3>
              <p>Receive your admission decision within 5-7 business days</p>
            </div>
          </div>

          <div class="process-step">
            <div class="step-number">6</div>
            <div class="step-content">
              <h3>Enrollment</h3>
              <p>Complete enrollment procedures and prepare for your first semester</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="requirements-section">
      <div class="container">
        <h2 class="section-title">Admission Requirements</h2>
        <div class="requirements-grid">
          <div class="requirement-card">
            <div class="requirement-icon">📄</div>
            <h3>Academic Requirements</h3>
            <ul>
              <li>High school diploma or equivalent</li>
              <li>Official transcripts</li>
              <li>Minimum GPA of 2.5 (recommended)</li>
            </ul>
          </div>

          <div class="requirement-card">
            <div class="requirement-icon">📝</div>
            <h3>Required Documents</h3>
            <ul>
              <li>Completed application form</li>
              <li>Valid government-issued ID</li>
              <li>Two passport-sized photos</li>
              <li>Proof of address</li>
            </ul>
          </div>

          <div class="requirement-card">
            <div class="requirement-icon">💰</div>
            <h3>Financial</h3>
            <ul>
              <li>Application fee: $50</li>
              <li>Tuition payment plan options</li>
              <li>Scholarships available</li>
              <li>Financial aid guidance</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section class="dates-section">
      <div class="container">
        <h2 class="section-title">Important Dates</h2>
        <div class="dates-grid">
          <div class="date-card">
            <h3>Fall Semester 2025</h3>
            <div class="date-item">
              <span class="date-label">Application Deadline:</span>
              <span class="date-value">August 15, 2025</span>
            </div>
            <div class="date-item">
              <span class="date-label">Semester Starts:</span>
              <span class="date-value">September 1, 2025</span>
            </div>
          </div>

          <div class="date-card">
            <h3>Spring Semester 2026</h3>
            <div class="date-item">
              <span class="date-label">Application Deadline:</span>
              <span class="date-value">January 15, 2026</span>
            </div>
            <div class="date-item">
              <span class="date-label">Semester Starts:</span>
              <span class="date-value">February 1, 2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <h2>Ready to Apply?</h2>
        <p>Take the first step towards your future in technology</p>
        <button class="apply-button" @click="showAppForm = true">Start Your Application</button>
      </div>
    </section>

    <ApplicationForm
      :show="showAppForm"
      :program-id="selectedProgramId"
      :program-title="'General Application'"
      @close="showAppForm = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import ApplicationForm from '../components/ApplicationForm.vue';

const showAppForm = ref(false);
const selectedProgramId = ref('');
</script>

<style scoped>
.admissions {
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

.intro-section {
  padding: 80px 24px;
  background: white;
  text-align: center;
}

.intro-section h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 24px 0;
}

.intro-text {
  font-size: 18px;
  line-height: 1.8;
  color: #4b5563;
  max-width: 800px;
  margin: 0 auto;
}

.process-section {
  padding: 80px 24px;
  background: #f9fafb;
}

.section-title {
  font-size: 40px;
  font-weight: 700;
  color: #1e40af;
  text-align: center;
  margin: 0 0 56px 0;
}

.process-timeline {
  max-width: 800px;
  margin: 0 auto;
}

.process-step {
  display: flex;
  gap: 24px;
  margin-bottom: 40px;
  position: relative;
}

.process-step:not(:last-child)::after {
  content: "";
  position: absolute;
  left: 25px;
  top: 60px;
  width: 2px;
  height: calc(100% + 20px);
  background: #cbd5e1;
}

.step-number {
  width: 50px;
  height: 50px;
  background: #1e40af;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: 700;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.step-content {
  flex: 1;
  background: white;
  padding: 20px 24px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.step-content h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 8px 0;
}

.step-content p {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

.requirements-section {
  padding: 80px 24px;
  background: white;
}

.requirements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
}

.requirement-card {
  background: #f9fafb;
  padding: 40px 32px;
  border-radius: 12px;
  border: 2px solid #e5e7eb;
  transition: all 0.3s ease;
}

.requirement-card:hover {
  border-color: #3b82f6;
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.12);
}

.requirement-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.requirement-card h3 {
  font-size: 22px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 16px 0;
}

.requirement-card ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.requirement-card li {
  font-size: 16px;
  color: #4b5563;
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
}

.requirement-card li::before {
  content: "•";
  position: absolute;
  left: 0;
  color: #3b82f6;
  font-weight: 700;
  font-size: 20px;
}

.dates-section {
  padding: 80px 24px;
  background: #f9fafb;
}

.dates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  max-width: 900px;
  margin: 0 auto;
}

.date-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.date-card h3 {
  font-size: 24px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 24px 0;
  text-align: center;
}

.date-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #e5e7eb;
}

.date-item:last-child {
  border-bottom: none;
}

.date-label {
  font-weight: 600;
  color: #4b5563;
}

.date-value {
  color: #1e40af;
  font-weight: 600;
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

.apply-button {
  background: white;
  color: #1e40af;
  border: none;
  padding: 16px 48px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.apply-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
}

@media (max-width: 768px) {
  .page-hero h1 {
    font-size: 36px;
  }

  .page-hero p {
    font-size: 18px;
  }

  .section-title {
    font-size: 32px;
  }

  .process-step {
    gap: 16px;
  }

  .step-number {
    width: 40px;
    height: 40px;
    font-size: 20px;
  }

  .process-step:not(:last-child)::after {
    left: 20px;
  }

  .requirements-grid,
  .dates-grid {
    grid-template-columns: 1fr;
  }
}
</style>
