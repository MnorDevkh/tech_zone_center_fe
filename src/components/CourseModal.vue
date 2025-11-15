<template>
  <Transition name="modal">
    <div v-if="show" class="modal-overlay" @click="closeModal">
      <div class="modal-container" @click.stop>
        <button class="close-button" @click="closeModal">×</button>

        <div class="modal-content">
          <div class="modal-header">
            <div class="course-icon">{{ course?.icon }}</div>
            <h2>{{ course?.title }}</h2>
            <p class="course-duration">{{ course?.duration }}</p>
          </div>

          <div class="modal-body">
            <section class="course-section">
              <h3>Overview</h3>
              <p>{{ course?.fullDescription }}</p>
            </section>

            <section class="course-section">
              <h3>What You'll Learn</h3>
              <ul class="learning-list">
                <li v-for="(item, index) in course?.learningOutcomes" :key="index">
                  {{ item }}
                </li>
              </ul>
            </section>

            <section class="course-section">
              <h3>Course Highlights</h3>
              <ul class="highlights-list">
                <li v-for="(item, index) in course?.highlights" :key="index">
                  {{ item }}
                </li>
              </ul>
            </section>

            <section class="course-section">
              <h3>Career Opportunities</h3>
              <div class="career-tags">
                <span v-for="(career, index) in course?.careers" :key="index" class="career-tag">
                  {{ career }}
                </span>
              </div>
            </section>

            <section class="course-section">
              <h3>Prerequisites</h3>
              <p>{{ course?.prerequisites }}</p>
            </section>

            <section class="course-section">
              <h3>Tuition & Fees</h3>
              <p class="tuition">{{ course?.tuition }}</p>
            </section>
          </div>

          <div class="modal-footer">
            <button class="apply-button" @click="handleApplyClick">
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
interface Course {
  id?: string;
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

interface Props {
  show: boolean;
  course: Course | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  close: [];
  apply: [programId: string, programTitle: string];
}>();

const closeModal = () => {
  emit('close');
};

const handleApplyClick = () => {
  if (props.course) {
    emit('apply', props.course.id || '', props.course.title);
    closeModal();
  }
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  overflow-y: auto;
}

.modal-container {
  background: white;
  border-radius: 16px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2);
}

.close-button {
  position: sticky;
  top: 0;
  right: 0;
  float: right;
  background: transparent;
  border: none;
  font-size: 48px;
  color: #6b7280;
  cursor: pointer;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 10;
  margin: 8px 8px 0 0;
}

.close-button:hover {
  color: #1e40af;
  transform: rotate(90deg);
}

.modal-content {
  padding: 0 48px 48px 48px;
}

.modal-header {
  text-align: center;
  padding-bottom: 32px;
  border-bottom: 2px solid #e5e7eb;
  margin-bottom: 32px;
}

.course-icon {
  font-size: 72px;
  margin-bottom: 16px;
}

.modal-header h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 8px 0;
}

.course-duration {
  font-size: 14px;
  color: #6b7280;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin: 0;
}

.modal-body {
  margin-bottom: 32px;
}

.course-section {
  margin-bottom: 32px;
}

.course-section:last-child {
  margin-bottom: 0;
}

.course-section h3 {
  font-size: 20px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 16px 0;
}

.course-section p {
  font-size: 16px;
  line-height: 1.7;
  color: #4b5563;
  margin: 0;
}

.learning-list,
.highlights-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.learning-list li,
.highlights-list li {
  font-size: 16px;
  color: #4b5563;
  padding: 10px 0;
  padding-left: 32px;
  position: relative;
  line-height: 1.6;
}

.learning-list li::before {
  content: "✓";
  position: absolute;
  left: 0;
  color: #3b82f6;
  font-weight: 700;
  font-size: 18px;
}

.highlights-list li::before {
  content: "•";
  position: absolute;
  left: 8px;
  color: #3b82f6;
  font-weight: 700;
  font-size: 24px;
}

.career-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.career-tag {
  background: #eff6ff;
  color: #1e40af;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 600;
  border: 1px solid #3b82f6;
}

.tuition {
  font-size: 24px;
  font-weight: 700;
  color: #1e40af;
}

.modal-footer {
  padding-top: 24px;
  border-top: 2px solid #e5e7eb;
  display: flex;
  justify-content: center;
}

.apply-button {
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
  padding: 16px 48px;
  border-radius: 8px;
  text-decoration: none;
  font-size: 18px;
  font-weight: 600;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
}

.apply-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 64, 175, 0.4);
}

.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modal-container,
.modal-leave-active .modal-container {
  transition: transform 0.3s ease;
}

.modal-enter-from .modal-container,
.modal-leave-to .modal-container {
  transform: scale(0.9);
}

@media (max-width: 768px) {
  .modal-container {
    max-height: 95vh;
    margin: 0;
    border-radius: 16px 16px 0 0;
  }

  .modal-content {
    padding: 0 24px 24px 24px;
  }

  .modal-header h2 {
    font-size: 24px;
  }

  .course-icon {
    font-size: 56px;
  }

  .tuition {
    font-size: 20px;
  }

  .close-button {
    width: 40px;
    height: 40px;
    font-size: 40px;
  }
}
</style>
