Ext.define("TestApp.view.products.ProductForm", {
  extend: "Ext.form.Panel",
  xtype: "productform",

  controller: "productform",

  bodyPadding: 12,
  modal: true,
  floating: true,
  width: 460,
  closable: true,
  defaultType: "textfield",
  title: "Карточка товара",

  layout: "anchor",
  defaults: {
    anchor: "100%"
  },

  config: { record: null },

  // --- изменено: делегируем afterrender/beforedestroy контроллеру ---
  listeners: {
    afterrender: "onViewAfterRender",
    beforedestroy: "onViewBeforeDestroy"
  },

  items: [
    { name: "id", fieldLabel: "ID", readOnly: true },
    { name: "name", fieldLabel: "Название", readOnly: true },
    {
      name: "description",
      xtype: "textarea",
      fieldLabel: "Описание",
      readOnly: true
    },
    {
      name: "price",
      xtype: "numberfield",
      fieldLabel: "Цена",
      allowBlank: false,
      minValue: 0,
      validator: TestApp.util.Validators.nonNegativeFloat
    },
    {
      name: "qty",
      xtype: "numberfield",
      fieldLabel: "Количество",
      allowBlank: false,
      minValue: 0,
      validator: TestApp.util.Validators.nonNegativeInt
    }
  ],

  buttons: [
    { text: "Сохранить", formBind: true, handler: "onSaveClick" },
    { text: "Отмена", handler: "onCancelClick" }
  ]
});
