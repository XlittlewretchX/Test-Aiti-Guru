Ext.define("TestApp.util.Validators", {
  singleton: true,

  nonEmpty: function(v) {
    return Ext.String.trim(String(v || "")) ? true : "Поле обязательно";
  },

  nonNegativeFloat: function(v) {
    if (v === "" || v === null || v === undefined) return "Введите число ≥ 0";
    var n = parseFloat(v);
    return isFinite(n) && n >= 0 ? true : "Введите число ≥ 0";
  },

  nonNegativeInt: function(v) {
    if (v === "" || v === null || v === undefined) return "Введите целое ≥ 0";
    var n = Number(v);
    return isFinite(n) && n >= 0 && Math.floor(n) === n
      ? true
      : "Введите целое ≥ 0";
  }
});
