Ext.application({
    name: 'TestApp',
    extend: 'TestApp.Application',

    requires: [
        'TestApp.view.login.Login'
    ],

    mainView: 'TestApp.view.login.Login'
});
