import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Vuetify
import 'vuetify/styles'
import colors from 'vuetify/util/colors'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import { createVuetify } from "vuetify"
import {mdiAccount, mdiHome, mdiListBoxOutline, mdiMagnify} from "@mdi/js";

const vuetify = createVuetify({
    icons: {
        defaultSet: 'mdi',
        aliases: {
            ...aliases,
            search: mdiMagnify,
            profile: mdiAccount,
            items: mdiListBoxOutline,
            home: mdiHome
        },
        sets: {
            mdi,
        },
    },
    theme: {
        defaultTheme: 'dark', // 'system' | 'light' | 'dark'
        themes: {
            dark: {
                colors: {
                    primary: colors.purple.base,
                    secondary: colors.purple.lighten5
                }
            }
        }
    },
})

const app = createApp(App).use(vuetify)


app.use(router)

app.mount('#app')