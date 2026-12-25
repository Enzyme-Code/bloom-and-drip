<script setup lang="ts">
const { activeDialog, finish } = useDialog()

const input = ref('')
const inputEl = ref<HTMLInputElement>()
const confirmBtn = ref<HTMLButtonElement>()

const isOpen = computed(() => activeDialog.value !== null)
useScrollLock(isOpen)

watch(activeDialog, async (dialog) => {
  if (!dialog) return
  input.value = dialog.defaultValue
  await nextTick()
  if (dialog.kind === 'prompt') {
    inputEl.value?.focus()
    inputEl.value?.select()
  } else {
    confirmBtn.value?.focus()
  }
})

function cancel() {
  if (!activeDialog.value) return
  finish(activeDialog.value.kind === 'confirm' ? false : null)
}

function submit() {
  const dialog = activeDialog.value
  if (!dialog) return
  if (dialog.kind === 'confirm') finish(true)
  else finish(input.value)
}

function onKey(e: KeyboardEvent) {
  if (!activeDialog.value) return
  if (e.key === 'Escape') {
    e.stopPropagation()
    e.preventDefault()
    cancel()
  }
}

onMounted(() => document.addEventListener('keydown', onKey, true))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey, true))
</script>

<template>
  <Teleport to="body">
    <div
      v-if="activeDialog"
      class="fixed inset-0 z-[80] flex items-center justify-center bg-primary/50 p-4"
      @click.self="cancel"
    >
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="app-dialog-title"
        class="w-full max-w-sm rounded-xl bg-surface shadow-xl border border-outline-variant/40 overflow-hidden"
        @submit.prevent="submit"
      >
        <div class="p-5 flex flex-col gap-3">
          <h2 id="app-dialog-title" class="font-serif text-headline-sm text-primary">{{ activeDialog.title }}</h2>
          <p v-if="activeDialog.message" class="text-body-sm text-on-surface-variant leading-relaxed">{{ activeDialog.message }}</p>
          <input
            v-if="activeDialog.kind === 'prompt'"
            ref="inputEl"
            v-model="input"
            :placeholder="activeDialog.placeholder"
            :maxlength="activeDialog.maxLength"
            class="w-full px-3 py-2 rounded-lg bg-surface-container text-on-surface text-[16px] md:text-body-md placeholder:text-outline/70 focus:outline-none focus:ring-1 focus:ring-secondary"
          >
        </div>
        <div class="flex justify-end gap-2 px-5 py-3 bg-surface-container-low border-t border-outline-variant/40">
          <button
            type="button"
            class="px-4 py-2 rounded-lg text-label-md text-on-surface-variant hover:bg-surface-container-high transition-colors"
            @click="cancel"
          >
            {{ activeDialog.cancelText }}
          </button>
          <button
            ref="confirmBtn"
            type="submit"
            class="px-4 py-2 rounded-lg text-label-md transition-colors shadow-sm"
            :class="activeDialog.danger
              ? 'bg-error text-white hover:bg-error/90'
              : 'bg-primary text-on-primary hover:bg-primary-container'"
          >
            {{ activeDialog.confirmText }}
          </button>
        </div>
      </form>
    </div>
  </Teleport>
</template>
