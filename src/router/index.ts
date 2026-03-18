import { createRouter, createWebHistory } from 'vue-router'
import RootLayout from '@/layouts/RootLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: RootLayout,
      children: [
        { path: '', component: () => import('@/views/Homepage.vue') },
        { path: 'catalog', component: () => import('@/views/Catalog.vue') },
        { path: 'tour/:id', component: () => import('@/views/TourDetail.vue') },
        { path: 'cities', component: () => import('@/views/Cities.vue') },
        { path: 'city/:cityName', component: () => import('@/views/CityDetail.vue') },
        { path: 'about', component: () => import('@/views/About.vue') },
        { path: 'how-it-works', component: () => import('@/views/HowItWorks.vue') },
        { path: 'contact', component: () => import('@/views/Contact.vue') },
        { path: 'login', component: () => import('@/views/Login.vue') },
        { path: 'register', component: () => import('@/views/Register.vue') },
        { path: 'dashboard', component: () => import('@/views/tourist/Dashboard.vue') },
        { path: 'my-bookings', component: () => import('@/views/tourist/MyBookings.vue') },
        { path: 'booking/:id', component: () => import('@/views/tourist/BookingDetail.vue') },
        { path: 'favorites', component: () => import('@/views/tourist/Favorites.vue') },
        { path: 'profile', component: () => import('@/views/Profile.vue') },
        { path: 'checkout', component: () => import('@/views/tourist/Checkout.vue') },
        { path: 'organizer/dashboard', component: () => import('@/views/organizer/OrganizerDashboard.vue') },
        { path: 'organizer/my-tours', component: () => import('@/views/organizer/MyTours.vue') },
        { path: 'organizer/tour/create', component: () => import('@/views/organizer/CreateTour.vue') },
        { path: 'organizer/tour/:id/edit', component: () => import('@/views/organizer/EditTour.vue') },
        { path: 'organizer/tour/:id/analytics', component: () => import('@/views/organizer/TourAnalytics.vue') },
        { path: 'organizer/tour/:id/bookings', component: () => import('@/views/organizer/BookingsManagement.vue') },
        { path: '/:pathMatch(.*)*', component: () => import('@/views/NotFound.vue') },
      ],
    },
  ],
})

export default router
