/* Configuración de mantenimiento de esta app: solo lo que coincide aquí se puede borrar. */
(function (r) {
  var C = {
    "label": "Carta Gantt",
    "cache": "cartagantt-",
    "prefixes": [
      "gantt_"
    ],
    "keys": [],
    "idb": []
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = C;
  else { r.CL_MANT = C; if (r.CLMant) r.CLMant.auto(C); }
})(typeof window !== 'undefined' ? window : globalThis);
