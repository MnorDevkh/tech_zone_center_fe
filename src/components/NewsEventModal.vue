<template>
  <Transition name="modal">
    <div v-if="show" class="modal-overlay" @click="closeModal">
      <div class="modal-container" @click.stop>
        <button class="close-button" @click="closeModal">×</button>

        <div class="modal-content">
          <div class="modal-header">
            <span v-if="item?.badge" class="badge" :class="getBadgeClass(item.badge)">
              {{ item.badge }}
            </span>
            <h2>{{ item?.title }}</h2>

            <div class="meta-info">
              <span class="type-badge">{{ formatType(item?.type) }}</span>
              <span class="date">{{ formatDate(item?.publish_date || item?.event_date) }}</span>
            </div>
          </div>

          <div class="modal-body">
            <div class="content-section">
              <p class="description">{{ item?.description }}</p>
            </div>

            <div v-if="item?.type === 'event' && item.event_date" class="event-details">
              <h3>Event Details</h3>

              <div class="detail-item">
                <div class="detail-icon">📅</div>
                <div class="detail-content">
                  <strong>Date:</strong>
                  <span>{{ formatFullDate(item.event_date) }}</span>
                </div>
              </div>

              <div v-if="item.event_time" class="detail-item">
                <div class="detail-icon">🕐</div>
                <div class="detail-content">
                  <strong>Time:</strong>
                  <span>{{ item.event_time }}</span>
                </div>
              </div>

              <div v-if="item.event_location" class="detail-item">
                <div class="detail-icon">📍</div>
                <div class="detail-content">
                  <strong>Location:</strong>
                  <span>{{ item.event_location }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="modal-footer">
            <button v-if="item?.type === 'event'" class="action-button primary" @click="handleRegister">
              Register for Event
            </button>
            <button v-else class="action-button primary" @click="handleEnroll">
              Enroll Now
            </button>
            <button class="action-button secondary" @click="closeModal">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { type NewsEvent } from '../services/api';

interface Props {
  show: boolean;
  item: NewsEvent | null;
}

defineProps<Props>();

const emit = defineEmits<{
  close: [];
  register: [];
  enroll: [];
}>();

const closeModal = () => {
  emit('close');
};

const handleRegister = () => {
  emit('register');
  closeModal();
};

const handleEnroll = () => {
  emit('enroll');
  closeModal();
};

const formatType = (type?: string) => {
  if (!type) return '';
  return type.charAt(0).toUpperCase() + type.slice(1);
};

const formatDate = (date?: string) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const formatFullDate = (date?: string) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const getBadgeClass = (badge: string) => {
  const lower = badge.toLowerCase();
  if (lower.includes('important')) return 'important';
  if (lower.includes('new')) return 'new';
  return 'default';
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
  max-width: 700px;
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
  padding-bottom: 24px;
  border-bottom: 2px solid #e5e7eb;
  margin-bottom: 32px;
}

.badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 12px;
}

.badge.important {
  background: #1e40af;
  color: white;
}

.badge.new {
  background: #059669;
  color: white;
}

.badge.default {
  background: #6b7280;
  color: white;
}

.modal-header h2 {
  font-size: 32px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 16px 0;
  line-height: 1.2;
}

.meta-info {
  display: flex;
  gap: 16px;
  align-items: center;
  flex-wrap: wrap;
}

.type-badge {
  display: inline-block;
  background: #eff6ff;
  color: #1e40af;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
}

.date {
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
}

.modal-body {
  margin-bottom: 32px;
}

.content-section {
  margin-bottom: 32px;
}

.description {
  font-size: 17px;
  line-height: 1.7;
  color: #4b5563;
  margin: 0;
}

.event-details {
  background: #f9fafb;
  padding: 24px;
  border-radius: 12px;
  border: 2px solid #e5e7eb;
}

.event-details h3 {
  font-size: 20px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 20px 0;
}

.detail-item {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
  align-items: flex-start;
}

.detail-item:last-child {
  margin-bottom: 0;
}

.detail-icon {
  font-size: 24px;
  flex-shrink: 0;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.detail-content strong {
  color: #374151;
  font-size: 14px;
  font-weight: 600;
}

.detail-content span {
  color: #6b7280;
  font-size: 16px;
}

.modal-footer {
  padding-top: 24px;
  border-top: 2px solid #e5e7eb;
  display: flex;
  gap: 12px;
  justify-content: flex-end;
  flex-wrap: wrap;
}

.action-button {
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.action-button.primary {
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
}

.action-button.primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(30, 64, 175, 0.3);
}

.action-button.secondary {
  background: #f3f4f6;
  color: #374151;
}

.action-button.secondary:hover {
  background: #e5e7eb;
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

  .close-button {
    width: 40px;
    height: 40px;
    font-size: 40px;
  }

  .modal-footer {
    flex-direction: column;
  }

  .action-button {
    width: 100%;
  }
}
</style>
