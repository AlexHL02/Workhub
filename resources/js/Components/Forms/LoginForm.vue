<script setup lang="ts">

import {Form} from "@inertiajs/vue3";
</script>

<template>
    <Form :action="route('auth.email')" method="post" class="space-y-4 lg:space-y-5">
        <div>
            <label for="email" class="sr-only">
                {{ $t('login.email.label') }}
            </label>
            <input
                id="email"
                name="email"
                type="email"
                autocomplete="email"
                required
                :placeholder="$t('login.email.placeholder')"
                class="block w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-sm font-medium text-gray-900 placeholder-gray-500 transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none lg:py-3.5"
            />
        </div>

        <div>
            <label for="password" class="sr-only">
                {{ $t('login.password.label') }}
            </label>
            <input
                id="password"
                name="password"
                type="password"
                autocomplete="current-password"
                required
                :placeholder="$t('login.password.placeholder')"
                class="block w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-3 text-sm font-medium text-gray-900 placeholder-gray-500 transition focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/20 focus:outline-none lg:py-3.5"
            />
        </div>

        <div class="flex items-center justify-between">
            <label for="remember" class="flex cursor-pointer items-center gap-2.5 select-none">
                <input
                    id="remember"
                    name="remember"
                    type="checkbox"
                    value="yes"
                    class="h-4 w-4 rounded border-gray-300 bg-gray-100 text-indigo-500 transition focus:ring-2 focus:ring-indigo-500/20 focus:outline-none"
                />
                <span class="text-sm font-medium text-gray-700">
                        {{ $t('login.remember') }}
                    </span>
            </label>
        </div>

        <button
            type="submit"
            class="mt-2 flex w-full items-center justify-center rounded-lg bg-indigo-500 px-4 py-3 text-sm font-semibold tracking-wide text-white shadow-sm transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:py-3.5"
        >
            {{ $t('login.button.text') }}
        </button>

        <p class="pt-4 text-center text-xs leading-relaxed text-gray-500">
            {{ $t('login.terms.prefix') }}
            <a href="/terms" class="border-b border-dotted border-gray-500 font-medium text-gray-600 hover:text-gray-900">
                {{ $t('login.terms.tos') }}
            </a>
            {{ $t('login.terms.and') }}
            <a href="/privacy" class="border-b border-dotted border-gray-500 font-medium text-gray-600 hover:text-gray-900">
                {{ $t('login.terms.privacy') }}
            </a>
        </p>
    </Form>
</template>

<style scoped>

</style>
