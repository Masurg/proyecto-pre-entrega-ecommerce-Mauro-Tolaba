// Función generadora de productos

function generarProductos() {
    const productos = [
        { id: 1, name: "Crema Hidratante", description: "Hidratación profunda para piel sensible", precio: 22000, img: null, icono: "fa-pump-soap" },
        { id: 2, name: "Perfume Floral", description: "Fragancia floral de larga duración", precio: 15000, img: null, icono: "fa-spray-can-sparkles" },
        { id: 3, name: "Querida Yo", description: "Libro de autoconocimiento y reflexión personal", precio: 30000, img: "./imagenes/queridayo2.png", icono: "fa-book" },
        { id: 4, name: "Peluche Oso", description: "Peluche suave ideal para regalo", precio: 25000, img: null, icono: "fa-heart" },
        { id: 5, name: "Mochila Urbana", description: "Mochila resistente para uso diario", precio: 40000, img: null, icono: "fa-bag-shopping" }
    ];
    return productos;
}


// Mostrar productos en tendencias

const contenedorProductos = document.getElementById("contenedor-productos");

if (contenedorProductos) {
    const productosParaMostrar = generarProductos();

    productosParaMostrar.forEach(({ id, name, description, precio, img, icono }) => {
        const tarjeta = document.createElement("div");
        tarjeta.classList.add("tendencias__tarjeta");

        if (img) {
            const imagen = document.createElement("img");
            imagen.classList.add("tendencias__imagen");
            imagen.src = img;
            imagen.alt = name;
            tarjeta.appendChild(imagen);
        } else {
            const iconoEl = document.createElement("i");
            iconoEl.classList.add("fa-solid", icono, "categorias__icono");
            tarjeta.appendChild(iconoEl);
        }

        const nombre = document.createElement("h3");
        nombre.classList.add("tendencias__nombre");
        nombre.textContent = name;

        const precioEl = document.createElement("p");
        precioEl.classList.add("tendencias__precio");
        precioEl.textContent = `$${precio}`;

        const boton = document.createElement("button");
        boton.classList.add("tarjeta__boton");
        boton.textContent = "Ver descripción";

        boton.addEventListener("click", () => {
            const descripcionExistente = tarjeta.querySelector(".tendencias__descripcion");

            if (descripcionExistente) {
                descripcionExistente.remove();
            } else {
                const descripcionEl = document.createElement("p");
                descripcionEl.classList.add("tendencias__descripcion");
                descripcionEl.textContent = description;
                tarjeta.appendChild(descripcionEl);
            }
        });

        tarjeta.appendChild(nombre);
        tarjeta.appendChild(precioEl);
        tarjeta.appendChild(boton);
        contenedorProductos.appendChild(tarjeta);
    });
}


// Renderizado dinámico 

const contenedorApiProductos = document.getElementById("productos-container");

if (contenedorApiProductos) {
    fetch('https://fakestoreapi.com/products')
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            data.forEach(producto => {
                const tarjeta = document.createElement("div");
                tarjeta.classList.add("api-productos__tarjeta");

                const imagen = document.createElement("img");
                imagen.src = producto.image;
                imagen.alt = producto.title;
                imagen.classList.add("api-productos__imagen");

                const titulo = document.createElement("h3");
                titulo.textContent = producto.title;

                const precio = document.createElement("p");
                precio.textContent = `$${producto.price}`;

                const botonAgregar = document.createElement("button");
                botonAgregar.classList.add("tarjeta__boton");
                botonAgregar.textContent = "Añadir al carrito";

                botonAgregar.addEventListener("click", () => {
                    agregarAlCarrito(producto.id, producto.title, producto.price);
                });

                tarjeta.appendChild(imagen);
                tarjeta.appendChild(titulo);
                tarjeta.appendChild(precio);
                tarjeta.appendChild(botonAgregar);
                contenedorApiProductos.appendChild(tarjeta);
            });
        })
        .catch(error => {
            console.error('Error al obtener productos:', error);
            contenedorApiProductos.textContent = "No se pudieron cargar los productos. Intentá más tarde.";
        });
}


// Carrito completo

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(id, nombre, precio) {
    const carrito = obtenerCarrito();
    const existente = carrito.find(item => item.id === id);

    if (existente) {
        existente.cantidad++;
    } else {
        carrito.push({ id, nombre, precio, cantidad: 1 });
    }

    guardarCarrito(carrito);
    renderizarCarrito();
    alert(`"${nombre}" agregado al carrito`);
}

function cambiarCantidad(id, delta) {
    let carrito = obtenerCarrito();
    const item = carrito.find(item => item.id === id);

    if (item) {
        item.cantidad += delta;
        if (item.cantidad <= 0) {
            carrito = carrito.filter(item => item.id !== id);
        }
    }

    guardarCarrito(carrito);
    renderizarCarrito();
}

function eliminarDelCarrito(id) {
    let carrito = obtenerCarrito();
    carrito = carrito.filter(item => item.id !== id);
    guardarCarrito(carrito);
    renderizarCarrito();
}

function vaciarCarrito() {
    localStorage.removeItem('carrito');
    renderizarCarrito();
}

function renderizarCarrito() {
    const carrito = obtenerCarrito();
    const listaCarrito = document.getElementById('lista-carrito');
    const contadorCarrito = document.getElementById('contador-carrito');
    const totalCarrito = document.getElementById('carrito-total');

    if (!listaCarrito) return;

    listaCarrito.innerHTML = '';

    let cantidadTotal = 0;
    let precioTotal = 0;

    carrito.forEach(item => {
        cantidadTotal += item.cantidad;
        precioTotal += item.cantidad * item.precio;

        const li = document.createElement('li');
        li.classList.add('carrito-desplegable__item');

        const nombreSpan = document.createElement('span');
        nombreSpan.textContent = `${item.nombre} - $${item.precio * item.cantidad}`;

        const cantidadDiv = document.createElement('div');
        cantidadDiv.classList.add('carrito-desplegable__item-cantidad');

        const botonMenos = document.createElement('button');
        botonMenos.textContent = '-';
        botonMenos.addEventListener('click', () => cambiarCantidad(item.id, -1));

        const cantidadSpan = document.createElement('span');
        cantidadSpan.textContent = item.cantidad;

        const botonMas = document.createElement('button');
        botonMas.textContent = '+';
        botonMas.addEventListener('click', () => cambiarCantidad(item.id, 1));

        cantidadDiv.appendChild(botonMenos);
        cantidadDiv.appendChild(cantidadSpan);
        cantidadDiv.appendChild(botonMas);

        const botonEliminar = document.createElement('button');
        botonEliminar.classList.add('carrito-desplegable__eliminar');
        botonEliminar.innerHTML = '<i class="fas fa-trash"></i>';
        botonEliminar.addEventListener('click', () => eliminarDelCarrito(item.id));

        li.appendChild(nombreSpan);
        li.appendChild(cantidadDiv);
        li.appendChild(botonEliminar);
        listaCarrito.appendChild(li);
    });

    if (contadorCarrito) contadorCarrito.textContent = cantidadTotal;
    if (totalCarrito) totalCarrito.textContent = precioTotal;
}

document.addEventListener('DOMContentLoaded', () => {
    renderizarCarrito();

    const botonCarrito = document.getElementById('boton-carrito');
    const carritoDesplegable = document.getElementById('carrito-desplegable');

    if (botonCarrito && carritoDesplegable) {
        botonCarrito.addEventListener('click', () => {
            carritoDesplegable.hidden = !carritoDesplegable.hidden;
        });
    }

    const botonVaciar = document.getElementById('vaciar-carrito');
    if (botonVaciar) {
        botonVaciar.addEventListener('click', vaciarCarrito);
    }
    
    document.querySelectorAll('.boton-agregar-carrito').forEach(boton => {
        boton.addEventListener('click', () => {
            const id = boton.dataset.id;
            const nombre = boton.dataset.nombre;
            const precio = parseFloat(boton.dataset.precio);
            agregarAlCarrito(id, nombre, precio);
        });
    });

    // Menú hamburguesa
    const botonHamburguesa = document.getElementById('boton-hamburguesa');
    const navLista = document.getElementById('nav-lista');

    if (botonHamburguesa && navLista) {
        botonHamburguesa.addEventListener('click', () => {
            navLista.classList.toggle('nav__lista--activa');
        });
    }

});

// Validacion de formulario de contacto

const formContacto = document.getElementById('form-contacto');

if (formContacto) {
    formContacto.addEventListener('submit', function (e) {
        let esValido = true;

        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensaje = document.getElementById('mensaje').value.trim();

        const errorNombre = document.getElementById('error-nombre');
        const errorEmail = document.getElementById('error-email');
        const errorMensaje = document.getElementById('error-mensaje-campo');

        errorNombre.textContent = '';
        errorEmail.textContent = '';
        errorMensaje.textContent = '';

        if (nombre === '') {
            errorNombre.textContent = 'El nombre es obligatorio.';
            esValido = false;
        }

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexEmail.test(email)) {
            errorEmail.textContent = 'Ingresá un correo válido (ej: nombre@dominio.com).';
            esValido = false;
        }

        if (mensaje.length < 10) {
            errorMensaje.textContent = 'Tu consulta debe tener al menos 10 caracteres.';
            esValido = false;
        }

        if (!esValido) {
            e.preventDefault();
        }
    });
}
