<template>
  <div class="application-form-modal" v-if="show">
    <div class="modal-overlay" @click="closeForm"></div>
    <div class="modal-content">
      <button class="close-btn" @click="closeForm">×</button>

      <h2>Application Form</h2>
      <p class="form-description">Complete the form below to apply for {{ programTitle }}</p>

      <form @submit.prevent="handleSubmit" class="application-form">
        <div class="section">
          <h3>Personal Information</h3>

          <div class="form-row">
            <div class="form-group">
              <label for="firstName">First Name *</label>
              <input
                type="text"
                id="firstName"
                v-model="formData.first_name"
                required
              />
            </div>

            <div class="form-group">
              <label for="lastName">Last Name *</label>
              <input
                type="text"
                id="lastName"
                v-model="formData.last_name"
                required
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="email">Email Address *</label>
              <input
                type="email"
                id="email"
                v-model="formData.email"
                required
              />
            </div>

            <div class="form-group">
              <label for="phone">Phone Number *</label>
              <input
                type="tel"
                id="phone"
                v-model="formData.phone"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label for="dob">Date of Birth</label>
            <input
              type="date"
              id="dob"
              v-model="formData.date_of_birth"
            />
          </div>

          <div class="form-group">
            <label for="address">Street Address</label>
            <input
              type="text"
              id="address"
              v-model="formData.address"
            />
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="city">City</label>
              <input
                type="text"
                id="city"
                v-model="formData.city"
              />
            </div>

            <div class="form-group">
              <label for="state">State</label>
              <input
                type="text"
                id="state"
                v-model="formData.state"
              />
            </div>

            <div class="form-group">
              <label for="zipCode">ZIP Code</label>
              <input
                type="text"
                id="zipCode"
                v-model="formData.zip_code"
              />
            </div>
          </div>
        </div>

        <div class="section">
          <h3>Educational Background</h3>

          <div class="form-group">
            <label for="educationLevel">Highest Education Level</label>
            <select id="educationLevel" v-model="formData.education_level">
              <option value="">Select...</option>
              <option value="high_school">High School</option>
              <option value="some_college">Some College</option>
              <option value="associate">Associate Degree</option>
              <option value="bachelor">Bachelor's Degree</option>
              <option value="master">Master's Degree</option>
              <option value="doctorate">Doctorate</option>
            </select>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="schoolName">School/College Name</label>
              <input
                type="text"
                id="schoolName"
                v-model="formData.school_name"
              />
            </div>

            <div class="form-group">
              <label for="graduationYear">Graduation Year</label>
              <input
                type="number"
                id="graduationYear"
                v-model.number="formData.graduation_year"
                min="1950"
                :max="new Date().getFullYear() + 10"
              />
            </div>
          </div>

          <div class="form-group">
            <label for="gpa">GPA (if applicable)</label>
            <input
              type="number"
              id="gpa"
              v-model.number="formData.gpa"
              step="0.01"
              min="0"
              max="4"
            />
          </div>
        </div>

        <div class="section">
          <h3>Personal Statement</h3>
          <div class="form-group">
            <label for="statement">
              Why do you want to join this program? (Optional)
            </label>
            <textarea
              id="statement"
              v-model="formData.statement"
              rows="6"
              placeholder="Tell us about your goals and motivations..."
            ></textarea>
          </div>
        </div>

        <div class="form-actions">
          <button type="button" class="btn-cancel" @click="closeForm">
            Cancel
          </button>
          <button type="submit" class="btn-submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Submitting...' : 'Submit Application' }}
          </button>
        </div>

        <div v-if="submitStatus === 'success'" class="status-message success">
          Application submitted successfully! We'll contact you soon.
        </div>

        <div v-if="submitStatus === 'error'" class="status-message error">
          Error submitting application. Please try again.
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { api } from '../services/api';

interface Props {
  show: boolean;
  programId: string;
  programTitle: string;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  close: []
}>();

const formData = ref({
  program_id: '',
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
  date_of_birth: '',
  address: '',
  city: '',
  state: '',
  zip_code: '',
  education_level: '',
  school_name: '',
  graduation_year: undefined as number | undefined,
  gpa: undefined as number | undefined,
  statement: ''
});

const isSubmitting = ref(false);
const submitStatus = ref<'idle' | 'success' | 'error'>('idle');

watch(() => props.programId, (newId) => {
  formData.value.program_id = newId;
});

const handleSubmit = async () => {
  isSubmitting.value = true;
  submitStatus.value = 'idle';

  try {
    const result = await api.applications.submit(formData.value);

    if (result.success) {
      submitStatus.value = 'success';
      setTimeout(() => {
        closeForm();
      }, 2000);
    } else {
      submitStatus.value = 'error';
    }
  } catch (error) {
    submitStatus.value = 'error';
  } finally {
    isSubmitting.value = false;
  }
};

const closeForm = () => {
  emit('close');
  submitStatus.value = 'idle';
  formData.value = {
    program_id: props.programId,
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    date_of_birth: '',
    address: '',
    city: '',
    state: '',
    zip_code: '',
    education_level: '',
    school_name: '',
    graduation_year: undefined,
    gpa: undefined,
    statement: ''
  };
};
</script>

<style scoped>
.application-form-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
}

.modal-content {
  position: relative;
  background: white;
  border-radius: 16px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  padding: 40px;
  box-shadow: 0 24px 48px rgba(0, 0, 0, 0.2);
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  background: transparent;
  border: none;
  font-size: 36px;
  color: #6b7280;
  cursor: pointer;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s ease;
}

.close-btn:hover {
  color: #1e40af;
}

.modal-content h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 8px 0;
}

.form-description {
  color: #6b7280;
  margin: 0 0 32px 0;
  font-size: 16px;
}

.section {
  margin-bottom: 32px;
  padding-bottom: 32px;
  border-bottom: 2px solid #e5e7eb;
}

.section:last-of-type {
  border-bottom: none;
}

.section h3 {
  font-size: 20px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 20px 0;
}

.form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
  font-size: 14px;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 10px 14px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 15px;
  font-family: inherit;
  transition: all 0.2s ease;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group textarea {
  resize: vertical;
}

.form-actions {
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  margin-top: 32px;
}

.btn-cancel,
.btn-submit {
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn-cancel {
  background: #f3f4f6;
  color: #374151;
}

.btn-cancel:hover {
  background: #e5e7eb;
}

.btn-submit {
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 64, 175, 0.3);
}

.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.status-message {
  margin-top: 20px;
  padding: 16px;
  border-radius: 8px;
  font-weight: 500;
  text-align: center;
}

.status-message.success {
  background: #d1fae5;
  color: #065f46;
  border: 1px solid #6ee7b7;
}

.status-message.error {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #fca5a5;
}

@media (max-width: 768px) {
  .modal-content {
    padding: 24px;
  }

  .modal-content h2 {
    font-size: 24px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .form-actions {
    flex-direction: column-reverse;
  }

  .btn-cancel,
  .btn-submit {
    width: 100%;
  }
}
</style>
