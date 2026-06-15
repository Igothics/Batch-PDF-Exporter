var PresetPanel = {
    create: function (parent, panelWidth, marginX, marginTop, marginBottom) {
        var p = parent.add("panel", undefined, "PDF Preset");
        p.orientation = "column";
        p.alignChildren = ["fill", "top"];
        p.alignment = ["left", "top"];
        p.preferredSize.width = panelWidth;
        p.margins = [marginX, marginTop, marginX, marginBottom];

        p.dropdown = p.add("dropdownlist", undefined, []);
        p.dropdown.alignment = ["fill", "top"];

        p.refresh = p.add("button", undefined, "Refresh");
        p.refresh.alignment = ["center", "top"];

        return p;
    }
};