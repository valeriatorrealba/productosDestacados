<script setup>
import { ref, computed } from "vue";
import { useProductosStore } from "../stores/productos";

const store = useProductosStore();
const search = ref("");
const colorSeleccionado = ref("");

const filteredProducts = computed(() => store.buscarPorNombre(search.value));
const totalBusqueda = computed(() => store.contarBusqueda(search.value));
const productosFiltradosColor = computed(() =>
    colorSeleccionado.value
		? store.productosPorColor(colorSeleccionado.value)
		: store.productosConStock
);
</script>
<template>
	<div class="container py-5">
		<h2 class="mb-4 text-primary fw-bold">Catálogo de Productos</h2>

		<div class="input-group mb-4 shadow-sm">
			<span class="input-group-text bg-primary text-white">🔍</span>
			<input type="text" class="form-control" v-model="search" placeholder="Buscar producto por nombre..."/>
		</div>
		<div class="alert alert-success mt-3" v-if="search">Resultados encontrados: <strong>{{ totalBusqueda }}</strong></div>

		<div class="row mb-4">
			<div class="col-md-6">
				<div class="alert alert-info shadow-sm">
					<strong>Total de productos registrados:</strong> {{ store.totalProductos }}
				</div>
			</div>
			<div class="col-md-6">
				<div class="alert alert-warning shadow-sm">
					<strong>Stock total de productos:</strong> {{ store.totalStock }}
				</div>
			</div>
		</div>

		<h4 class="mb-3 text-secondary">Resultados</h4>
		<table class="table table-hover shadow-sm">
			<thead class="table-primary">
				<tr>
					<th>Código</th>
					<th>Nombre</th>
					<th>Stock</th>
					<th>Precio</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="p in filteredProducts" :key="p.codigo">
					<td>{{ p.codigo }}</td>
					<td>{{ p.nombre }}</td>
					<td>{{ p.stock }}</td>
					<td>${{ p.precio }}</td>
				</tr>
			</tbody>
		</table>

		<h4 class="mt-5 text-secondary">Filtrar por Color</h4>
		<div class="input-group w-50 mb-3 shadow-sm">
			<label class="input-group-text">Color</label>
			<select class="form-select" v-model="colorSeleccionado">
				<option value="">Todos</option>
				<option value="red">Rojo</option>
				<option value="blue">Azul</option>
				<option value="yellow">Amarillo</option>
			</select>
		</div>

		<table v-if="productosFiltradosColor.length" class="table table-bordered shadow-sm">
			<thead class="table-secondary">
				<tr>
					<th>Código</th>
					<th>Nombre</th>
					<th>Color</th>
					<th>Stock</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="p in productosFiltradosColor" :key="p.codigo">
					<td>{{ p.codigo }}</td>
					<td>{{ p.nombre }}</td>
					<td>{{ p.color }}</td>
					<td>{{ p.stock }}</td>
				</tr>
			</tbody>
		</table>
		<div v-else class="alert alert-danger mt-3">No hay productos de ese color.</div>
	</div>
</template>

