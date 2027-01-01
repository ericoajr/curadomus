/*
 * Escolas das listas de material (listas-material.json).
 * O JSON traz o nome curto gravado no promobot ("Monte Real"); aqui fica o nome
 * de exibição e o identificador usado no link (?escola=monte-real).
 * Escola nova sem entrada em NOMES aparece com o nome do JSON mesmo.
 */
(function () {
  const NOMES = {
    "monte-real": "Colégio Monte Real",
    "sancta-familia": "Schola Sancta Familia",
  };

  function slug(escola) {
    return String(escola || "")
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  function nome(escola) {
    return NOMES[slug(escola)] || escola || "";
  }

  // Ordem das turmas dentro do segmento: "2º ano" → 2; "Infantil III" → 3; o resto no fim.
  const ROMANOS = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6 };
  function ordem(titulo) {
    const t = String(titulo || "").trim().toLowerCase();
    const n = t.match(/^(\d+)/) || t.match(/\b(\d+)\b/);
    if (n) return +n[1];
    const r = t.match(/\b(i{1,3}|iv|v|vi)\b/);
    return r ? ROMANOS[r[1]] : 1000;
  }

  window.CuraEscolas = { slug, nome, ordem };
})();
