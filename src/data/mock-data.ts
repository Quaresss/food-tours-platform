import type { Tour, User, Booking, Review, Favorite } from '@/types'

const img = (w: number, h: number, text: string, bg = 'A8543A') =>
  `https://placehold.co/${w}x${h}/${bg}/FAF8F5?text=${encodeURIComponent(text)}`

export const MOCK_USERS: User[] = [
  { id: 'user-1', email: 'tourist@example.com', name: 'Анна Петрова', role: 'tourist', createdAt: new Date('2024-01-15') },
  { id: 'user-2', email: 'organizer@example.com', name: 'Иван Сидоров', role: 'organizer', createdAt: new Date('2023-06-10') },
]

export const MOCK_TOURS: Tour[] = [
  {
    id: 'tour-1',
    organizerId: 'user-2',
    title: 'Гастротур по Арбату',
    description: 'Познайте аутентичную московскую кухню в старейших заведениях Арбата. От блинчиков до пельменей — вкусы настоящей России.',
    city: 'Москва',
    stops: [
      { id: 'stop-1', name: 'Кафе Пушкин', description: 'Классическая русская кухня', address: 'Тверской бульвар, 26А', cuisine: 'russian', image: img(800, 600, 'Борщ'), lat: 55.7619, lng: 37.6014 },
      { id: 'stop-2', name: 'Вареничная №1', description: 'Домашние вареники и пельмени', address: 'ул. Арбат, 29', cuisine: 'russian', image: img(800, 600, 'Пельмени'), lat: 55.7522, lng: 37.5897 },
      { id: 'stop-3', name: 'Блинная на Арбате', description: 'Традиционные блины с начинками', address: 'ул. Арбат, 12', cuisine: 'russian', image: img(800, 600, 'Блины'), lat: 55.7497, lng: 37.5914 },
    ],
    duration: 3,
    price: 3500,
    maxGuests: 12,
    minGuests: 4,
    status: 'active',
    cuisine: ['russian'],
    highlights: ['8+ блюд русской кухни', '4 исторических заведения', 'Истории московской гастрономии', 'Небольшие группы до 12 человек'],
    included: ['Все блюда и напитки', 'Экскурсовод', 'Пешая прогулка по Арбату', 'Рецепты блюд'],
    images: [img(1200, 800, 'Москва'), img(1200, 800, 'Русская кухня', '8B3A3A'), img(1200, 800, 'Арбат', '7A8450')],
    slots: [
      { id: 'slot-1', date: '2026-03-25', time: '10:00', availableSeats: 12, reservedSeats: 0, bookedSeats: 8 },
      { id: 'slot-2', date: '2026-03-25', time: '18:00', availableSeats: 12, reservedSeats: 0, bookedSeats: 2 },
      { id: 'slot-3', date: '2026-03-26', time: '10:00', availableSeats: 12, reservedSeats: 0, bookedSeats: 10 },
    ],
    createdAt: new Date('2024-01-10'),
    rating: 4.9,
    reviewCount: 47,
  },
  {
    id: 'tour-2',
    organizerId: 'user-2',
    title: 'Петербургские тайны',
    description: 'Открывайте секреты кулинарного Петербурга: от дворцовой кухни до уличной еды. Невский проспект, Дворцовая набережная и скрытые дворики.',
    city: 'Санкт-Петербург',
    stops: [
      { id: 'stop-1', name: 'Литературное кафе', description: 'Историческое кафе', address: 'Невский проспект, 18', cuisine: 'european', image: img(800, 600, 'Пирожное'), lat: 59.9343, lng: 30.3351 },
      { id: 'stop-2', name: 'Пышечная', description: 'Классические пышки', address: 'ул. Большая Конюшенная, 25', cuisine: 'bakery', image: img(800, 600, 'Пышки'), lat: 59.9343, lng: 30.3221 },
      { id: 'stop-3', name: 'Севкабель', description: 'Крафт и уличная еда', address: 'Кожевенная линия, 40', cuisine: 'street_food', image: img(800, 600, 'Street Food'), lat: 59.9278, lng: 30.2578 },
    ],
    duration: 2.5,
    price: 2800,
    maxGuests: 10,
    minGuests: 3,
    status: 'active',
    cuisine: ['european', 'bakery', 'street_food'],
    highlights: ['Секреты Невского проспекта', '6 разных кухонь', 'Местные гиды', 'Скрытые места'],
    included: ['Все дегустации', 'Гид', 'Пешая прогулка', 'Истории города'],
    images: [img(1200, 800, 'Петербург'), img(1200, 800, 'Невский', '4A6FA5'), img(1200, 800, 'Кухня', '5B7C99')],
    slots: [
      { id: 'slot-5', date: '2026-03-24', time: '11:00', availableSeats: 10, reservedSeats: 0, bookedSeats: 6 },
      { id: 'slot-6', date: '2026-03-27', time: '11:00', availableSeats: 10, reservedSeats: 0, bookedSeats: 10 },
    ],
    createdAt: new Date('2024-02-05'),
    rating: 4.7,
    reviewCount: 32,
  },
  {
    id: 'tour-3',
    organizerId: 'user-2',
    title: 'Казанская кухня: от эчпочмака до чак-чака',
    description: 'Татарская кухня в её лучшем виде. Чак-чак, эчпочмак, губадия — блюда, которые делают Казань гастрономической столицей Поволжья.',
    city: 'Казань',
    stops: [
      { id: 'stop-1', name: 'Дом чая', description: 'Традиционный чай и чак-чак', address: 'ул. Баумана, 58', cuisine: 'local', image: img(800, 600, 'Чак-чак'), lat: 55.7887, lng: 49.1221 },
      { id: 'stop-2', name: 'Татарская слобода', description: 'Эчпочмак и губадия', address: 'ул. Каюма Насыри, 38', cuisine: 'local', image: img(800, 600, 'Эчпочмак'), lat: 55.7821, lng: 49.1156 },
      { id: 'stop-3', name: 'Блинная на Баумана', description: 'Блины с татарскими начинками', address: 'ул. Баумана, 72', cuisine: 'russian', image: img(800, 600, 'Блины'), lat: 55.7895, lng: 49.1245 },
    ],
    duration: 3,
    price: 2200,
    maxGuests: 8,
    minGuests: 4,
    status: 'active',
    cuisine: ['local'],
    highlights: ['Татарская кухня', 'Дегустация чак-чака', 'История Казани', 'Небольшие группы'],
    included: ['Все блюда', 'Гид', 'Пешая прогулка', 'Рецепты'],
    images: [img(1200, 800, 'Казань'), img(1200, 800, 'Татарская кухня', '2D2D2D')],
    slots: [
      { id: 'slot-7', date: '2026-03-23', time: '12:00', availableSeats: 8, reservedSeats: 0, bookedSeats: 5 },
      { id: 'slot-8', date: '2026-03-26', time: '12:00', availableSeats: 8, reservedSeats: 0, bookedSeats: 2 },
    ],
    createdAt: new Date('2024-01-20'),
    rating: 5.0,
    reviewCount: 18,
  },
  {
    id: 'tour-4',
    organizerId: 'user-2',
    title: 'Грузинская кухня в Сочи',
    description: 'Хачапури, хинкали, сациви — лучшие блюда Кавказа на берегу Чёрного моря. Аутентичные рестораны и местные секреты.',
    city: 'Сочи',
    stops: [
      { id: 'stop-1', name: 'Махачкала', description: 'Хинкали и хачапури', address: 'ул. Навагинская, 16', cuisine: 'georgian', image: img(800, 600, 'Хинкали'), lat: 43.5855, lng: 39.7231 },
      { id: 'stop-2', name: 'Кавказский дворик', description: 'Шашлык и сациви', address: 'ул. Воровского, 28', cuisine: 'caucasian', image: img(800, 600, 'Шашлык'), lat: 43.5879, lng: 39.7289 },
      { id: 'stop-3', name: 'Аджика', description: 'Аджика и домашние вина', address: 'Курортный проспект, 92', cuisine: 'georgian', image: img(800, 600, 'Вино'), lat: 43.5821, lng: 39.7156 },
    ],
    duration: 3,
    price: 3200,
    maxGuests: 15,
    minGuests: 5,
    status: 'active',
    cuisine: ['georgian', 'caucasian'],
    highlights: ['3 грузинских ресторана', '10+ блюд', 'Вино и чача', 'Прогулка по набережной'],
    included: ['Все блюда и напитки', 'Гид', 'История Кавказа', 'Дегустация вин'],
    images: [img(1200, 800, 'Сочи'), img(1200, 800, 'Грузинская кухня', '7A8450')],
    slots: [
      { id: 'slot-9', date: '2026-03-22', time: '17:30', availableSeats: 15, reservedSeats: 0, bookedSeats: 12 },
      { id: 'slot-10', date: '2026-03-25', time: '17:30', availableSeats: 15, reservedSeats: 0, bookedSeats: 4 },
    ],
    createdAt: new Date('2024-02-12'),
    rating: 4.8,
    reviewCount: 55,
  },
  {
    id: 'tour-5',
    organizerId: 'user-2',
    title: 'Екатеринбург: от пельменей до уральской кухни',
    description: 'Уральская кухня — пельмени, пироги, оленина. Узнайте, как едят на Урале, и попробуйте блюда, которые делают Екатеринбург особенным.',
    city: 'Екатеринбург',
    stops: [
      { id: 'stop-1', name: 'Пельменная', description: 'Пельмени по-уральски', address: 'ул. Ленина, 52', cuisine: 'russian', image: img(800, 600, 'Пельмени'), lat: 56.8389, lng: 60.6057 },
      { id: 'stop-2', name: 'Дом чая', description: 'Уральская выпечка', address: 'ул. 8 Марта, 8', cuisine: 'bakery', image: img(800, 600, 'Пироги'), lat: 56.8389, lng: 60.6123 },
      { id: 'stop-3', name: 'Сибирская корона', description: 'Оленина и дичь', address: 'ул. Малышева, 36', cuisine: 'russian', image: img(800, 600, 'Оленина'), lat: 56.8389, lng: 60.6057 },
    ],
    duration: 2.5,
    price: 2500,
    maxGuests: 12,
    minGuests: 4,
    status: 'active',
    cuisine: ['russian', 'bakery'],
    highlights: ['Уральская кухня', 'Пельмени', 'История Екатеринбурга', 'Местные гиды'],
    included: ['Все блюда', 'Гид', 'Пешая прогулка', 'Рецепты'],
    images: [img(1200, 800, 'Екатеринбург'), img(1200, 800, 'Уральская кухня', '8B3A3A')],
    slots: [
      { id: 'slot-11', date: '2026-03-21', time: '11:30', availableSeats: 12, reservedSeats: 0, bookedSeats: 9 },
      { id: 'slot-12', date: '2026-03-24', time: '11:30', availableSeats: 12, reservedSeats: 0, bookedSeats: 1 },
    ],
    createdAt: new Date('2024-01-28'),
    rating: 4.6,
    reviewCount: 71,
  },
]

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'booking-1',
    tourId: 'tour-1',
    userId: 'user-1',
    slotId: 'slot-1',
    guestCount: 2,
    totalPrice: 7000,
    status: 'confirmed',
    createdAt: new Date('2026-03-10'),
    confirmedAt: new Date('2026-03-10'),
  },
]

export const MOCK_REVIEWS: Review[] = [
  { id: 'review-1', tourId: 'tour-1', userId: 'user-1', bookingId: 'booking-1', rating: 5, comment: 'Потрясающий тур! Иван отлично знает историю московской кухни. Каждое заведение — открытие. Очень рекомендую!', createdAt: new Date('2026-03-11'), userName: 'Анна Петрова' },
  { id: 'review-2', tourId: 'tour-1', userId: 'user-3', bookingId: 'booking-2', rating: 5, comment: 'Лучший гастротур! Небольшая группа, аутентичные места, столько еды! Пельмени — просто объедение.', createdAt: new Date('2026-03-05'), userName: 'Дмитрий Козлов' },
  { id: 'review-3', tourId: 'tour-2', userId: 'user-4', bookingId: 'booking-3', rating: 4, comment: 'Отлично провели время в Петербурге! Пышки — невероятные. Хотелось бы ещё одну остановку.', createdAt: new Date('2026-03-08'), userName: 'Елена Смирнова' },
]

export const MOCK_FAVORITES: Favorite[] = [
  { userId: 'user-1', tourId: 'tour-2', createdAt: new Date('2026-03-12') },
  { userId: 'user-1', tourId: 'tour-3', createdAt: new Date('2026-03-14') },
]

export const FEATURED_CITIES = [
  { name: 'Москва', country: 'Россия', tourCount: 24, image: 'https://placehold.co/800x800/A8543A/FAF8F5?text=Moscow' },
  { name: 'Санкт-Петербург', country: 'Россия', tourCount: 18, image: 'https://placehold.co/800x800/7A8450/FAF8F5?text=SPb' },
  { name: 'Казань', country: 'Россия', tourCount: 12, image: 'https://placehold.co/800x800/8B3A3A/FAF8F5?text=Kazan' },
  { name: 'Сочи', country: 'Россия', tourCount: 10, image: 'https://placehold.co/800x800/A8543A/FAF8F5?text=Sochi' },
  { name: 'Екатеринбург', country: 'Россия', tourCount: 15, image: 'https://placehold.co/800x800/7A8450/FAF8F5?text=Ekaterinburg' },
  { name: 'Краснодар', country: 'Россия', tourCount: 8, image: 'https://placehold.co/800x800/8B3A3A/FAF8F5?text=Krasnodar' },
]
