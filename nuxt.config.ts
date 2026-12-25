// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

/** Material Symbols actually used in the app; sorted alphabetically as required by Google Fonts `icon_names`. */
const MATERIAL_ICONS = [
  'add', 'add_a_photo', 'add_photo_alternate', 'arrow_back', 'arrow_downward', 'arrow_upward', 'auto_awesome',
  'backspace', 'bookmark', 'bookmark_add', 'bookmark_added', 'celebration', 'check', 'check_circle', 'chevron_left',
  'chevron_right', 'close', 'coffee', 'coffee_maker', 'content_copy', 'delete', 'device_thermostat', 'done_all',
  'edit', 'electric_bolt', 'error', 'expand_more', 'filter_vintage', 'flag', 'grain', 'history', 'hourglass_top',
  'info', 'local_cafe', 'lock', 'login', 'logout', 'mail', 'mark_email_unread', 'menu', 'menu_book', 'note_add',
  'pause', 'pause_circle', 'person', 'photo_camera', 'photo_library', 'play_arrow', 'progress_activity',
  'radio_button_unchecked', 'remove', 'replay', 'save', 'search', 'skip_next', 'star', 'star_half', 'swap_horiz',
  'sync_alt', 'timer', 'tune', 'verified', 'visibility', 'visibility_off', 'water_drop', 'zoom_in'
].sort().join(',')

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false,
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Set via NUXT_PUBLIC_FIREBASE_* env vars (see .env.example)
      firebase: {
        apiKey: '',
        authDomain: '',
        projectId: '',
        storageBucket: '',
        messagingSenderId: '',
        appId: ''
      },
      // NUXT_PUBLIC_FIREBASE_EMULATOR=true connects to the local Auth / Firestore emulators
      firebaseEmulator: false
    }
  },
  vite: {
    plugins: [tailwindcss()]
  },
  app: {
    head: {
      htmlAttrs: { lang: 'zh-Hant' },
      title: 'Bloom & Drip — Pourcraft Studio',
      meta: [{ name: 'theme-color', content: '#2b1b17' }],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Huninn&family=JetBrains+Mono:wght@400;500;700&family=Nunito:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap'
        },
        {
          rel: 'stylesheet',
          href: `https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0..1,0&icon_names=${MATERIAL_ICONS}&display=block`
        }
      ]
    }
  }
})
