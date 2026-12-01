import { createI18n } from 'vue-i18n';
import { createInertiaApp } from "@inertiajs/vue3";
import type { DefineComponent } from "vue";
import { ZiggyVue } from 'ziggy-js';


const i18n = createI18n({
    legacy: false,
    messages: {
        en: {
            login: {
                remember: 'Remember me',
                title: 'Sign in',
                social: {
                    google: 'Sign in with Google',
                    github: 'Sign in with GitHub',
                },
                divider: 'Or sign in with e-mail',
                email: {
                    label: 'Email address',
                    placeholder: 'Email',
                },
                password: {
                    label: 'Password',
                    placeholder: 'Password',
                },
                button: {
                    text: 'Sign in',
                },
                terms: {
                    prefix: 'I agree to abide by',
                    tos: 'Terms of Service',
                    and: 'and',
                    privacy: 'Privacy Policy',
                },
            },
            "guest": {
                "nav": {
                    "login": "Sign in",
                    "register": "Get started"
                },
                "footer": {
                    "rights": "All rights reserved."
                }
            },
            "welcome": {
                "badge": "New release",
                "title": "Build and manage your workspace in one place",
                "subtitle": "Fast, structured, and ready for your team—sign in to pick up right where you left off.",
                "heroAlt": "Application preview",
                "cta": {
                    "primary": "Create an account",
                    "secondary": "Sign in"
                },
                "features": {
                    "fast": {
                        "title": "Fast workflows",
                        "description": "Instant navigation without full page reloads thanks to Inertia."
                    },
                    "secure": {
                        "title": "Secure by default",
                        "description": "Session authentication and OAuth sign-in out of the box."
                    },
                    "simple": {
                        "title": "Clean interface",
                        "description": "Focused layouts that stay consistent from landing page to login."
                    }
                }
            }
        },
        de: {
            login: {
                remember: 'Angemeldet bleiben',
                title: 'Anmelden',
                social: {
                    google: 'Mit Google anmelden',
                    github: 'Mit GitHub anmelden',
                },
                divider: 'Oder per E-Mail anmelden',
                email: {
                    label: 'E-Mail-Adresse',
                    placeholder: 'E-Mail',
                },
                password: {
                    label: 'Passwort',
                    placeholder: 'Passwort',
                },
                button: {
                    text: 'Anmelden',
                },
                terms: {
                    prefix: 'Ich stimme den',
                    tos: 'Nutzungsbedingungen',
                    and: 'und der',
                    privacy: 'Datenschutzerklärung',
                },
            },
            "guest": {
                "nav": {
                    "login": "Anmelden",
                    "register": "Registrieren"
                },
                "footer": {
                    "rights": "Alle Rechte vorbehalten."
                }
            },
            "welcome": {
                "badge": "Neu verfügbar",
                "title": "Dein Workspace – klar strukturiert an einem Ort",
                "subtitle": "Schnell, übersichtlich und sofort einsatzbereit – melde dich an und mach direkt dort weiter, wo du aufgehört hast.",
                "heroAlt": "Vorschau der Anwendung",
                "cta": {
                    "primary": "Konto erstellen",
                    "secondary": "Anmelden"
                },
                "features": {
                    "fast": {
                        "title": "Schnelle Abläufe",
                        "description": "Flüssige Seitenwechsel ohne vollständiges Neuladen dank Inertia."
                    },
                    "secure": {
                        "title": "Sicher aufgebaut",
                        "description": "Geschützte Sitzungen und optionaler Social-Login direkt integriert."
                    },
                    "simple": {
                        "title": "Klares Design",
                        "description": "Einheitliche Gestaltung von der Startseite bis zum Login."
                    }
                }
            }
        },
    }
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
