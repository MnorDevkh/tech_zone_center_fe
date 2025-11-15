<template>
  <div class="contact-form-container">
    <h2>{{ title }}</h2>
    <p class="form-subtitle">{{ subtitle }}</p>

    <form @submit.prevent="handleSubmit" class="contact-form">
      <div class="form-group">
        <label for="name">Full Name *</label>
        <input
          type="text"
          id="name"
          v-model="formData.name"
          required
          placeholder="Enter your full name"
        />
      </div>

      <div class="form-row">
        <div class="form-group">
          <label for="email">Email Address *</label>
          <input
            type="email"
            id="email"
            v-model="formData.email"
            required
            placeholder="your.email@example.com"
          />
        </div>

        <div class="form-group">
          <label for="phone">Phone Number</label>
          <input
            type="tel"
            id="phone"
            v-model="formData.phone"
            placeholder="(123) 456-7890"
          />
        </div>
      </div>

      <div class="form-group">
        <label for="subject">Subject *</label>
        <input
          type="text"
          id="subject"
          v-model="formData.subject"
          required
          placeholder="What is this regarding?"
        />
      </div>

      <div class="form-group">
        <label for="message">Message *</label>
        <textarea
          id="message"
          v-model="formData.message"
          required
          rows="6"
          placeholder="Tell us more about your inquiry..."
        ></textarea>
      </div>

      <button type="submit" class="submit-button" :disabled="isSubmitting">
        {{ isSubmitting ? 'Sending...' : 'Send Message' }}
      </button>

      <div v-if="submitStatus === 'success'" class="status-message success">
        Thank you! Your message has been sent successfully. We'll get back to you soon.
      </div>

      <div v-if="submitStatus === 'error'" class="status-message error">
        Sorry, there was an error sending your message. Please try again.
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { api } from '../services/api';

interface Props {
  title?: string;
  subtitle?: string;
}

withDefaults(defineProps<Props>(), {
  title: 'Contact Us',
  subtitle: 'Have questions? We\'d love to hear from you. Send us a message and we\'ll respond as soon as possible.'
});

const formData = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
});

const isSubmitting = ref(false);
const submitStatus = ref<'idle' | 'success' | 'error'>('idle');

const handleSubmit = async () => {
  isSubmitting.value = true;
  submitStatus.value = 'idle';

  try {
    const result = await api.inquiries.submit(formData.value);

    if (result.success) {
      submitStatus.value = 'success';
      formData.value = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      };
    } else {
      submitStatus.value = 'error';
    }
  } catch (error) {
    submitStatus.value = 'error';
  } finally {
    isSubmitting.value = false;

    setTimeout(() => {
      submitStatus.value = 'idle';
    }, 5000);
  }
};
</script>

<style scoped>
.contact-form-container {
  max-width: 700px;
  margin: 0 auto;
}

.contact-form-container h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 16px 0;
  text-align: center;
}

.form-subtitle {
  text-align: center;
  font-size: 16px;
  color: #6b7280;
  margin: 0 0 40px 0;
  line-height: 1.6;
}

.contact-form {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
  font-size: 14px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  transition: all 0.2s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.submit-button {
  width: 100%;
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
  border: none;
  padding: 16px 32px;
  border-radius: 8px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 64, 175, 0.3);
}

.submit-button:disabled {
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
  .contact-form {
    padding: 24px;
  }

  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .contact-form-container h2 {
    font-size: 24px;
  }
}
</style>
