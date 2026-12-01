<script setup lang="ts">
import { Link } from "@inertiajs/vue3";

withDefaults(defineProps<{
    appName?: string
    showAuthLinks?: boolean
}>(), {
    appName: "App",
    showAuthLinks: true
})

defineSlots<{
    logo?: (props: {}) => unknown
    nav?: (props: {}) => unknown
    default?: (props: {}) => unknown
    footer?: (props: {}) => unknown
}>()
</script>

<template>
    <div class="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <!-- Sticky Top Navigation -->
        <header class="sticky top-0 z-30 border-b border-gray-200/80 bg-white/90 backdrop-blur">
            <div class="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <Link href="/" class="flex items-center gap-2.5">
                    <slot name="logo">
                        <span class="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 text-sm font-extrabold text-white shadow-xs">
                            {{ appName.charAt(0).toUpperCase() }}
                        </span>
                        <span class="text-lg font-extrabold tracking-tight text-gray-900">
                            {{ appName }}
                        </span>
                    </slot>
                </Link>

                <nav class="flex items-center gap-3 sm:gap-5">
                    <slot name="nav" />

                    <template v-if="showAuthLinks">
                        <Link
                            href="/login"
                            class="rounded-lg px-3 py-2 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-gray-900"
                        >
                            {{ $t('guest.nav.login') }}
                        </Link>
                        <Link
                            href="/register"
                            class="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold text-white shadow-xs transition hover:bg-indigo-700"
                        >
                            {{ $t('guest.nav.register') }}
                        </Link>
                    </template>
                </nav>
            </div>
        </header>

        <!-- Main Content -->
        <main class="flex-1">
            <slot />
        </main>

        <!-- Footer -->
        <footer class="border-t border-gray-200 bg-white">
            <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-gray-500 sm:flex-row sm:px-6 lg:px-8">
                <slot name="footer">
                    <p>© {{ new Date().getFullYear() }} {{ appName }}. {{ $t('guest.footer.rights') }}</p>
                    <div class="flex items-center gap-5">
                        <Link href="/terms" class="hover:text-gray-900">
                            {{ $t('login.terms.tos') }}
                        </Link>
                        <Link href="/privacy" class="hover:text-gray-900">
                            {{ $t('login.terms.privacy') }}
                        </Link>
                    </div>
                </slot>
            </div>
        </footer>
    </div>
</template>
