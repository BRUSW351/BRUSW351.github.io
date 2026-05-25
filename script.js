// --- CONTROL DE NAVEGACIÓN (Pestañas/Páginas) ---
function switchTab(tabId) {
    // Ocultar todos los contenidos
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));
    
    // Desactivar todos los botones
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(button => button.classList.remove('active'));
    
    // Activar la pestaña y el botón correspondiente
    document.getElementById(tabId).classList.add('active');
    
    // Buscar qué botón disparó la acción para ponerlo activo
    event.currentTarget.classList.add('active');
}

// --- ALGORITMO A: SERIE DE FIBONACCI (Crecimiento de Población) ---
function calcularFibonacci() {
    // Obtención de datos mediante getElementById
    const mesesInput = document.getElementById("meses").value;
    const numMeses = parseInt(mesesInput);
    
    const resultadoBox = document.getElementById("resultado-fibonacci");
    const salidaHtml = document.getElementById("salida-fibonacci");
    
    // Variables simples sin vectores (Requerimiento del PDF)
    let a = 0;
    let b = 1;
    let c;
    
    let tablaResultado = "<table><thead><tr><th>Mes / Etapa</th><th>Población Estimada</th></tr></thead><tbody>";
    
    // Renderizado paso a paso de las etapas
    for (let i = 1; i <= numMeses; i++) {
        // En los primeros meses de simulación se toman los valores base iniciales
        if (i === 1) {
            tablaResultado += `<div class="resultado-item"><strong>Mes 1:</strong> 1 individuos / unidades</div>`;
            continue;
        }
        
        c = a + b;
        a = b;
        b = c;
        
        tablaResultado += `<div class="resultado-item"><strong>Mes ${i}:</strong> ${b} individuos / unidades</div>`;
    }
    
    // Mostrar los resultados en la interfaz del DOM
    salidaHtml.innerHTML = tablaResultado;
    resultadoBox.classList.remove("hidden");
}

// --- ALGORITMO B: NÚMEROS PRIMOS (Seguridad / Códigos de Acceso) ---
function verificarPrimo() {
    // Obtención de datos usando getElementById
    const numeroInput = document.getElementById("numero-seguridad").value;
    const numero = parseInt(numeroInput);
    
    const resultadoBox = document.getElementById("resultado-primos");
    const salidaHtml = document.getElementById("salida-primos");
    
    let contador = 0;
    
    // Bucle de evaluación de divisores del número
    for (let i = 1; i <= numero; i++) {
        if (numero % i === 0) {
            contador++;
        }
    }
    
    // Validación de primalidad según residuo exacto
    if (contador === 2) {
        salidaHtml.style.color = "#2ecc71"; // Verde para seguro
        salidaHtml.innerHTML = `<strong>🔒 CÓDIGO SEGURO:</strong> El número ${numero} es <strong>PRIMO</strong>. Cumple con los criterios criptográficos estándar para claves de acceso.`;
    } else {
        salidaHtml.style.color = "#e74c3c"; // Rojo para inseguro
        salidaHtml.innerHTML = `<strong>⚠️ CÓDIGO INSEGURO:</strong> El número ${numero} <strong>NO ES PRIMO</strong> (tiene ${contador} divisores). No se recomienda su uso para criptografía de seguridad básica.`;
    }
    
    // Hacer visible el bloque de respuesta en pantalla
    resultadoBox.classList.remove("hidden");
}