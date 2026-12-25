<script setup>
defineProps({
  name: {
    type: String,
    required: true,
  },
  sizeClass: {
    type: String,
    default: 'w-6 h-6',
  },
})
</script>

<template>
  <!-- Jarum & benang -->
  <svg
    v-if="name === 'needle'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M19.5 4.5L5.5 18.5L4 20l1.5-1.5" />
    <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L17 9l-3-3 2.5-2.5z" />
    <path d="M17.5 6.5c-4 1-6.5 4.5-4.5 7.5 1.8 2.7-1.5 5.5-5 5.5" stroke-dasharray="2.5 2.5" />
  </svg>

  <!-- Gunting penjahit -->
  <svg
    v-else-if="name === 'scissors'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="6" cy="6" r="2.75" />
    <circle cx="6" cy="18" r="2.75" />
    <path d="M8.4 7.8L20 17" />
    <path d="M8.4 16.2L20 7" />
    <circle cx="12.5" cy="12" r="0.8" fill="currentColor" stroke="none" />
  </svg>

  <!-- Pita ukur -->
  <svg
    v-else-if="name === 'tape'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <circle cx="9.5" cy="10.5" r="6" />
    <circle cx="9.5" cy="10.5" r="2" />
    <path d="M9.5 16.5H20a1.5 1.5 0 0 0 1.5-1.5v-1.5A1.5 1.5 0 0 0 20 12h-4.8" />
    <path d="M14 16.5v-1.8M17 16.5v-1.8" />
  </svg>

  <!-- Gulungan benang -->
  <svg
    v-else-if="name === 'spool'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="6" y="3.5" width="12" height="3" rx="1" />
    <rect x="6" y="17.5" width="12" height="3" rx="1" />
    <path d="M7.5 6.5v11M16.5 6.5v11" />
    <path d="M7.5 9.5l9 1.5M7.5 12.5l9 1.5M7.5 15.5l6.5 1" />
    <path d="M16.5 14c2.2 0 3.5 1.2 3.5 3.5" stroke-dasharray="2 2" />
  </svg>

  <!-- Pola kain / kertas pola -->
  <svg
    v-else-if="name === 'pattern'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M5 4h9l5 5v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z" />
    <path d="M14 4v5h5" />
    <path d="M8 10c1.5 2 6.5 2 8 0" stroke-dasharray="2 2" />
    <path d="M8 16h8" stroke-dasharray="2 2" />
  </svg>

  <!-- Perisai jahitan terverifikasi -->
  <svg
    v-else-if="name === 'shield-stitch'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.65"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3z" />
    <path d="M9 12.2l2 2 4-4.2" />
  </svg>

  <!-- Instagram line-art -->
  <svg
    v-else-if="name === 'instagram'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="3.8" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>

  <!-- WhatsApp line-art -->
  <svg
    v-else-if="name === 'whatsapp'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M12 3.5a8.5 8.5 0 0 0-7.3 12.9L3.5 20.5l4.3-1.1A8.5 8.5 0 1 0 12 3.5z" />
    <path d="M9.3 9.2c.2-.4.4-.4.7-.4h.6c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .5-.1.6l-.5.6c.6 1 1.4 1.8 2.4 2.4l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.6c0 .3 0 .5-.4.7-.5.3-1.5.5-2.8-.1-1.6-.7-3.4-2.5-4.1-4.1-.6-1.3-.4-2.3-.1-2.8z" />
  </svg>

  <!-- TikTok line-art -->
  <svg
    v-else-if="name === 'tiktok'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5c.3 0 .7 0 1 .1" />
    <path d="M14 4c.8 2.5 2.7 4 5 4.2" />
  </svg>

  <!-- Mail line-art -->
  <svg
    v-else-if="name === 'mail'"
    :class="sizeClass"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
    <path d="M4.5 7l7.5 5.5L19.5 7" />
  </svg>
</template>
