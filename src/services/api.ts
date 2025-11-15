const API_BASE_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`;

const headers = {
  'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
  'Content-Type': 'application/json',
};

export interface Program {
  id: string;
  title: string;
  icon: string;
  duration: string;
  description: string;
  full_description: string;
  highlights: string[];
  learning_outcomes: string[];
  careers: string[];
  prerequisites: string;
  tuition: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface NewsEvent {
  id: string;
  title: string;
  type: 'announcement' | 'event' | 'update';
  badge: string;
  description: string;
  event_date?: string;
  event_time?: string;
  event_location?: string;
  publish_date: string;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Application {
  program_id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  date_of_birth?: string;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  education_level?: string;
  school_name?: string;
  graduation_year?: number;
  gpa?: number;
  statement?: string;
}

export interface Inquiry {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface GalleryImage {
  id: string;
  title: string;
  category: 'campus' | 'classroom' | 'activities';
  image_url: string;
  description: string;
  display_order: number;
  is_active: boolean;
  created_at: string;
}

export const api = {
  programs: {
    async getAll(): Promise<Program[]> {
      try {
        const response = await fetch(`${API_BASE_URL}/programs`, { headers });
        if (!response.ok) throw new Error('Failed to fetch programs');
        return await response.json();
      } catch (error) {
        console.error('Error fetching programs:', error);
        return getSamplePrograms();
      }
    }
  },

  newsEvents: {
    async getAll(type?: 'announcement' | 'event' | 'update'): Promise<NewsEvent[]> {
      try {
        const url = type
          ? `${API_BASE_URL}/news-events?type=${type}`
          : `${API_BASE_URL}/news-events`;
        const response = await fetch(url, { headers });
        if (!response.ok) throw new Error('Failed to fetch news and events');
        return await response.json();
      } catch (error) {
        console.error('Error fetching news and events:', error);
        return getSampleNewsEvents();
      }
    }
  },

  applications: {
    async submit(application: Application): Promise<{ success: boolean; data?: any; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/applications`, {
          method: 'POST',
          headers,
          body: JSON.stringify(application),
        });

        if (!response.ok) throw new Error('Failed to submit application');
        return await response.json();
      } catch (error) {
        console.error('Error submitting application:', error);
        return { success: false, error: 'Failed to submit application' };
      }
    }
  },

  inquiries: {
    async submit(inquiry: Inquiry): Promise<{ success: boolean; data?: any; error?: string }> {
      try {
        const response = await fetch(`${API_BASE_URL}/inquiries`, {
          method: 'POST',
          headers,
          body: JSON.stringify(inquiry),
        });

        if (!response.ok) throw new Error('Failed to submit inquiry');
        return await response.json();
      } catch (error) {
        console.error('Error submitting inquiry:', error);
        return { success: false, error: 'Failed to submit inquiry' };
      }
    }
  },

  gallery: {
    async getAll(category?: 'campus' | 'classroom' | 'activities'): Promise<GalleryImage[]> {
      try {
        const url = category
          ? `${API_BASE_URL}/gallery?category=${category}`
          : `${API_BASE_URL}/gallery`;
        const response = await fetch(url, { headers });
        if (!response.ok) throw new Error('Failed to fetch gallery images');
        return await response.json();
      } catch (error) {
        console.error('Error fetching gallery images:', error);
        return getSampleGalleryImages();
      }
    }
  }
};

function getSamplePrograms(): Program[] {
  return [
    {
      id: '1',
      icon: '💻',
      title: 'Software Development',
      duration: '2 Years | Full-Time',
      description: 'Master modern programming languages, software architecture, and development methodologies. Learn to build scalable applications from concept to deployment.',
      full_description: 'Our comprehensive Software Development program equips students with the skills needed to excel in the modern tech industry.',
      highlights: ['Full-stack development', 'Database design', 'Version control', 'Agile methodologies'],
      learning_outcomes: ['Design scalable software', 'Work with modern languages', 'Develop full-stack apps'],
      careers: ['Software Engineer', 'Full-Stack Developer', 'DevOps Engineer'],
      prerequisites: 'High school diploma or equivalent',
      tuition: '$15,000 per year',
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
  ];
}

function getSampleNewsEvents(): NewsEvent[] {
  return [
    {
      id: '1',
      title: 'Fall 2025 Registration Now Open',
      type: 'announcement',
      badge: 'Important',
      description: 'Registration for Fall 2025 semester is now open.',
      publish_date: new Date().toISOString(),
      is_published: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }
  ];
}

function getSampleGalleryImages(): GalleryImage[] {
  return [
    {
      id: '1',
      title: 'Campus Building',
      category: 'campus',
      image_url: 'https://images.pexels.com/photos/1438072/pexels-photo-1438072.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Main campus building',
      display_order: 1,
      is_active: true,
      created_at: new Date().toISOString(),
    }
  ];
}
