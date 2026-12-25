export interface ConfirmOptions {
  title: string
  message?: string
  confirmText?: string
  cancelText?: string
  danger?: boolean
}

export interface PromptOptions extends ConfirmOptions {
  defaultValue?: string
  placeholder?: string
  maxLength?: number
}

interface ActiveDialog {
  kind: 'confirm' | 'prompt'
  title: string
  message: string
  confirmText: string
  cancelText: string
  danger: boolean
  placeholder: string
  defaultValue: string
  maxLength: number
  resolve: (value: boolean | string | null) => void
}

// Held in module scope (not useState) because `resolve` is a function and must stay non-serialized
const activeDialog = shallowRef<ActiveDialog | null>(null)

/**
 * App-styled confirm & prompt dialogs, replacing native window.confirm / window.prompt.
 * Rendered once by <AppDialog /> in app.vue.
 */
export function useDialog() {
  function confirm(opts: string | ConfirmOptions): Promise<boolean> {
    const o = typeof opts === 'string' ? { title: opts } : opts
    activeDialog.value?.resolve(activeDialog.value.kind === 'confirm' ? false : null)
    return new Promise<boolean>((resolve) => {
      activeDialog.value = {
        kind: 'confirm',
        title: o.title,
        message: o.message ?? '',
        confirmText: o.confirmText ?? '確定',
        cancelText: o.cancelText ?? '取消',
        danger: o.danger ?? false,
        placeholder: '',
        defaultValue: '',
        maxLength: 0,
        resolve: v => resolve(Boolean(v))
      }
    })
  }

  function prompt(opts: PromptOptions): Promise<string | null> {
    activeDialog.value?.resolve(activeDialog.value.kind === 'confirm' ? false : null)
    return new Promise<string | null>((resolve) => {
      activeDialog.value = {
        kind: 'prompt',
        title: opts.title,
        message: opts.message ?? '',
        confirmText: opts.confirmText ?? '確定',
        cancelText: opts.cancelText ?? '取消',
        danger: opts.danger ?? false,
        placeholder: opts.placeholder ?? '',
        defaultValue: opts.defaultValue ?? '',
        maxLength: opts.maxLength ?? 60,
        resolve: v => resolve(typeof v === 'string' ? v : null)
      }
    })
  }

  function finish(value: boolean | string | null) {
    const current = activeDialog.value
    activeDialog.value = null
    current?.resolve(value)
  }

  return { activeDialog, confirm, prompt, finish }
}
