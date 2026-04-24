
const GUIA_MEDICA = {
    tecnica: [
        "Reposo: Estar sentado tranquilamente 5 minutos antes de la medición.",
        "Postura: Espalda apoyada, pies planos en el suelo y piernas sin cruzar.",
        "Brazo: Descubierto y apoyado sobre una mesa a la altura del corazón.",
        "Vejiga: Haber orinado antes de la toma para evitar variaciones por dolor.",
        "Silencio: No hable ni use el teléfono móvil durante el proceso.",
        "Sin Estimulantes: No fumar ni beber café 30 minutos antes."
    ],
    interpretacion: [
        { l: "Óptima", v: "< 120/80", c: "bg-green-100 text-green-700" },
        { l: "Elevada", v: "120-129 / < 80", c: "bg-yellow-100 text-yellow-700" },
        { l: "Hipertensión", v: "> 130/80", c: "bg-red-100 text-red-700" }
    ]
};

const DIETA_DASH = {
    recomendados: [
        { t: "Potasio", d: "Plátanos, legumbres y espinacas. Ayuda a los riñones a eliminar el sodio.", i: "leaf" },
        { t: "Integrales", d: "Avena y arroz integral para aportar magnesio y fibra.", i: "wheat" },
        { t: "Lácteos", d: "Versiones desnatadas para calcio sin grasas saturadas.", i: "milk" }
    ],
    evitar: [
        "Embutidos y carnes curadas (Sodio oculto)",
        "Panadería industrial y bollería",
        "Salsas embotelladas y cubitos de caldo",
        "Alcohol y refrescos azucarados"
    ]
};
