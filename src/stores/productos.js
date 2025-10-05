import { defineStore } from "pinia";

export const useProductosStore = defineStore("productos", {
    state: () => ({
        productos: [
        { codigo: "0001", nombre: "Audifonos", stock: 100, precio: 30000, color: "blue", destacado: true },
        { codigo: "0002", nombre: "Televisor", stock: 500, precio: 10000, color: "red", destacado: false },
        { codigo: "0003", nombre: "Telefono", stock: 200, precio: 20000, color: "red", destacado: false },
        { codigo: "0004", nombre: "Reloj", stock: 300, precio: 40000, color: "red", destacado: true },
        { codigo: "0005", nombre: "Bicicleta", stock: 50, precio: 140000, color: "yellow", destacado: true },
        ],
    }),

    getters: {
        totalProductos: (state) => state.productos.length,
        totalStock: (state) =>
        state.productos.reduce((acc, p) => acc + p.stock, 0),

        productosConStock: (state) =>
        state.productos.filter((p) => p.stock > 0),

        buscarPorNombre: (state) => {
        return (nombre) =>
            state.productos.filter((p) =>
            p.nombre.toLowerCase().includes(nombre.toLowerCase())
            );
        },

        productosDestacados: (state) =>
        state.productos.filter((p) => p.destacado),

        productosPorColor: (state) => {
        return (color) =>
            state.productos.filter((p) => p.color.toLowerCase() === color.toLowerCase());
        },
    },
});
