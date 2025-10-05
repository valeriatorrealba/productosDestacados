<script setup>
import { RouterLink } from "vue-router";
</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div class="container-fluid">
        <a class="navbar-brand fw-bold" href="#">TecnoChile</a>
        <button
            class="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
        >
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
            <ul class="navbar-nav ms-auto">
            <li class="nav-item">
                <RouterLink to="/" class="nav-link">Inicio</RouterLink>
            </li>
            <li class="nav-item">
                <RouterLink to="/productos" class="nav-link">Productos</RouterLink>
            </li>
            </ul>
        </div>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
    font-size: 1.1rem;
}
.navbar .nav-link {
    transition: color 0.3s ease;
}
.navbar .nav-link:hover {
    color: #ffd700; /* dorado */
}
</style>
