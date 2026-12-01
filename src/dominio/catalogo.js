// Catálogo EXACTO del enunciado del profesor, Semana 2 Día 3.
const catalogo = {
    nombre: "Patitas", servicios: [], subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [{
                nombre: "Especializada",
                servicios: [
                    { nombre: "Dermatología", precio: 110000 },
                    { nombre: "Cardiología", precio: 130000 }
                ],
                subcategorias: []
            }]
        },
        {
            nombre: "Cirugías", servicios: [], subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [{ nombre: "Con anestesia", precio: 150000 }],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};
// MiniReto 9.
function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }
    return total;
}

function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);
    console.log(sangria + categoria.nombre);

    for (const servicio of categoria.servicios) {
        console.log(sangria + "  - " + servicio.nombre + ": $" + servicio.precio);
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let maximo = 1;

    for (const subcategoria of categoria.subcategorias) {
        const niveles = 1 + profundidad(subcategoria);
        if (niveles > maximo) {
            maximo = niveles;
        }
    }
    return maximo;
}

function agregarOftalmologia(categoria) {
    // Buscamos Especializada recursivamente; no está en el primer nivel.
    if (categoria.nombre === "Especializada") {
        categoria.subcategorias.push({
            nombre: "Oftalmología",
            servicios: [{ nombre: "Revisión ocular", precio: 110000 }],
            subcategorias: []
        });
        return true;
    }
    for (const subcategoria of categoria.subcategorias) {
        if (agregarOftalmologia(subcategoria)) return true;
    }
    return false;
}

module.exports = { catalogo, contarServicios, listarCatalogo, profundidad, agregarOftalmologia };
