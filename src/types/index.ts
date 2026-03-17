export type TourStatus = 'draft' | 'active' | 'archived'
export type BookingStatus = 'pending_payment' | 'confirmed' | 'completed' | 'cancelled'
export type UserRole = 'tourist' | 'organizer'
export type CuisineType =
  | 'russian'
  | 'european'
  | 'caucasian'
  | 'georgian'
  | 'uzbek'
  | 'asian'
  | 'street_food'
  | 'bakery'
  | 'seafood'
  | 'fusion'
  | 'local'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  phone?: string
  createdAt: Date
}

export interface Restaurant {
  id: string
  name: string
  description: string
  address: string
  cuisine: CuisineType
  image?: string
  lat?: number
  lng?: number
}

export interface TimeSlot {
  id: string
  date: string
  time: string
  availableSeats: number
  reservedSeats: number
  bookedSeats: number
}

export interface Tour {
  id: string
  organizerId: string
  title: string
  description: string
  city: string
  stops: Restaurant[]
  duration: number
  price: number
  maxGuests: number
  minGuests: number
  status: TourStatus
  cuisine: CuisineType[]
  highlights: string[]
  included: string[]
  images: string[]
  slots: TimeSlot[]
  createdAt: Date
  rating?: number
  reviewCount?: number
}

export interface Booking {
  id: string
  tourId: string
  userId: string
  slotId: string
  guestCount: number
  totalPrice: number
  status: BookingStatus
  paymentIntentId?: string
  createdAt: Date
  confirmedAt?: Date
  completedAt?: Date
  cancelledAt?: Date
  refundAmount?: number
}

export interface Review {
  id: string
  tourId: string
  userId: string
  bookingId: string
  rating: number
  comment: string
  createdAt: Date
  userName: string
  userAvatar?: string
}

export interface Favorite {
  userId: string
  tourId: string
  createdAt: Date
}

export interface SearchFilters {
  city?: string
  dateFrom?: string
  dateTo?: string
  priceMin?: number
  priceMax?: number
  durationMin?: number
  durationMax?: number
  cuisine?: CuisineType[]
  minRating?: number
}

export interface SortOption {
  value: 'price_asc' | 'price_desc' | 'duration_asc' | 'duration_desc' | 'rating' | 'date'
  label: string
}
