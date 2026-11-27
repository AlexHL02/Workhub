import { createI18n } from 'vue-i18n';
import { createInertiaApp } from "@inertiajs/vue3";
import type { DefineComponent } from "vue";
import { ZiggyVue } from 'ziggy-js';


const i18n = createI18n({
    legacy: false
});

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob<DefineComponent>("./Pages/**/*.vue");
        return pages[`./Pages/${name}.vue`]();
    },
    withApp(app) {
        app.use(i18n);
        app.use(ZiggyVue);
    }
});
