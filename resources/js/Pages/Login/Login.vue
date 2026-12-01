<script setup lang="ts">
import LoginLayout from "../../Layouts/LoginLayout.vue";
import { Form } from "@inertiajs/vue3";
import LoginForm from "../../Components/Forms/LoginForm.vue";

defineOptions({
    layout: [LoginLayout, { loginImage: "https://picsum.photos/1280/720" }]
})
</script>

<template>
    <div class="mx-auto w-full max-w-md xl:max-w-lg">
        <div class="text-center">
            <h1 class="text-2xl font-extrabold tracking-tight text-gray-900 lg:text-3xl">
                {{ $t('login.title') }}
            </h1>
        </div>

        <!-- Social login buttons -->
        <div class="mt-6 flex flex-col gap-3 lg:mt-8">
            <a
                href="/auth/google"
                class="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-indigo-50/60 px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-indigo-100/70 lg:py-3"
            >
                <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-xs">
                    <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            fill="#4285F4"
                            d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.63z"
                        />
                        <path
                            fill="#34A853"
                            d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                        />
                        <path
                            fill="#FBBC05"
                            d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                        />
                        <path
                            fill="#EA4335"
                            d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                        />
                    </svg>
                </span>
                <span>{{ $t('login.social.google') }}</span>
            </a>

            <a
                href="/auth/github"
                class="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-200 bg-indigo-50/60 px-4 py-2.5 text-sm font-semibold text-gray-800 transition hover:bg-indigo-100/70 lg:py-3"
            >
                <span class="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-xs">
                    <svg class="h-3.5 w-3.5 fill-gray-900" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            fill-rule="evenodd"
                            clip-rule="evenodd"
                            d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"
                        />
                    </svg>
                </span>
                <span>{{ $t('login.social.github') }}</span>
            </a>
        </div>

        <!-- Divider -->
        <div class="relative my-7 lg:my-8">
            <div class="absolute inset-0 flex items-center" aria-hidden="true">
                <div class="w-full border-t border-gray-200" />
            </div>
            <div class="relative flex justify-center text-xs font-medium text-gray-500">
                <span class="bg-white px-3">
                    {{ $t('login.divider') }}
                </span>
            </div>
        </div>

        <!-- Email & Password login -->
        <LoginForm/>
    </div>
</template>
