<template>
  <nav class="navbar">
    <div class="nav-container">
      <router-link to="/" class="nav-logo">
        <span class="logo-text">មជ្ឈមណ្ឌលតិចហ្សូន - TechZone Center</span>
      </router-link>

      <button class="nav-toggle" @click="toggleMenu" :class="{ active: isMenuOpen }">
        <span></span>
        <span></span>
        <span></span>
      </button>

      <ul class="nav-menu" :class="{ active: isMenuOpen }">
        <li class="nav-item">
          <router-link to="/" class="nav-link" @click="closeMenu">Home</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/about" class="nav-link" @click="closeMenu">About Us</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/programs" class="nav-link" @click="closeMenu">Programs</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/admissions" class="nav-link" @click="closeMenu">Admissions</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/news" class="nav-link" @click="closeMenu">News & Events</router-link>
        </li>
        <li class="nav-item">
          <router-link to="/gallery" class="nav-link" @click="closeMenu">Gallery</router-link>
        </li>
      </ul>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const isMenuOpen = ref(false);

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};
</script>

<style scoped>
.navbar {
  background: #ffffff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 72px;
}

.nav-logo {
  text-decoration: none;
  display: flex;
  align-items: center;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  color: #1e40af;
  letter-spacing: -0.5px;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-around;
  width: 28px;
  height: 24px;
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 0;
}

.nav-toggle span {
  width: 28px;
  height: 3px;
  background: #1e40af;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.nav-toggle.active span:nth-child(1) {
  transform: rotate(45deg) translate(8px, 8px);
}

.nav-toggle.active span:nth-child(2) {
  opacity: 0;
}

.nav-toggle.active span:nth-child(3) {
  transform: rotate(-45deg) translate(7px, -7px);
}

.nav-menu {
  display: flex;
  list-style: none;
  gap: 8px;
  margin: 0;
  padding: 0;
}

.nav-item {
  position: relative;
}

.nav-link {
  text-decoration: none;
  color: #374151;
  font-weight: 500;
  font-size: 15px;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.2s ease;
  display: block;
}

.nav-link:hover {
  background: #eff6ff;
  color: #1e40af;
}

.nav-link.router-link-active {
  background: #1e40af;
  color: #ffffff;
}

@media (max-width: 768px) {
  .nav-toggle {
    display: flex;
  }

  .nav-menu {
    position: fixed;
    left: -100%;
    top: 72px;
    flex-direction: column;
    background-color: #ffffff;
    width: 100%;
    text-align: center;
    transition: left 0.3s ease;
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    gap: 0;
    padding: 24px 0;
  }

  .nav-menu.active {
    left: 0;
  }

  .nav-link {
    padding: 16px 24px;
    border-radius: 0;
  }
}
</style>
