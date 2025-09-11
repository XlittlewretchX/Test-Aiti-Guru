Ext.define("TestApp.view.products.ProductFormController", {
  extend: "Ext.app.ViewController",
  alias: "controller.productform",

  // вызывается при рендере формы — загружает запись и создаёт KeyNav для Esc
  onViewAfterRender: function(view) {
    var rec = view.getRecord && view.getRecord() || view.config && view.config.record;
    if (rec) {
      // безопасно загрузить запись в форму
      if (view.getForm && view.getForm().loadRecord) {
        view.getForm().loadRecord(rec);
      } else {
        var f = view.down && view.down('form');
        if (f && f.getForm) f.getForm().loadRecord(rec);
      }
    }

    try {
      // локальный KeyNav (работает когда есть фокус/мышь на элементе)
      if (view.getEl && view.getEl()) {
        view._keyNav = new Ext.util.KeyNav(view.getEl(), {
          esc: function() {
            if (view.close) view.close();
          },
          scope: view
        });
      }

      // глобальный слушатель на документе — чтобы Esc срабатывал независимо от фокуса
      if (Ext.util && Ext.util.KeyMap) {
        view._docKeyMap = new Ext.util.KeyMap(Ext.getDoc(), {
          key: 27, // ESC
          fn: function() {
            if (view.isVisible && view.isVisible()) {
              if (view.close) view.close();
            }
          },
          scope: view,
          stopEvent: false
        });
      } else {
        // fallback — прямой DOM-слушатель
        view._docKeyListener = Ext.getDoc().on('keydown', function(e) {
          if (e.getKey && e.getKey() === e.ESC) {
            if (view.isVisible && view.isVisible()) {
              if (view.close) view.close();
            }
          }
        });
      }
    } catch (e) {
      // noop
    }
  },

  // убрать KeyNav/KeyMap/слушатель при уничтожении
  onViewBeforeDestroy: function(view) {
    if (view._keyNav && view._keyNav.destroy) {
      view._keyNav.destroy();
      view._keyNav = null;
    }
    if (view._docKeyMap && view._docKeyMap.destroy) {
      view._docKeyMap.destroy();
      view._docKeyMap = null;
    }
    if (view._docKeyListener && Ext.getDoc && Ext.getDoc().un) {
      Ext.getDoc().un('keydown', view._docKeyListener.fn, view._docKeyListener.scope);
      view._docKeyListener = null;
    }
  },

  onSaveClick: function() {
    var view = this.getView();
    var form = view.getForm();
    var rec = view.getRecord() || view.config.record;
    if (!rec) return view.close();

    if (form.isValid()) {
      var vals = form.getValues();
      var changed = false;
      var newPrice = parseFloat(vals.price);
      var newQty = parseInt(vals.qty, 10);

      if (rec.get("price") !== newPrice) {
        rec.set("price", newPrice);
        changed = true;
      }
      if (rec.get("qty") !== newQty) {
        rec.set("qty", newQty);
        changed = true;
      }

      if (changed) {
        Ext.Msg.alert("Изменения", "Обнаружены изменения. Данные сохранены.");
        rec.commit();
      } else {
        Ext.Msg.alert("Без изменений", "Данные не изменились.");
      }
      view.close();
    }
  },

  onCancelClick: function() {
    this.getView().close();
  }
});
