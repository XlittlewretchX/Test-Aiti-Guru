Ext.define("TestApp.view.main.MainController", {
  extend: "Ext.app.ViewController",
  alias: "controller.main",

  onOpenProducts: function (btn) {
    var tabs = btn.up("panel").down("#centerTabs");
    var newTab = Ext.create("TestApp.view.products.ProductsTab", {
      title: "Товары",
      closable: true,
    });
    tabs.add(newTab);
    tabs.setActiveTab(newTab);

    this.updateWelcomeTab(tabs);
  },

  onLogout: function (btn) {
    Ext.Msg.show({
      title: "Выход",
      message: "Вы действительно хотите выйти?",
      buttons: Ext.Msg.YESNO,
      buttonText: {
        yes: "Да",
        no: "Нет",
      },
      icon: Ext.Msg.QUESTION,
      fn: function (choice) {
        if (choice === "yes") {
          btn.up("viewport").destroy();
          var loginView = Ext.create("TestApp.view.login.Login");
          var f = loginView.down("form");
          if (f) f.getForm().reset();
        }
      },
    });
  },

  updateWelcomeTab: function (tabs) {
    var welcomeTab = tabs.down("panel[title='Добро пожаловать']");
    var otherTabs = tabs.items.filter(function (tab) {
      return tab.title !== "Добро пожаловать";
    });

    if (otherTabs.length === 0) {
      if (!welcomeTab) {
        tabs.add({
          xtype: "panel",
          title: "Добро пожаловать",
          html: '<div style="padding:20px; font-size:16px;">Добро пожаловать! Нажмите «Товары», чтобы открыть список.</div>',
        });
      }
    } else if (welcomeTab) {
      tabs.remove(welcomeTab, true);
    }
  },
});
