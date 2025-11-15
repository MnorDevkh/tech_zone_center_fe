import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/Home.vue';
import About from '../views/About.vue';
import Programs from '../views/Programs.vue';
import Admissions from '../views/Admissions.vue';
import News from '../views/News.vue';
import Gallery from '../views/Gallery.vue';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'Home',
      component: Home
    },
    {
      path: '/about',
      name: 'About',
      component: About
    },
    {
      path: '/programs',
      name: 'Programs',
      component: Programs
    },
    {
      path: '/admissions',
      name: 'Admissions',
      component: Admissions
    },
    {
      path: '/news',
      name: 'News',
      component: News
    },
    {
      path: '/gallery',
      name: 'Gallery',
      component: Gallery
    }
  ],
  scrollBehavior() {
    return { top: 0 };
  }
});

export default router;
