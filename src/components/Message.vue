<template>
    <div class="toast-container">
        <div class="toast">
            <span class="icon">🍕</span>
            <p>{{ msg }}</p>
        </div>
    </div>
</template>

<script>
export default {
    name:"Message",
    props:{
        msg:String
    }
}
</script>

<style scoped>
.toast-container {
    position: fixed;
    bottom: 30px;
    right: 30px;
    z-index: 9999;
    animation: slideInBottom 0.5s cubic-bezier(0.25, 0.8, 0.25, 1) forwards;
}

.toast {
    background-color: var(--bg-primary);
    color: var(--text-primary);
    border-left: 5px solid var(--primary);
    border-radius: var(--border-radius);
    padding: 15px 25px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.5);
    display: flex;
    align-items: center;
    gap: 15px;
    font-weight: 600;
    font-family: var(--font-heading);
}

.icon { font-size: 1.5rem; }

@keyframes slideInBottom {
    0% { transform: translateY(100%); opacity: 0; }
    100% { transform: translateY(0); opacity: 1; }
}
</style>
