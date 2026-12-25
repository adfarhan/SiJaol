<script setup>
import { ref } from 'vue'
import NavbarSection from './components/NavbarSection.vue'
import HeroSection from './components/HeroSection.vue'
import KeunggulanAndProses from './components/KeunggulanAndProses.vue'
import KatalogAndGaleri from './components/KatalogAndGaleri.vue'
import TestimoniFaqCta from './components/TestimoniFaqCta.vue'
import FooterSection from './components/FooterSection.vue'
import OrderModal from './components/OrderModal.vue'
import PartnerModal from './components/PartnerModal.vue'

const isOrderOpen = ref(false)
const selectedGarmentId = ref('kemeja-custom')
const isPartnerOpen = ref(false)

function openOrderModal(garmentId = 'kemeja-custom') {
  selectedGarmentId.value = garmentId
  isOrderOpen.value = true
}
</script>

<template>
  <div class="min-h-screen flex flex-col bg-[#FAF6EE] text-[#232321]">
    <NavbarSection @open-order="openOrderModal()" />

    <main class="flex-1">
      <HeroSection
        @open-order="openOrderModal()"
        @open-partner="isPartnerOpen = true"
      />

      <KeunggulanAndProses />

      <KatalogAndGaleri @select-garment="openOrderModal" />

      <TestimoniFaqCta
        @open-order="openOrderModal()"
        @open-partner="isPartnerOpen = true"
      />
    </main>

    <FooterSection @open-partner="isPartnerOpen = true" />

    <OrderModal
      :is-open="isOrderOpen"
      :initial-garment-id="selectedGarmentId"
      @close="isOrderOpen = false"
    />

    <PartnerModal
      :is-open="isPartnerOpen"
      @close="isPartnerOpen = false"
    />
  </div>
</template>
