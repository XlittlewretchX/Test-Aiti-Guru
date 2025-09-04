Ext.define("TestApp.view.login.LoginController", {
  extend: "Ext.app.ViewController",
  alias: "controller.login",

  onLogin: function (btn) {
    var form = btn.up("form");
    var vals = form.getValues();
    var login = vals.login;
    var password = vals.password;

    if (login === "admin" && password === "padmin") {
      btn.up("viewport").destroy();
      Ext.create("TestApp.view.main.Main");
    } else {
      Ext.Msg.alert("Ошибка", "Неверный логин или пароль.");
    }
  },

  onSpecialKey: function (field, e) {
  console.log("SpecialKey event triggered"); // Проверка вызова
  if (e.getKey() === e.ENTER) {
    var form = field.up("form"); // Получаем форму
    if (form && form.isValid()) { // Проверяем валидность формы
      var btn = form.down("button[formBind]"); // Находим кнопку с formBind
      if (btn) {
        this.onLogin(btn); // Вызываем метод onLogin с кнопкой
      }
    }
  }
}
});
