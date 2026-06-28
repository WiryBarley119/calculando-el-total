let precio = 400000
let cantidad = 0

let precioSpan = document.querySelector(".precio-inicial")
precioSpan.innerHTML = precio

let cantidadSpan = document.querySelector(".cantidad")
let totalSpan = document.querySelector(".valor-total")

totalSpan.innerHTML = 0

function sumar() {
    cantidad++
    cantidadSpan.innerHTML = cantidad
    totalSpan.innerHTML = precio * cantidad
}

function restar() {
    if (cantidad > 0) {
        cantidad--
        cantidadSpan.innerHTML = cantidad
        totalSpan.innerHTML = precio * cantidad
    }
}