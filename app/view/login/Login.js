Ext.define("TestApp.view.login.Login", {
  extend: "Ext.container.Viewport",
  xtype: "loginview",
  controller: "login",

  layout: "center",

  items: [
    {
      xtype: "form",
      reference: "loginForm",
      width: 360,
      bodyPadding: 16,
      title: "Вход",
      defaultType: "textfield",
      defaults: { allowBlank: false, anchor: "100%" },

      items: [
        {
          fieldLabel: "Логин",
          name: "login",
          validator: TestApp.util.Validators.nonEmpty,
          listeners: {
            specialkey: "onSpecialKey",
            scope: "controller"
          }
        },
        {
          fieldLabel: "Пароль",
          name: "password",
          inputType: "password",
          validator: TestApp.util.Validators.nonEmpty,
          listeners: {
            specialkey: "onSpecialKey",
            scope: "controller"
          }
        },
      ],

      buttons: [
        {
          text: "Вход",
          formBind: true,
          handler: "onLogin",
        },
      ],
    },
  ],
});
