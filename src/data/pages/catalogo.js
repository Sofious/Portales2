import categorias from "../categorias.js";

const motosPorMarca = [
    { marca: "Honda", modelos: ["CGL125 Tool", "CG125", "Cargo 125", "CB125F", "XR150L", "CB190R"] },
    { marca: "Yamaha", modelos: ["YBR125", "XTZ125", "FZ16", "FZ25", "R15"] },
    { marca: "Suzuki", modelos: ["GN125", "Gixxer 150"] },
    { marca: "Bajaj", modelos: ["Pulsar 135", "Pulsar 150", "Pulsar 180", "Pulsar NS160", "Pulsar NS200"] },
    { marca: "Genesis", modelos: ["HJ125-7", "GXT200", "CR4"] },
    { marca: "Serpento", modelos: ["Cobra 125", "Cobra 150", "Taypan 200", "Hurricane"] },
    { marca: "Italika", modelos: ["FT125", "FT150", "DM150", "DM200"] },
    { marca: "Raybar", modelos: ["150"] },
    { marca: "AKT", modelos: ["NKD 125"] }
];

const motos = motosPorMarca.map((grupo) => ({
    marca: grupo.marca,
    modelos: grupo.modelos.map((modelo) => ({
        valor: `${grupo.marca} ${modelo}`,
        texto: modelo
    }))
}));

const nombresMotos = motos.flatMap((grupo) => grupo.modelos.map((m) => m.valor));

const anios = [];
for (let anio = 2026; anio >= 2010; anio--) {
    anios.push(anio);
}

// compat() vacío = producto universal; los años (2010-2026) son de ejemplo
const compat = (modelos = [], desde = 2010, hasta = 2026) => {
    modelos.forEach((modelo) => {
        if (!nombresMotos.includes(modelo)) {
            throw new Error(`La moto "${modelo}" no está en motosPorMarca`);
        }
    });
    return modelos.map((modelo) => ({ modelo, desde, hasta }));
};

const STOCK_BAJO = 5;

const obtenerEstado = (stock) => {
    if (stock === 0) {
        return { estado: "agotado", estadoTexto: "Agotado" };
    }
    if (stock <= STOCK_BAJO) {
        return { estado: "pocas", estadoTexto: `Quedan ${stock}` };
    }
    return { estado: "disponible", estadoTexto: "Disponible" };
};

// Productos: nombre, precio, stock, imagen y motos compatibles
const lista = {
    accesorios: [
        { nombre: "Protector de tanque", precio: 380, stock: 25, archivo: "Protector-Tanque.png", motos: compat() },
        { nombre: "Kit de calcomanías Yamaha XTZ 150", precio: 650, stock: 8, archivo: "kit-calcamonia-Yamaha-XTZ150.png", motos: compat(["Yamaha XTZ125"]) },
        { nombre: "Retrovisores deportivos", precio: 720, stock: 14, archivo: "Retrovisores-Deportivos.png", motos: compat() },
        { nombre: "Cubre puños", precio: 420, stock: 30, archivo: "Cubre-Puños.png", motos: compat() },
        { nombre: "Sliders anticaídas", precio: 890, stock: 4, archivo: "Sliders.png", motos: compat(["Bajaj Pulsar NS200", "Yamaha FZ16", "Yamaha FZ25", "Honda CB190R", "Suzuki Gixxer 150", "Genesis CR4"]) },
        { nombre: "Protector de rayos", precio: 340, stock: 18, archivo: "Protector-Rayos.png", motos: compat(["Honda XR150L", "Genesis GXT200", "Italika DM200", "Honda CGL125 Tool", "Suzuki GN125"]) },
        { nombre: "Kit de calcomanías Yamaha R15", precio: 680, stock: 1, archivo: "kit-Calcamonia-Yamaha-R15.png", motos: compat(["Yamaha R15"]) },
        { nombre: "Cubre asiento antideslizante", precio: 520, stock: 0, archivo: "Cubre-Asiento-Antideslizante.png", motos: compat() }
    ],
    performance: [
        { nombre: "Escape Akrapovic", precio: 6800, stock: 3, archivo: "Escape-Akrapovic.png", motos: compat() },
        { nombre: "Cadena reforzada con O-ring", precio: 1350, stock: 12, archivo: "Cadena-Reforzada-Oring.png", motos: compat() },
        { nombre: "Carburador de cortina", precio: 2450, stock: 0, archivo: "Carburador-Cortina.png", motos: compat(["Honda XR150L", "Italika DM200", "Genesis GXT200", "Honda CG125"]) },
        { nombre: "Filtro de aire alto flujo", precio: 780, stock: 20, archivo: "Filtro-Aire-AltoFlujo.png", motos: compat() },
        { nombre: "Escape SC Project", precio: 7900, stock: 2, archivo: "Escape-SC-PROJECT.png", motos: compat() },
        { nombre: "Levas abatibles de aluminio", precio: 560, stock: 15, archivo: "Levas-Abatibles-Aluminio.png", motos: compat() },
        { nombre: "Bujía Iridium", precio: 380, stock: 22, archivo: "Bujia-Iridium.png", motos: compat(["Bajaj Pulsar NS200", "Yamaha FZ16", "Honda XR150L", "Suzuki Gixxer 150"]) },
        { nombre: "Bobina de ignición", precio: 640, stock: 5, archivo: "Bobina-Ignicion.png", motos: compat() }
    ],
    motor: [
        { nombre: "Bujía C7HSA", precio: 120, stock: 60, archivo: "Bujia-C7HSA.png", motos: compat(["Honda Cargo 125", "Yamaha YBR125", "Suzuki GN125", "Genesis HJ125-7", "Genesis GXT200", "Serpento Cobra 125", "Serpento Cobra 150", "Serpento Taypan 200", "Italika FT125", "Italika FT150", "Italika DM150", "Italika DM200", "Raybar 150"]) },
        { nombre: "Kit de arrastre", precio: 1250, stock: 9, archivo: "Kit-de-Arrastre.png", motos: compat(["Honda CGL125 Tool", "Genesis HJ125-7", "Serpento Cobra 125", "Serpento Cobra 150", "Italika FT125", "Italika FT150", "Raybar 150"]) },
        { nombre: "Filtro de aceite", precio: 150, stock: 40, archivo: "Filtro-de-aceite.png", motos: compat(["Suzuki GN125", "Suzuki Gixxer 150", "Bajaj Pulsar 135", "Bajaj Pulsar 150", "Bajaj Pulsar 180", "Bajaj Pulsar NS200", "Yamaha FZ16", "Yamaha FZ25"]) },
        { nombre: "Disco de clutch", precio: 980, stock: 6, archivo: "Disco-clutch.png", motos: compat(["Honda CGL125 Tool", "Honda CG125", "Genesis HJ125-7", "Serpento Cobra 125", "Serpento Cobra 150", "Italika FT125", "Italika FT150", "AKT NKD 125"]) },
        { nombre: "Carburador PZ27 / PZ30", precio: 1850, stock: 3, archivo: "Carburador-PZ27-PZ30.png", motos: compat(["Genesis GXT200", "Serpento Taypan 200", "Italika DM150", "Italika DM200", "Honda XR150L"]) },
        { nombre: "Batería de gel 12V", precio: 1100, stock: 11, archivo: "Bateria-Gel-12v.png", motos: compat(["Honda XR150L", "Yamaha FZ16", "Bajaj Pulsar NS160", "Bajaj Pulsar NS200", "Genesis CR4", "Genesis GXT200", "Serpento Hurricane"]) }
    ],
    electrico: [
        { nombre: "Rectificador de voltaje", precio: 520, stock: 16, archivo: "Rectificador-Voltaje.png", motos: compat(["Honda CG125", "Genesis HJ125-7", "Genesis GXT200", "Genesis CR4", "Serpento Cobra 125", "Serpento Cobra 150", "Serpento Taypan 200", "Italika FT125", "Italika FT150", "Italika DM150", "Italika DM200", "Raybar 150"]) },
        { nombre: "CDI Box", precio: 780, stock: 4, archivo: "CDI-Box.png", motos: compat(["Honda CGL125 Tool", "Honda CG125", "Italika DM150", "Italika DM200", "Genesis GXT200", "Serpento Taypan 200"]) },
        { nombre: "Foco principal H4", precio: 180, stock: 50, archivo: "Foco-Principal-H4.png", motos: compat() },
        { nombre: "Luces direccionales", precio: 350, stock: 35, archivo: "Luces-Direccionales.png", motos: compat() },
        { nombre: "Exploradores ojo de ángel", precio: 1450, stock: 7, archivo: "Exploradores-Ojo-de-Angel.png", motos: compat() }
    ],
    frenos: [
        { nombre: "Pastillas de freno", precio: 320, stock: 28, archivo: "Pastillas-freno.png", motos: compat(["Honda CB125F", "Honda XR150L", "Genesis GXT200", "Bajaj Pulsar 180", "Bajaj Pulsar NS200", "Yamaha YBR125"]) },
        { nombre: "Zapata trasera", precio: 260, stock: 5, archivo: "Zapata-Trasera.png", motos: compat(["Honda CGL125 Tool", "Suzuki GN125", "Yamaha YBR125", "Italika FT150", "Genesis HJ125-7"]) },
        { nombre: "Amortiguador trasero", precio: 1650, stock: 10, archivo: "Amortiguador-Trasero.png", motos: compat(["Honda CGL125 Tool", "Suzuki GN125", "Yamaha YBR125", "Genesis HJ125-7", "Serpento Cobra 125", "Serpento Cobra 150", "Italika FT150"]) },
        { nombre: "Llanta doble propósito", precio: 1350, stock: 13, archivo: "Llanta-DobleProposito.png", motos: compat(["Honda XR150L", "Genesis GXT200", "Serpento Taypan 200", "Italika DM200", "Yamaha XTZ125"]) },
        { nombre: "Disco de freno", precio: 1150, stock: 6, archivo: "Disco-Freno.png", motos: compat(["Bajaj Pulsar NS200", "Yamaha FZ16", "Yamaha FZ25", "Honda CB190R", "Suzuki Gixxer 150", "Yamaha R15"]) },
        { nombre: "Llanta sport", precio: 1550, stock: 9, archivo: "Llanta-Sport.png", motos: compat(["Yamaha FZ16", "Suzuki Gixxer 150", "Bajaj Pulsar NS200", "Honda CB190R"]) },
        { nombre: "Llanta adventure", precio: 1750, stock: 3, archivo: "Llanta-Adventure.png", motos: compat(["Honda XR150L", "Genesis GXT200", "Serpento Taypan 200", "Italika DM200", "Yamaha XTZ125"]) }
    ]
};

const textoCompatibilidad = (listaMotos) => {
    if (listaMotos.length === 0) {
        return "Universal";
    }
    if (listaMotos.length > 2) {
        return `Compatible con ${listaMotos.length} modelos`;
    }
    return listaMotos.map((m) => m.modelo).join(" · ");
};

const productos = [];
let contador = 1;

categorias.forEach((categoria) => {
    lista[categoria.slug].forEach((item, indice) => {
        const { estado, estadoTexto } = obtenerEstado(item.stock);

        productos.push({
            id: contador++,
            sku: `${categoria.codigo}${String(indice + 1).padStart(3, "0")}`,
            nombre: item.nombre,
            precio: item.precio,
            precioTexto: "L " + item.precio.toLocaleString("en-US", { minimumFractionDigits: 2 }),
            stock: item.stock,
            estado,
            estadoTexto,
            agotado: item.stock === 0,
            categoria: categoria.slug,
            categoriaNombre: categoria.nombre,
            imagen: encodeURI(`/img/${categoria.carpeta}/${item.archivo}`),
            compatTexto: textoCompatibilidad(item.motos),
            compatJson: JSON.stringify(item.motos)
        });
    });
});

const data = {
    titulo: "DUB",
    pagina_titulo: "Catálogo general",
    motos,
    anios,
    productos
};

export default data;