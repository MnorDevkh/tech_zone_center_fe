<template>
  <div class="news">
    <section class="page-hero">
      <div class="container">
        <h1>News & Events</h1>
        <p>Stay Updated With Our Latest Announcements</p>
      </div>
    </section>

    <section class="announcements-section">
      <div class="container">
        <h2 class="section-title">Latest Announcements</h2>
        <div class="announcements-grid">
          <div
            v-for="announcement in announcements"
            :key="announcement.id"
            class="announcement-card"
          >
            <span v-if="announcement.badge" class="announcement-badge" :class="getBadgeClass(announcement.badge)">
              {{ announcement.badge }}
            </span>
            <h3>{{ announcement.title }}</h3>
            <p class="announcement-date">{{ formatDate(announcement.publish_date) }}</p>
            <p>{{ truncateText(announcement.description, 120) }}</p>
            <button @click="openModal(announcement)" class="read-more">Read More →</button>
          </div>
        </div>
      </div>
    </section>

    <section class="events-section">
      <div class="container">
        <h2 class="section-title">Upcoming Events</h2>
        <div class="events-calendar">
          <div
            v-for="event in events"
            :key="event.id"
            class="event-card"
          >
            <div class="event-date">
              <div class="event-month">{{ getMonth(event.event_date) }}</div>
              <div class="event-day">{{ getDay(event.event_date) }}</div>
            </div>
            <div class="event-details">
              <h3>{{ event.title }}</h3>
              <p v-if="event.event_time" class="event-time">{{ event.event_time }}</p>
              <p v-if="event.event_location" class="event-location">{{ event.event_location }}</p>
              <p class="event-description">{{ truncateText(event.description, 150) }}</p>
              <button class="event-button" @click="openModal(event)">View Details</button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="updates-section">
      <div class="container">
        <h2 class="section-title">Recent Updates</h2>
        <div class="updates-list">
          <div
            v-for="update in updates"
            :key="update.id"
            class="update-item"
            @click="openModal(update)"
          >
            <span class="update-date">{{ formatDate(update.publish_date) }}</span>
            <p>{{ update.title }}</p>
          </div>
        </div>
      </div>
    </section>

    <NewsEventModal
      :show="showModal"
      :item="selectedItem"
      @close="closeModal"
      @register="handleRegister"
      @enroll="handleEnroll"
    />

    <ApplicationForm
      :show="showApplicationForm"
      :program-id="''"
      :program-title="'Event Registration / Enrollment'"
      @close="closeApplicationForm"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { api, type NewsEvent } from '../services/api';
import NewsEventModal from '../components/NewsEventModal.vue';
import ApplicationForm from '../components/ApplicationForm.vue';

const announcements = ref<NewsEvent[]>([
  {
    id: '1',
    title: 'Fall 2025 Registration Now Open',
    type: 'announcement',
    badge: 'Important',
    description: 'Registration for Fall 2025 semester is now open. Students are encouraged to register early to secure their preferred class schedules.',
    publish_date: '2025-10-05',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '2',
    title: 'New Cybersecurity Lab Unveiled',
    type: 'announcement',
    badge: 'New',
    description: 'We\'re excited to announce the opening of our state-of-the-art cybersecurity lab, equipped with the latest tools and technologies.',
    publish_date: '2025-10-01',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '3',
    title: 'Career Fair Success',
    type: 'announcement',
    badge: 'Update',
    description: 'Our annual career fair connected students with 50+ leading tech companies. Thank you to all participants and recruiters!',
    publish_date: '2025-09-28',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]);

const events = ref<NewsEvent[]>([
  {
    id: '4',
    title: 'Open House 2025',
    type: 'event',
    badge: '',
    description: 'Tour our facilities, meet faculty, and learn about our programs. Refreshments will be provided.',
    event_date: '2025-10-20',
    event_time: '10:00 AM - 4:00 PM',
    event_location: 'Main Campus',
    publish_date: new Date().toISOString(),
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '5',
    title: 'Tech Talk: AI & Machine Learning',
    type: 'event',
    badge: '',
    description: 'Join industry experts as they discuss the latest trends in artificial intelligence and machine learning applications.',
    event_date: '2025-10-25',
    event_time: '6:00 PM - 8:00 PM',
    event_location: 'Auditorium A',
    publish_date: new Date().toISOString(),
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '6',
    title: 'Student Project Showcase',
    type: 'event',
    badge: '',
    description: 'Students present their final projects to faculty, peers, and industry professionals. Open to the public.',
    event_date: '2025-11-05',
    event_time: '2:00 PM - 6:00 PM',
    event_location: 'Innovation Hub',
    publish_date: new Date().toISOString(),
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '7',
    title: 'Hackathon 2025',
    type: 'event',
    badge: '',
    description: '24-hour coding competition with prizes. Form teams and build innovative solutions to real-world problems.',
    event_date: '2025-11-15',
    event_time: '9:00 AM - 9:00 PM',
    event_location: 'Computer Labs',
    publish_date: new Date().toISOString(),
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]);

const updates = ref<NewsEvent[]>([
  {
    id: '8',
    title: 'New partnership announced with Tech Corp for internship opportunities',
    type: 'update',
    badge: '',
    description: 'មជ្ឈមណ្ឌលតិចហ្សូន - TechZone Center is excited to announce a new partnership with Tech Corp, providing exclusive internship opportunities for our students.',
    publish_date: '2025-10-08',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '9',
    title: 'Library hours extended during exam period',
    type: 'update',
    badge: '',
    description: 'To support students during finals, the library will extend its hours from 7 AM to midnight starting next week.',
    publish_date: '2025-10-05',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '10',
    title: 'Student portal maintenance scheduled for October 15',
    type: 'update',
    badge: '',
    description: 'The student portal will undergo scheduled maintenance on October 15 from 2 AM to 6 AM.',
    publish_date: '2025-10-02',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '11',
    title: 'New cafeteria menu options now available',
    type: 'update',
    badge: '',
    description: 'Check out the new healthy and international food options now available in the campus cafeteria.',
    publish_date: '2025-09-30',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: '12',
    title: 'Scholarship applications open for Spring 2026',
    type: 'update',
    badge: '',
    description: 'Applications for merit-based and need-based scholarships for Spring 2026 are now being accepted.',
    publish_date: '2025-09-28',
    is_published: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
]);

const showModal = ref(false);
const selectedItem = ref<NewsEvent | null>(null);
const showApplicationForm = ref(false);

onMounted(async () => {
  try {
    const allNews = await api.newsEvents.getAll();

    if (allNews && allNews.length > 0) {
      announcements.value = allNews.filter(item => item.type === 'announcement').slice(0, 3);
      events.value = allNews.filter(item => item.type === 'event').slice(0, 4);
      updates.value = allNews.filter(item => item.type === 'update').slice(0, 5);
    }
  } catch (error) {
    console.error('Failed to load news and events:', error);
  }
});

const openModal = (item: NewsEvent) => {
  selectedItem.value = item;
  showModal.value = true;
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  showModal.value = false;
  selectedItem.value = null;
  document.body.style.overflow = 'auto';
};

const handleRegister = () => {
  showApplicationForm.value = true;
};

const handleEnroll = () => {
  showApplicationForm.value = true;
};

const closeApplicationForm = () => {
  showApplicationForm.value = false;
  document.body.style.overflow = 'auto';
};

const formatDate = (date?: string) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

const getMonth = (date?: string) => {
  if (!date) return '';
  const d = new Date(date);
  return d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
};

const getDay = (date?: string) => {
  if (!date) return '';
  const d = new Date(date);
  return d.getDate().toString();
};

const truncateText = (text: string, maxLength: number) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

const getBadgeClass = (badge: string) => {
  const lower = badge.toLowerCase();
  if (lower.includes('new')) return 'new';
  return '';
};
</script>

<style scoped>
.news {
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

.section-title {
  font-size: 40px;
  font-weight: 700;
  color: #1e40af;
  text-align: center;
  margin: 0 0 56px 0;
}

.announcements-section {
  padding: 80px 24px;
  background: white;
}

.announcements-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 32px;
}

.announcement-card {
  background: #f9fafb;
  padding: 32px;
  border-radius: 12px;
  border-left: 4px solid #3b82f6;
  transition: all 0.3s ease;
  position: relative;
}

.announcement-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(59, 130, 246, 0.12);
}

.announcement-badge {
  display: inline-block;
  background: #1e40af;
  color: white;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.announcement-badge.new {
  background: #059669;
}

.announcement-card h3 {
  font-size: 22px;
  font-weight: 600;
  color: #1e40af;
  margin: 0 0 8px 0;
}

.announcement-date {
  font-size: 14px;
  color: #6b7280;
  margin: 0 0 16px 0;
}

.announcement-card p {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.6;
  margin-bottom: 16px;
}

.read-more {
  background: transparent;
  border: none;
  color: #1e40af;
  font-weight: 600;
  cursor: pointer;
  transition: color 0.2s ease;
  padding: 0;
  font-size: 16px;
}

.read-more:hover {
  color: #3b82f6;
}

.events-section {
  padding: 80px 24px;
  background: #f9fafb;
}

.events-calendar {
  display: grid;
  gap: 24px;
  max-width: 900px;
  margin: 0 auto;
}

.event-card {
  background: white;
  padding: 32px;
  border-radius: 12px;
  display: flex;
  gap: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.event-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.event-date {
  flex-shrink: 0;
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%);
  color: white;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}

.event-month {
  font-size: 14px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.event-day {
  font-size: 32px;
  font-weight: 700;
  line-height: 1;
}

.event-details {
  flex: 1;
}

.event-details h3 {
  font-size: 22px;
  font-weight: 700;
  color: #1e40af;
  margin: 0 0 8px 0;
}

.event-time,
.event-location {
  font-size: 14px;
  color: #6b7280;
  margin: 4px 0;
}

.event-description {
  font-size: 16px;
  color: #4b5563;
  line-height: 1.6;
  margin: 12px 0 16px 0;
}

.event-button {
  background: #1e40af;
  color: white;
  border: none;
  padding: 10px 24px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
}

.event-button:hover {
  background: #1e3a8a;
  transform: translateY(-1px);
}

.updates-section {
  padding: 80px 24px;
  background: white;
}

.updates-list {
  max-width: 800px;
  margin: 0 auto;
}

.update-item {
  padding: 20px 0;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  gap: 24px;
  align-items: flex-start;
  cursor: pointer;
  transition: background 0.2s ease;
}

.update-item:hover {
  background: #f9fafb;
  padding-left: 12px;
  padding-right: 12px;
  margin-left: -12px;
  margin-right: -12px;
  border-radius: 8px;
}

.update-item:last-child {
  border-bottom: none;
}

.update-date {
  flex-shrink: 0;
  font-size: 14px;
  font-weight: 600;
  color: #1e40af;
  min-width: 100px;
}

.update-item p {
  font-size: 16px;
  color: #4b5563;
  margin: 0;
  line-height: 1.6;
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

  .announcements-grid {
    grid-template-columns: 1fr;
  }

  .event-card {
    flex-direction: column;
    gap: 20px;
  }

  .event-date {
    width: 100%;
    height: 60px;
    flex-direction: row;
    gap: 12px;
  }

  .event-day {
    font-size: 24px;
  }

  .update-item {
    flex-direction: column;
    gap: 8px;
  }

  .update-date {
    min-width: auto;
  }
}
</style>
