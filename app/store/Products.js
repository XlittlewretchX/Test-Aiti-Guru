Ext.define('TestApp.store.Products', {
    extend: 'Ext.data.Store',
    alias: 'store.products',
    model: 'TestApp.model.Product',
    data: [
        { id: 1, name: 'Кофеварка', description: 'Капельная кофеварка', price: 5999.9, qty: 5 },
        { id: 2, name: 'Чайник',    description: 'Электрочайник',        price: 1250.0, qty: 8 },
        { id: 3, name: 'Тостер',    description: 'Тостер на 2 ломтика',  price: 2401.5, qty: 12 },
        { id: 4, name: 'Миксер',    description: 'Ручной миксер',        price: 1799.9, qty: 3 },
        { id: 5, name: 'Блендер',   description: 'Стационарный блендер', price: 2100.0, qty: 0 }
    ]
});
