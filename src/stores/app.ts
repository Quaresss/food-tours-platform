import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { User, Tour, Booking, Review, Favorite, SearchFilters } from '@/types'
import {
  MOCK_USERS,
  MOCK_TOURS,
  MOCK_BOOKINGS,
  MOCK_REVIEWS,
  MOCK_FAVORITES,
} from '@/data/mock-data'

export const useAppStore = defineStore('app', () => {
  const currentUser = ref<User | null>(null)
  const tours = ref<Tour[]>(MOCK_TOURS)
  const bookings = ref<Booking[]>(MOCK_BOOKINGS)
  const reviews = ref<Review[]>(MOCK_REVIEWS)
  const favorites = ref<Favorite[]>(MOCK_FAVORITES)
  const checkoutState = ref({
    tourId: null as string | null,
    slotId: null as string | null,
    guestCount: 1,
    step: 1,
  })

  // Load user from localStorage
  const savedUser = localStorage.getItem('currentUser')
  if (savedUser) {
    currentUser.value = JSON.parse(savedUser)
  }

  const login = async (email: string, _password: string) => {
    const user = MOCK_USERS.find((u) => u.email === email)
    if (user) {
      currentUser.value = user
      localStorage.setItem('currentUser', JSON.stringify(user))
    } else {
      throw new Error('Invalid credentials')
    }
  }

  const logout = () => {
    currentUser.value = null
    localStorage.removeItem('currentUser')
  }

  const register = async (email: string, _password: string, name: string, role: 'tourist' | 'organizer') => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      name,
      role,
      createdAt: new Date(),
    }
    currentUser.value = newUser
    localStorage.setItem('currentUser', JSON.stringify(newUser))
  }

  const getTourById = (id: string) => tours.value.find((t) => t.id === id)

  const searchTours = (filters: SearchFilters): Tour[] => {
    return tours.value.filter((tour) => {
      if (tour.status !== 'active') return false
      if (filters.city && tour.city.toLowerCase() !== filters.city.toLowerCase()) return false
      if (filters.priceMin !== undefined && tour.price < filters.priceMin) return false
      if (filters.priceMax !== undefined && tour.price > filters.priceMax) return false
      if (filters.durationMin !== undefined && tour.duration < filters.durationMin) return false
      if (filters.durationMax !== undefined && tour.duration > filters.durationMax) return false
      if (filters.cuisine?.length && !tour.cuisine.some((c) => filters.cuisine?.includes(c))) return false
      if (filters.minRating !== undefined && tour.rating && tour.rating < filters.minRating) return false
      return true
    })
  }

  const createBooking = (booking: Omit<Booking, 'id' | 'createdAt'>) => {
    const newBooking: Booking = {
      ...booking,
      id: `booking-${Date.now()}`,
      createdAt: new Date(),
    }
    bookings.value.push(newBooking)
    tours.value = tours.value.map((tour) => {
      if (tour.id === booking.tourId) {
        return {
          ...tour,
          slots: tour.slots.map((slot) =>
            slot.id === booking.slotId
              ? { ...slot, bookedSeats: slot.bookedSeats + booking.guestCount }
              : slot
          ),
        }
      }
      return tour
    })
  }

  const createReview = (review: Omit<Review, 'id' | 'createdAt'>) => {
    const newReview: Review = {
      ...review,
      id: `review-${Date.now()}`,
      createdAt: new Date(),
    }
    reviews.value.push(newReview)
    const tourReviews = [...reviews.value.filter((r) => r.tourId === review.tourId)]
    const avgRating = tourReviews.reduce((sum, r) => sum + r.rating, 0) / tourReviews.length
    tours.value = tours.value.map((t) =>
      t.id === review.tourId ? { ...t, rating: avgRating, reviewCount: tourReviews.length } : t
    )
  }

  const cancelBooking = (id: string) => {
    const booking = bookings.value.find((b) => b.id === id)
    if (!booking) return
    bookings.value = bookings.value.map((b) =>
      b.id === id ? { ...b, status: 'cancelled' as const, cancelledAt: new Date() } : b
    )
    tours.value = tours.value.map((tour) => {
      if (tour.id === booking.tourId) {
        return {
          ...tour,
          slots: tour.slots.map((slot) =>
            slot.id === booking.slotId
              ? { ...slot, bookedSeats: Math.max(0, slot.bookedSeats - booking.guestCount) }
              : slot
          ),
        }
      }
      return tour
    })
  }

  const getUserBookings = (userId: string) => bookings.value.filter((b) => b.userId === userId)
  const getTourReviews = (tourId: string) => reviews.value.filter((r) => r.tourId === tourId)

  const isFavorite = (userId: string, tourId: string) =>
    favorites.value.some((f) => f.userId === userId && f.tourId === tourId)

  const toggleFavorite = (userId: string, tourId: string) => {
    const existing = favorites.value.find((f) => f.userId === userId && f.tourId === tourId)
    if (existing) {
      favorites.value = favorites.value.filter((f) => !(f.userId === userId && f.tourId === tourId))
    } else {
      favorites.value.push({ userId, tourId, createdAt: new Date() })
    }
  }

  const canUserReview = (userId: string, tourId: string) => {
    const hasCompleted = bookings.value.some(
      (b) => b.userId === userId && b.tourId === tourId && b.status === 'completed'
    )
    const hasReviewed = reviews.value.some((r) => r.userId === userId && r.tourId === tourId)
    return hasCompleted && !hasReviewed
  }

  const setCheckoutState = (state: Partial<typeof checkoutState.value>) => {
    checkoutState.value = { ...checkoutState.value, ...state }
  }

  const clearCheckout = () => {
    checkoutState.value = { tourId: null, slotId: null, guestCount: 1, step: 1 }
  }

  const createTour = (tour: Omit<Tour, 'id' | 'createdAt' | 'rating' | 'reviewCount'>) => {
    const newTour: Tour = {
      ...tour,
      id: `tour-${Date.now()}`,
      createdAt: new Date(),
      rating: undefined,
      reviewCount: 0,
    }
    tours.value.push(newTour)
    return newTour.id
  }

  const updateTour = (id: string, data: Partial<Omit<Tour, 'id' | 'organizerId' | 'createdAt'>>) => {
    const idx = tours.value.findIndex((t) => t.id === id)
    if (idx === -1) return false
    tours.value[idx] = { ...tours.value[idx], ...data }
    return true
  }

  const deleteTour = (id: string) => {
    const idx = tours.value.findIndex((t) => t.id === id)
    if (idx === -1) return false
    tours.value.splice(idx, 1)
    return true
  }

  return {
    currentUser,
    tours,
    bookings,
    reviews,
    favorites,
    checkoutState,
    login,
    logout,
    register,
    getTourById,
    searchTours,
    createBooking,
    createReview,
    cancelBooking,
    getUserBookings,
    getTourReviews,
    isFavorite,
    toggleFavorite,
    canUserReview,
    setCheckoutState,
    clearCheckout,
    createTour,
    updateTour,
    deleteTour,
  }
})
