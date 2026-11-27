<template>
    <div class="welcome-container">
        <div class="welcome-card">
            <h1 class="title">Welcome to Your App! 🎉</h1>
            <p class="subtitle">
                You've successfully set up your Vue component. Ready to build something awesome?
            </p>

            <div class="action-section">
                <button class="primary-btn" @click="handleClick">
                    Get Started
                </button>
                <span v-if="clicked" class="feedback-text">Awesome, let's go! 🚀</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

// Reactive state to track button clicks
const clicked = ref(false)

const handleClick = () => {
    clicked.value = true
}
</script>

<style scoped>
.welcome-container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f4f6f8;
    color: #333;
}

.welcome-card {
    background: white;
    padding: 2.5rem;
    border-radius: 12px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
    text-align: center;
    max-width: 450px;
    width: 100%;
}

.title {
    font-size: 1.8rem;
    margin-bottom: 0.75rem;
    color: #2c3e50;
}

.subtitle {
    font-size: 1rem;
    color: #666;
    margin-bottom: 1.5rem;
    line-height: 1.5;
}

.action-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
}

.primary-btn {
    background-color: #42b883; /* Vue Green */
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    font-weight: 600;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.2s ease;
}

.primary-btn:hover {
    background-color: #35495e; /* Vue Dark */
}

.feedback-text {
    font-size: 0.95rem;
    color: #42b883;
    font-weight: 500;
}
</style>
