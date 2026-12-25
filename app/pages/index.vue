<script setup lang="ts">
useHead({ title: '新增沖煮紀錄 — Bloom & Drip' })

const { logMode, overall, notes, flavors, tags, photos } = useBrewSession()
const { status } = useBrewTimer()
const isDesktop = useIsDesktop()

const hasUnsavedWork = computed(() =>
  (logMode.value === 'full' && status.value !== 'idle')
  || overall.value > 0
  || !!notes.value.trim()
  || flavors.value.length > 0
  || tags.value.length > 0
  || photos.value.length > 0
)

function onBeforeUnload(e: BeforeUnloadEvent) {
  if (!hasUnsavedWork.value) return
  e.preventDefault()
  e.returnValue = ''
}

onMounted(() => window.addEventListener('beforeunload', onBeforeUnload))
onBeforeUnmount(() => window.removeEventListener('beforeunload', onBeforeUnload))
</script>

<template>
  <div class="flex flex-col w-full pb-24 md:pb-0">
    <BrewPageHeader />
    <BrewBeanProfile />

    <div class="w-full px-margin-mobile md:px-margin pb-space-xl md:pb-space-lg grid grid-cols-1 lg:grid-cols-12 gap-space-md md:gap-gutter">
      <div class="lg:col-span-7 min-w-0 flex flex-col gap-space-md md:gap-space-lg">
        <BrewLogMode />
        <template v-if="logMode === 'full'">
          <BrewRatioCalculator />
          <BrewMethodCard />
          <BrewConsole v-if="isDesktop" />
          <BrewConsoleCompact v-else />
        </template>
      </div>

      <div class="lg:col-span-5 min-w-0 flex flex-col gap-space-lg">
        <!-- On desktop the sensory panel stretches so both columns end level (its notes box absorbs the difference) -->
        <BrewPhotoSnapshot v-if="isDesktop" />
        <BrewSensoryPanel class="lg:flex-1" />
      </div>
    </div>

    <BrewSaveBar />
  </div>
</template>
