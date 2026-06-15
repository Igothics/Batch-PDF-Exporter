var PresetService = {
    getList: function () {
        var list = [];
        try {
            for (var i = 0; i < app.PDFPresetsList.length; i++) {
                list.push(app.PDFPresetsList[i]);
            }
        } catch (e) {}
        return list;
    }
};