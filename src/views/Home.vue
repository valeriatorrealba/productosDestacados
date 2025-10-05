<script setup>
import { useProductosStore } from "../stores/productos";
const store = useProductosStore();
</script>

<template>
	<div class="container py-5">
		<h1 class="text-center mb-4 text-primary fw-bold">Bienvenido a TecnoChile</h1>
		<p class="lead text-center mb-5">Tu tienda de tecnología de confianza</p>

		<h2 class="mb-4 text-secondary">Productos Destacados</h2>
		<div class="row g-4">
			<div v-for="p in store.productosDestacados" :key="p.codigo" class="col-md-3">
				<div class="card h-100 shadow-lg border-0">
					<div class="card-body text-center">
						<h5 class="card-title text-dark fw-bold">{{ p.nombre }}</h5>
						<p class="card-text text-muted">
						<strong>Precio:</strong> ${{ p.precio }} <br />
						<strong>Stock:</strong> {{ p.stock }}
						</p>
						<span class="badge bg-success">Destacado</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>


