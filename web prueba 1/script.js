document.addEventListener('DOMContentLoaded', () => {
    // Get input elements
    const inputs = {
        bachillerato: document.getElementById('bachillerato'),
        fase_obligatoria: document.getElementById('fase_obligatoria'),
        materia1: document.getElementById('materia1'),
        ponderacion1: document.getElementById('ponderacion1'),
        materia2: document.getElementById('materia2'),
        ponderacion2: document.getElementById('ponderacion2')
    };

    // Get output elements
    const outputs = {
        finalResult: document.getElementById('final-result'),
        accessGrade: document.getElementById('access-grade')
    };

    function validateInput(input) {
        let value = parseFloat(input.value);
        if (isNaN(value)) return 0;

        if (value < 0) {
            input.value = 0;
            return 0;
        }
        if (value > 10) {
            input.value = 10;
            return 10;
        }
        return value;
    }

    function calculate() {
        // Get values (defaulting to 0 if empty)
        const bachillerato = inputs.bachillerato.value ? validateInput(inputs.bachillerato) : 0;
        const fase_obligatoria = inputs.fase_obligatoria.value ? validateInput(inputs.fase_obligatoria) : 0;

        const materia1 = inputs.materia1.value ? validateInput(inputs.materia1) : 0;
        const ponderacion1 = parseFloat(inputs.ponderacion1.value);

        const materia2 = inputs.materia2.value ? validateInput(inputs.materia2) : 0;
        const ponderacion2 = parseFloat(inputs.ponderacion2.value);

        // Calculate Access Grade (Fase General)
        // Nota Acceso = Bachillerato * 0.6 + Fase Obligatoria * 0.4
        const notaAcceso = (bachillerato * 0.6) + (fase_obligatoria * 0.4);

        // Calculate Admission Grade
        // Only count specific subjects if grade >= 5 (Standard EBAU rule)
        const pointsM1 = materia1 >= 5 ? materia1 * ponderacion1 : 0;
        const pointsM2 = materia2 >= 5 ? materia2 * ponderacion2 : 0;

        const notaAdmision = notaAcceso + pointsM1 + pointsM2;

        // Update UI
        outputs.accessGrade.textContent = notaAcceso.toFixed(3);
        outputs.finalResult.textContent = notaAdmision.toFixed(3);

        // Simple animation for the result
        outputs.finalResult.style.transform = 'scale(1.05)';
        setTimeout(() => {
            outputs.finalResult.style.transform = 'scale(1)';
        }, 150);
    }

    function reset() {
        // Clear all inputs
        Object.values(inputs).forEach(input => {
            if (input.tagName === 'SELECT') {
                input.value = "0.2"; // Reset to default weight
            } else {
                input.value = '';
            }
        });

        // Reset display
        outputs.finalResult.textContent = '0.000';
        outputs.accessGrade.textContent = '0.000';
    }

    // Add event listeners
    Object.values(inputs).forEach(input => {
        input.addEventListener('input', calculate);
    });

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
        resetBtn.addEventListener('click', reset);
    }

    // Initial calculation
    calculate();
});
