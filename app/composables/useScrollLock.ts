let lockCount = 0
let savedOverflow = ''

function acquire() {
  if (typeof document === 'undefined') return
  if (lockCount === 0) {
    savedOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
  }
  lockCount++
}

function release() {
  if (typeof document === 'undefined' || lockCount <= 0) return
  lockCount--
  if (lockCount === 0) {
    document.body.style.overflow = savedOverflow
  }
}

/**
 * Reference-counted body scroll lock so nested dialogs (e.g. LogEditor -> PhotoViewer -> AppDialog)
 * can open and close in any order without leaving the page stuck unscrollable.
 */
export function useScrollLock(active?: Ref<boolean>) {
  let held = false

  function sync(shouldLock: boolean) {
    if (shouldLock && !held) {
      held = true
      acquire()
    } else if (!shouldLock && held) {
      held = false
      release()
    }
  }

  if (active) {
    watch(active, sync, { immediate: true })
    onBeforeUnmount(() => sync(false))
  } else {
    onMounted(() => sync(true))
    onBeforeUnmount(() => sync(false))
  }
}
