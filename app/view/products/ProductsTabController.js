Ext.define("TestApp.view.products.ProductsTabController", {
  extend: "Ext.app.ViewController",
  alias: "controller.products",

  onCellClick: function(view, td, cellIndex, record, tr, rowIndex, e) {
    var grid = (view && view.ownerGrid) || (view && view.up && view.up('grid')) || view;
    if (!grid) return;

    var headerContainer = grid.getHeaderContainer && grid.getHeaderContainer();
    var col = headerContainer && headerContainer.getHeaderAtIndex
      ? headerContainer.getHeaderAtIndex(cellIndex)
      : null;

    if (col && col.dataIndex === "name") {
      this.openProductForm(record);
    }
  },

  onRowDblClick: function(view, record) {
    var grid = (view && view.ownerGrid) || (view && view.up && view.up('grid')) || view;
    if (!record && grid) {
      var args = Array.prototype.slice.call(arguments);
      record = args[1] || args[0] && args[0].getSelection && args[0].getSelection()[0];
    }
    if (record) {
      this.openProductForm(record);
    }
  },

  openProductForm: function(record) {
    if (!record) return;
    var win = Ext.create("TestApp.view.products.ProductForm");
    win.show();
    if (win.getForm) {
      try {
        win.getForm().loadRecord(record);
      } catch (err) {
        var f = win.down && win.down('form');
        if (f && f.getForm) f.getForm().loadRecord(record);
      }
    } else {
      var f = win.down && win.down('form');
      if (f && f.getForm) f.getForm().loadRecord(record);
    }
  },

  onFilterEnter: function(field, e) {
    if (e.getKey && e.getKey() === e.ENTER) {
      this.applyFilters();
    }
  },

  applyFilters: function() {
    var grid = this.lookupReference("grid");
    var store = grid.getStore();
    var idVal = (this.lookupReference("idFilter").getValue() || "").trim();
    var nameVal = (this.lookupReference("nameFilter").getValue() || "").trim();

    store.clearFilter();

    if (idVal) {
      var idNum = parseInt(idVal, 10);
      store.addFilter({
        id: "idExact",
        filterFn: function(rec) {
          return rec.get("id") === idNum;
        }
      });
    }
    if (nameVal) {
      var rx = new RegExp(Ext.String.escapeRegex(nameVal), "i");
      store.addFilter({
        id: "nameContains",
        filterFn: function(rec) {
          return rx.test(rec.get("name"));
        }
      });
    }
  },

  onResetFilters: function() {
    var grid = this.lookupReference("grid");
    grid.getStore().clearFilter();
    this.lookupReference("idFilter").reset();
    this.lookupReference("nameFilter").reset();
  }
});
