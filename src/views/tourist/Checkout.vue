<template>
  <div v-if="!tour || !selectedSlot" class="container mx-auto px-4 py-16 text-center">
    <p class="text-muted-foreground mb-4">No tour selected. Redirecting...</p>
    <RouterLink to="/catalog" class="text-primary hover:underline">Browse tours</RouterLink>
  </div>

  <div v-else class="min-h-screen bg-background py-8">
    <div class="container mx-auto px-4 max-w-5xl">
      <div class="mb-8">
        <div class="flex items-center justify-between relative">
          <div class="absolute top-5 left-0 right-0 h-0.5 bg-border -z-10">
            <div class="h-full bg-primary transition-all duration-300" :style="{ width: `${((cs.step - 1) / (STEPS.length - 1)) * 100}%` }" />
          </div>
          <div v-for="step in STEPS" :key="step.number" class="flex flex-col items-center">
            <div
              class="h-10 w-10 rounded-full flex items-center justify-center border-2 bg-card transition-all"
              :class="{
                'bg-primary border-primary text-primary-foreground': cs.step > step.number,
                'border-primary text-primary scale-110': cs.step === step.number,
                'border-border text-muted-foreground': cs.step < step.number,
              }"
            >
<Icon v-if="cs.step > step.number" icon="ph:check" class="h-5 w-5" />
                    <Icon v-else :icon="step.icon" class="h-5 w-5" />
            </div>
            <span class="text-xs mt-2 hidden md:block" :class="(cs.step === step.number || cs.step > step.number) ? 'text-foreground font-medium' : 'text-muted-foreground'">
              {{ $t(step.titleKey) }}
            </span>
          </div>
        </div>
      </div>

      <div class="grid lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2">
          <div class="bg-card rounded-lg border p-6 md:p-8">
            <!-- Step 1 -->
            <div v-if="cs.step === 1">
              <h2 class="text-2xl font-bold mb-6">Confirm Your Time Slot</h2>
              <div class="bg-muted/50 rounded-lg p-6 mb-6">
                <div class="flex items-start gap-4">
                  <div class="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Icon icon="ph:calendar" class="h-6 w-6 text-primary" />
                  </div>
                  <div class="flex-1">
                    <h3 class="font-semibold mb-1">{{ format(new Date(selectedSlot.date), 'EEEE, MMMM d, yyyy') }}</h3>
                    <div class="flex items-center gap-2 text-muted-foreground">
                      <Icon icon="ph:clock" class="h-4 w-4" />
                      <span>{{ selectedSlot.time }}</span>
                      <span>•</span>
                      <span>{{ tour.duration }} hours</span>
                    </div>
                    <p class="text-sm text-muted-foreground mt-2">{{ availableSeats }} {{ availableSeats === 1 ? 'seat' : 'seats' }} remaining</p>
                  </div>
                </div>
              </div>
              <div class="flex gap-3 mt-8">
                <button class="px-4 py-2 border rounded-md" @click="handleBack">Back</button>
                <button class="flex-1 py-2 rounded-md bg-primary text-primary-foreground" @click="store.setCheckoutState({ step: 2 })">Continue</button>
              </div>
            </div>

            <!-- Step 2 -->
            <div v-if="cs.step === 2">
              <h2 class="text-2xl font-bold mb-6">How Many Guests?</h2>
              <div class="flex items-center gap-4 mb-6">
                <button class="h-10 w-10 rounded-md border flex items-center justify-center" :disabled="cs.guestCount <= 1" @click="store.setCheckoutState({ guestCount: Math.max(1, cs.guestCount - 1) })">-</button>
                <div class="flex-1 text-center">
                  <div class="text-3xl font-bold">{{ cs.guestCount }}</div>
                  <div class="text-sm text-muted-foreground">{{ cs.guestCount === 1 ? 'guest' : 'guests' }}</div>
                </div>
                <button class="h-10 w-10 rounded-md border flex items-center justify-center" :disabled="cs.guestCount >= Math.min(availableSeats, tour.maxGuests)" @click="store.setCheckoutState({ guestCount: Math.min(availableSeats, tour.maxGuests, cs.guestCount + 1) })">+</button>
              </div>
              <div class="flex gap-3 mt-8">
                <button class="px-4 py-2 border rounded-md" @click="handleBack">Back</button>
                <button class="flex-1 py-2 rounded-md bg-primary text-primary-foreground" @click="store.setCheckoutState({ step: 3 })">Continue</button>
              </div>
            </div>

            <!-- Step 3 -->
            <div v-if="cs.step === 3">
              <h2 class="text-2xl font-bold mb-6">Payment Details</h2>
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium mb-2">Cardholder Name</label>
                  <input v-model="cardName" type="text" placeholder="John Doe" class="w-full px-3 py-2 rounded-md border border-border" />
                </div>
                <div>
                  <label class="block text-sm font-medium mb-2">Card Number</label>
                  <input v-model="cardNumber" type="text" placeholder="1234 5678 9012 3456" maxlength="19" class="w-full px-3 py-2 rounded-md border border-border" />
                </div>
                <div class="grid grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium mb-2">Expiry</label>
                    <input v-model="expiryDate" type="text" placeholder="MM/YY" maxlength="5" class="w-full px-3 py-2 rounded-md border border-border" />
                  </div>
                  <div>
                    <label class="block text-sm font-medium mb-2">CVV</label>
                    <input v-model="cvv" type="text" placeholder="123" maxlength="4" class="w-full px-3 py-2 rounded-md border border-border" />
                  </div>
                </div>
              </div>
              <div class="flex gap-3 mt-8">
                <button class="px-4 py-2 border rounded-md" :disabled="isProcessing" @click="handleBack">Back</button>
                <button class="flex-1 py-2 rounded-md bg-primary text-primary-foreground disabled:opacity-50" :disabled="isProcessing" @click="handlePayment">
                  {{ isProcessing ? $t('checkout.processing') : $t('checkout.pay', { n: totalPrice.toLocaleString('ru-RU') }) }}
                </button>
              </div>
            </div>

            <!-- Step 4 -->
            <div v-if="cs.step === 4" class="text-center py-8">
<div class="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                    <Icon icon="ph:check" class="h-8 w-8 text-green-600" />
              </div>
              <h2 class="text-2xl font-bold mb-3">Booking Confirmed!</h2>
              <p class="text-muted-foreground mb-8">Your food tour has been successfully booked. Check your email for confirmation details.</p>
              <div class="bg-muted/50 rounded-lg p-6 text-left mb-8">
                <h3 class="font-semibold mb-4">Booking Summary</h3>
                <div class="space-y-3 text-sm">
                  <div class="flex justify-between">
                    <span class="text-muted-foreground">Tour:</span>
                    <span class="font-medium">{{ tour.title }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-muted-foreground">Date:</span>
                    <span class="font-medium">{{ format(new Date(selectedSlot.date), 'MMM d, yyyy') }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-muted-foreground">Time:</span>
                    <span class="font-medium">{{ selectedSlot.time }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="text-muted-foreground">Guests:</span>
                    <span class="font-medium">{{ cs.guestCount }}</span>
                  </div>
                  <div class="flex justify-between pt-3 border-t">
                    <span class="text-muted-foreground">Total Paid:</span>
                    <span class="font-bold text-lg">{{ totalPrice.toLocaleString('ru-RU') }} ₽</span>
                  </div>
                </div>
              </div>
              <RouterLink to="/my-bookings" class="block w-full py-3 rounded-md bg-primary text-primary-foreground text-center font-medium" @click="store.clearCheckout()">View My Bookings</RouterLink>
            </div>
          </div>
        </div>

        <div class="lg:col-span-1">
          <div class="bg-card rounded-lg border p-6 sticky top-24">
            <h3 class="font-semibold mb-4">Order Summary</h3>
            <img :src="tour.images[0]" :alt="tour.title" class="w-full h-32 object-cover rounded-lg mb-3" />
            <h4 class="font-medium mb-1">{{ tour.title }}</h4>
            <p class="text-sm text-muted-foreground mb-4">{{ tour.city }}</p>
            <div class="space-y-2 text-sm">
              <div class="flex justify-between">
                <span class="text-muted-foreground">Date:</span>
                <span>{{ format(new Date(selectedSlot.date), 'MMM d, yyyy') }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Time:</span>
                <span>{{ selectedSlot.time }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Guests:</span>
                <span>{{ cs.guestCount }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-muted-foreground">Price per person:</span>
                <span>{{ tour.price.toLocaleString('ru-RU') }} ₽</span>
              </div>
              <div class="flex justify-between font-semibold text-lg pt-6 border-t">
                <span>Total:</span>
                <span>{{ totalPrice.toLocaleString('ru-RU') }} ₽</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { format } from 'date-fns'
import { Icon } from '@iconify/vue'
import { useAppStore } from '@/stores/app'

const router = useRouter()
const store = useAppStore()

const cardNumber = ref('')
const cardName = ref('')
const expiryDate = ref('')
const cvv = ref('')
const isProcessing = ref(false)

const STEPS = [
  { number: 1, titleKey: 'checkout.selectSlot', icon: 'ph:calendar' },
  { number: 2, titleKey: 'checkout.guests', icon: 'ph:users' },
  { number: 3, titleKey: 'checkout.payment', icon: 'ph:credit-card' },
  { number: 4, titleKey: 'checkout.confirmation', icon: 'ph:check' },
]

const cs = computed(() => store.checkoutState)
const tour = computed(() => store.getTourById(cs.value.tourId || ''))
const selectedSlot = computed(() => tour.value?.slots.find((s) => s.id === cs.value.slotId))
const availableSeats = computed(() => (selectedSlot.value ? selectedSlot.value.availableSeats - selectedSlot.value.bookedSeats : 0))
const totalPrice = computed(() => (tour.value ? tour.value.price * cs.value.guestCount : 0))

watch(() => [cs.value.tourId, cs.value.slotId], () => {
  if (!cs.value.tourId || !cs.value.slotId) {
    router.push('/catalog')
  }
}, { immediate: true })

const handleBack = () => {
  if (cs.value.step > 1) {
    store.setCheckoutState({ step: cs.value.step - 1 })
  } else {
    router.push(`/tour/${tour.value?.id}`)
  }
}

const handlePayment = async () => {
  if (!cardNumber.value || !cardName.value || !expiryDate.value || !cvv.value) return
  isProcessing.value = true
  setTimeout(() => {
    store.createBooking({
      tourId: tour.value!.id,
      userId: store.currentUser!.id,
      slotId: selectedSlot.value!.id,
      guestCount: cs.value.guestCount,
      totalPrice: totalPrice.value,
      status: 'confirmed',
      confirmedAt: new Date(),
      paymentIntentId: `pi_${Date.now()}`,
    })
    isProcessing.value = false
    store.setCheckoutState({ step: 4 })
  }, 2000)
}
</script>
