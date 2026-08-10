document.addEventListener('DOMContentLoaded', () => {
    // Manejo de envío del formulario de contacto de danza
    const form = document.getElementById('dance-contact-form');
    const message = document.getElementById('form-message');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            message.textContent = "Gracias por contactarme en cuanto pueda vere tu mensaje bro, gracias por la confiaza.";
            form.reset();
        });
    }
});