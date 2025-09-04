Ext.define("TestApp.view.main.Main", {
  extend: "Ext.container.Viewport",
  xtype: "mainview",
  controller: "main",

  layout: "fit",

  items: [
    {
      xtype: "panel",
      layout: "border",

      title: "Главное окно",
      header: {
        titleAlign: "center",
      },

      tbar: [
        {
          text: "Товары",
          iconCls: "x-fa fa-cubes",
          handler: "onOpenProducts",
        },
        "->",
        {
          text: "Выход",
          iconCls: "x-fa fa-sign-out",
          handler: "onLogout",
        },
      ],

      items: [
        {
          region: "center",
          xtype: "tabpanel",
          itemId: "centerTabs",
          listeners: {
            remove: "updateWelcomeTab",
          },
          items: [
            {
              xtype: "panel",
              title: "Добро пожаловать",
              html: '<div style="padding:20px; font-size:16px;">Добро пожаловать! Нажмите «Товары», чтобы открыть список.</div>',
            },
          ],
        },
      ],
    },
  ],
});
