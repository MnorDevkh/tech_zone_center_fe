<template>
  <div class="gallery">
    <section class="page-hero">
      <div class="container">
        <h1>Gallery</h1>
        <p>Experience Life at មជ្ឈមណ្ឌលតិចហ្សូន - TechZone Center</p>
      </div>
    </section>

    <section class="gallery-section">
      <div class="container">
        <h2 class="section-title">Campus Life</h2>
        <div class="gallery-grid">
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Campus building exterior">
            <div class="gallery-overlay">
              <p>Main Campus Building</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/1454360/pexels-photo-1454360.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Students studying together">
            <div class="gallery-overlay">
              <p>Collaborative Learning</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Campus courtyard">
            <div class="gallery-overlay">
              <p>Campus Courtyard</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Student lounge area">
            <div class="gallery-overlay">
              <p>Student Lounge</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="gallery-section alt">
      <div class="container">
        <h2 class="section-title">Modern Classrooms</h2>
        <div class="gallery-grid">
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Computer lab with students">
            <div class="gallery-overlay">
              <p>Computer Lab</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Smart classroom">
            <div class="gallery-overlay">
              <p>Smart Classroom</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Students working on computers">
            <div class="gallery-overlay">
              <p>Programming Class</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Lecture hall">
            <div class="gallery-overlay">
              <p>Main Lecture Hall</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3184396/pexels-photo-3184396.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Group study session">
            <div class="gallery-overlay">
              <p>Study Session</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Technology lab">
            <div class="gallery-overlay">
              <p>Innovation Lab</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="gallery-section">
      <div class="container">
        <h2 class="section-title">Student Activities</h2>
        <div class="gallery-grid">
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3184357/pexels-photo-3184357.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Students collaborating">
            <div class="gallery-overlay">
              <p>Team Project Work</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Hackathon event">
            <div class="gallery-overlay">
              <p>Annual Hackathon</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3182746/pexels-photo-3182746.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Presentation">
            <div class="gallery-overlay">
              <p>Student Presentations</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Graduation ceremony">
            <div class="gallery-overlay">
              <p>Graduation Day</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3182759/pexels-photo-3182759.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Tech workshop">
            <div class="gallery-overlay">
              <p>Tech Workshops</p>
            </div>
          </div>
          <div class="gallery-item">
            <img src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Campus event">
            <div class="gallery-overlay">
              <p>Campus Events</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <h2>Want to Experience This Yourself?</h2>
        <p>Schedule a campus tour and see our facilities firsthand</p>
        <router-link to="/admissions" class="tour-button">Schedule a Tour</router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.gallery {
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

.gallery-section {
  padding: 80px 24px;
  background: white;
}

.gallery-section.alt {
  background: #f9fafb;
}

.section-title {
  font-size: 40px;
  font-weight: 700;
  color: #1e40af;
  text-align: center;
  margin: 0 0 56px 0;
}

.gallery-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.gallery-item {
  position: relative;
  overflow: hidden;
  border-radius: 12px;
  aspect-ratio: 4 / 3;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.gallery-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.15);
}

.gallery-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.gallery-item:hover img {
  transform: scale(1.05);
}

.gallery-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
  padding: 24px;
  transform: translateY(100%);
  transition: transform 0.3s ease;
}

.gallery-item:hover .gallery-overlay {
  transform: translateY(0);
}

.gallery-overlay p {
  color: white;
  font-size: 16px;
  font-weight: 600;
  margin: 0;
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

.tour-button {
  display: inline-block;
  background: white;
  color: #1e40af;
  padding: 16px 48px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  font-size: 18px;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.tour-button:hover {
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

  .gallery-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .cta-section h2 {
    font-size: 28px;
  }
}
</style>
