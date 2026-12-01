<script setup lang="ts">
withDefaults(defineProps<{
    loginImage?: string
    loginImageAlt?: string
}>(), {
    loginImage: "https://placehold.co/1000x1000",
    loginImageAlt: "login form image"
})

defineSlots<{
    'login-form-background'?: (props: {}) => unknown
    default?: (props: {}) => unknown
}>()
</script>

<template>
    <div class="relative h-screen w-full overflow-hidden">
        <div id="login-image-container" class="h-full w-full">
            <slot name="login-form-background">
                <img id="login-image" :src="loginImage" :alt="loginImageAlt" class="h-full w-full object-cover">
            </slot>
        </div>
        <div id="login-form-container" class="absolute inset-y-0 right-0 w-full md:w-1/2 lg:w-1/3">
            <div
                id="login-form-card" class="flex justify-center items-center h-full w-full rounded bg-white/70 backdrop-blur-sm p-6 lg:p-10 xl:p-12 shadow-xl overflow-y-auto"
            >
                <div id="login-form" class="w-full">
                    <slot/>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>

</style>
