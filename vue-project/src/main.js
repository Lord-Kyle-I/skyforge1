import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Vuetify
import 'vuetify/styles'
import colors from 'vuetify/util/colors'
import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import {createRulesPlugin, createVuetify} from "vuetify"
import {
    mdiAccount, mdiAccountGroup,
    mdiClose,
    mdiHammer,
    mdiHome,
    mdiListBoxOutline,
    mdiMagnify,
    mdiSwordCross,
    mdiTrashCan
} from "@mdi/js";

const vuetify = createVuetify({
    icons: {
        defaultSet: 'mdi',
        aliases: {
            ...aliases,
            search: mdiMagnify,
            profile: mdiAccount,
            items: mdiListBoxOutline,
            home: mdiHome,
            hammer: mdiHammer,
            close: mdiClose,
            delete: mdiTrashCan,
            sword: mdiSwordCross,
            community: mdiAccountGroup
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
                    secondary: colors.purple.lighten5,
                    accent: colors.deepPurple.darken1,
                    accordion: colors.grey.darken2,
                    tertiary: colors.amber.base
                }
            }
        }
    },
})


const app = createApp(App).use(vuetify)

app.use(createRulesPlugin({
    aliases: {
        mod10: err => {
            return value => value % 10 === 0 || err || 'Number must be divisible by 10'
        },
    },
}, vuetify.locale))

app.use(router)

app.mount('#app')