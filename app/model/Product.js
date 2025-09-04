Ext.define('TestApp.model.Product', {
    extend: 'Ext.data.Model',
    fields: [
        { name: 'id',       type: 'int' },
        { name: 'name',     type: 'string' },
        { name: 'description', type: 'string' },
        { name: 'price',    type: 'number' },
        { name: 'qty',      type: 'int' }
    ]
});
