<template>
  <div class="about">
    <section class="page-hero">
      <div class="container">
        <h1>About មជ្ឈមណ្ឌលតិចហ្សូន - TechZone Center</h1>
        <p>Building Tomorrow's Technology Leaders Today</p>
      </div>
    </section>

    <section class="mission-section">
      <div class="container">
        <div class="content-card">
          <div class="card-icon">🎯</div>
          <h2>Our Mission</h2>
          <p>
            To provide accessible, high-quality education in technology and computer science,
            empowering students with the skills, knowledge, and confidence to excel in the
            rapidly evolving digital landscape and contribute meaningfully to society.
          </p>
        </div>
      </div>
    </section>

    <section class="vision-section">
      <div class="container">
        <div class="content-card">
          <div class="card-icon">🔭</div>
          <h2>Our Vision</h2>
          <p>
            To be a leading institution recognized globally for excellence in technology education,
            innovation, and research. We aspire to cultivate a community of lifelong learners and
            problem-solvers who drive positive change through technology.
          </p>
        </div>
      </div>
    </section>

    <section class="values-section">
      <div class="container">
        <h2 class="section-title">Core Values</h2>
        <div class="values-grid">
          <div class="value-card">
            <div class="value-icon">💡</div>
            <h3>Innovation</h3>
            <p>We embrace creativity and forward-thinking approaches to education and technology</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🤝</div>
            <h3>Integrity</h3>
            <p>We uphold the highest standards of honesty, ethics, and transparency</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🌟</div>
            <h3>Excellence</h3>
            <p>We pursue quality in everything we do, from teaching to student support</p>
          </div>
          <div class="value-card">
            <div class="value-icon">🌍</div>
            <h3>Inclusion</h3>
            <p>We celebrate diversity and create an environment where everyone can thrive</p>
          </div>
          <div class="value-card">
            <div class="value-icon">📚</div>
            <h3>Lifelong Learning</h3>
            <p>We foster curiosity and continuous growth in our students and staff</p>
          </div>
          <div class="value-card">
            <div class="value-icon">💪</div>
            <h3>Empowerment</h3>
            <p>We equip students with tools and confidence to achieve their goals</p>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item">
            <div class="stat-number">10+</div>
            <div class="stat-label">Years of Excellence</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">5000+</div>
            <div class="stat-label">Graduates</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">95%</div>
            <div class="stat-label">Employment Rate</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">50+</div>
            <div class="stat-label">Expert Faculty</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.about {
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

.mission-section,
.vision-section {
  padding: 80px 24px;
}

.mission-section {
  background: white;
}

.vision-section {
  background: #f9fafb;
}

.content-card {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
}

.card-icon {
  font-size: 64px;
  margin-bottom: 24px;
}

.content-card h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 24px 0;
}

.content-card p {
  font-size: 18px;
  line-height: 1.8;
  color: #4b5563;
  margin: 0;
}

.values-section {
  padding: 80px 24px;
  background: white;
}

.section-title {
  font-size: 40px;
  font-weight: 700;
  color: #1e40af;
  text-align: center;
  margin: 0 0 56px 0;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 32px;
}

.value-card {
  background: #f9fafb;
  padding: 40px 24px;
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.value-card:hover {
  border-color: #3b82f6;
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.15);
}

.value-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.value-card h3 {
  font-size: 22px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 12px 0;
}

.value-card p {
  font-size: 16px;
  color: #6b7280;
  margin: 0;
  line-height: 1.6;
}

.stats-section {
  padding: 80px 24px;
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 48px;
  text-align: center;
}

.stat-item {
  padding: 24px;
}

.stat-number {
  font-size: 56px;
  font-weight: 800;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 18px;
  opacity: 0.95;
  font-weight: 500;
}

@media (max-width: 768px) {
  .page-hero h1 {
    font-size: 36px;
  }

  .page-hero p {
    font-size: 18px;
  }

  .content-card h2 {
    font-size: 28px;
  }

  .section-title {
    font-size: 32px;
  }

  .values-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 32px;
  }

  .stat-number {
    font-size: 40px;
  }
}
</style>
