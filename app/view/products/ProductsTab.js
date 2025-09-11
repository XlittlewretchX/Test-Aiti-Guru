Ext.define("TestApp.view.products.ProductsTab", {
  extend: "Ext.panel.Panel",
  xtype: "productstab",
  controller: "products",
  layout: "fit",

  items: [
    {
      xtype: "grid",
      reference: "grid",
      store: { type: "products" },
      columnLines: true,

      dockedItems: [
        {
          xtype: "toolbar",
          dock: "top",
          items: [
            {
              xtype: "textfield",
              fieldLabel: "ID",
              reference: "idFilter",
              width: 240,
              enableKeyEvents: true,
              listeners: { specialkey: "onFilterEnter" },
            },
            {
              xtype: "textfield",
              fieldLabel: "Имя",
              reference: "nameFilter",
              width: 320,
              enableKeyEvents: true,
              listeners: { specialkey: "onFilterEnter" },
            },
            "->",
            { text: "Сброс фильтров", handler: "onResetFilters" },
          ],
        },
      ],

      columns: [
        { text: "ID", dataIndex: "id", width: 80 },
        {
          text: "Имя",
          dataIndex: "name",
          flex: 1,
          renderer: function (v) {
            return (
              '<span style="text-decoration:underline;cursor:pointer;">' +
              Ext.String.htmlEncode(v) +
              "</span>"
            );
          },
        },
        { text: "Описание", dataIndex: "description", flex: 1.5 },
        {
          text: "Цена",
          dataIndex: "price",
          width: 120,
          renderer: Ext.util.Format.numberRenderer("0.00"),
        },
        {
          text: "Кол-во",
          dataIndex: "qty",
          width: 110,
          renderer: function (v, meta) {
            if (v === 0) meta.tdStyle = "color:red;font-weight:bold;";
            return v;
          },
        },
      ],

      listeners: { cellclick: "onCellClick", rowdblclick: "onRowDblClick" },
    },
  ],
});
