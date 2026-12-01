<script setup lang="ts">
import { Link } from "@inertiajs/vue3";
import GuestLayout from "../Layouts/GuestLayout.vue";

withDefaults(defineProps<{
    heroImage?: string
    canLogin?: boolean
    canRegister?: boolean
}>(), {
    heroImage: "https://picsum.photos/1280/720",
    canLogin: true,
    canRegister: true
})

defineOptions({
    layout: [GuestLayout, { appName: "Workhub" }]
})
</script>

<template>
    <section class="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div class="grid items-center gap-12 lg:grid-cols-12">
            <!-- Left Column: Copy & CTAs -->
            <div class="lg:col-span-6">
                <span class="inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50/70 px-3 py-1 text-xs font-semibold text-indigo-600">
                    {{ $t('welcome.badge') }}
                </span>

                <h1 class="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
                    {{ $t('welcome.title') }}
                </h1>

                <p class="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg">
                    {{ $t('welcome.subtitle') }}
                </p>

                <div class="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                        v-if="canRegister"
                        href="/register"
                        class="rounded-lg bg-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
                    >
                        {{ $t('welcome.cta.primary') }}
                    </Link>
                    <Link
                        v-if="canLogin"
                        href="/login"
                        class="rounded-lg border border-gray-200 bg-indigo-50/60 px-5 py-3 text-sm font-semibold text-gray-800 transition hover:bg-indigo-100/70"
                    >
                        {{ $t('welcome.cta.secondary') }}
                    </Link>
                </div>
            </div>

            <!-- Right Column: Visual Card (bridges into LoginLayout style) -->
            <div class="lg:col-span-6">
                <div class="overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-xl">
                    <img
                        :src="heroImage"
                        :alt="$t('welcome.heroAlt')"
                        class="aspect-16/10 w-full rounded-lg object-cover"
                    />
                </div>
            </div>
        </div>

        <!-- Feature Cards -->
        <div class="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div
                v-for="key in ['fast', 'secure', 'simple']"
                :key="key"
                class="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
                <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-sm font-bold text-indigo-600">
                    ✓
                </div>
                <h2 class="mt-4 text-base font-bold text-gray-900">
                    {{ $t(`welcome.features.${key}.title`) }}
                </h2>
                <p class="mt-2 text-sm leading-relaxed text-gray-600">
                    {{ $t(`welcome.features.${key}.description`) }}
                </p>
            </div>
        </div>
    </section>
</template>
