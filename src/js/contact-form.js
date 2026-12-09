// Formulario de contacto: arma el mensaje y abre WhatsApp (sin servidor, sin avisos de seguridad).
const form = document.querySelector(".contact-form");

if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const datos = new FormData(form);
        const asunto = form.querySelector("#asunto");
        const asuntoTexto = asunto.options[asunto.selectedIndex]?.text ?? "";

        const lineas = [
            "Hola, DUB Accessories Shop. Les escribo desde el sitio web.",
            "",
            `Nombre: ${datos.get("nombre")}`,
            `Correo: ${datos.get("correo")}`,
        ];

        const telefono = String(datos.get("telefono") ?? "").trim();
        if (telefono) lineas.push(`Teléfono: ${telefono}`);

        lineas.push(`Asunto: ${asuntoTexto}`, "", `Mensaje: ${datos.get("mensaje")}`);

        const url = `${form.dataset.whatsapp}?text=${encodeURIComponent(lineas.join("\n"))}`;
        window.open(url, "_blank", "noopener");
    });
}
