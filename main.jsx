#target illustrator
(function () {
    var base = File($.fileName).parent;

    function cookPath(path) {
        return base + "/" + path;
    }
    
    // ===== CORE =====
    $.evalFile(cookPath("core/constants.jsx"));
    $.evalFile(cookPath("core/state.jsx"));
    $.evalFile(cookPath("core/helpers.jsx"));
    $.evalFile(cookPath("core/presetService.jsx"));
    $.evalFile(cookPath("core/json2.jsx"));
    $.evalFile(cookPath("core/settingsService.jsx"));
    $.evalFile(cookPath("core/fileScanner.jsx"));
    $.evalFile(cookPath("core/exportService.jsx"));
    $.evalFile(cookPath("core/pathService.jsx"));

    // ===== UI =====
    $.evalFile(cookPath("ui/inputPanel.jsx"));
    $.evalFile(cookPath("ui/presetPanel.jsx"));
    $.evalFile(cookPath("ui/outputPanel.jsx"));
    $.evalFile(cookPath("ui/progressPanel.jsx"));
    $.evalFile(cookPath("ui/logPanel.jsx"));
    $.evalFile(cookPath("ui/excludeDialog.jsx"));
    $.evalFile(cookPath("ui/window.jsx"));

    // ===== APP =====
    $.evalFile(cookPath("app/controller.jsx"));

    // init
    AppController.init();
})();