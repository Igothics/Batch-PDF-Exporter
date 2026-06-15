var LogPanel = {
    create: function (parent) {
        var p = parent.add("panel", undefined, "Log");
        p.orientation = "column";
        p.alignChildren = ["fill", "top"];
        p.alignment = ["fill", "top"];

        p.statusText = p.add("statictext", undefined, "[Idle]");
        p.statusText.alignment = ["fill", "top"];

        p.logBox = p.add("listbox", undefined, [], {
            multiselect: false
        });
        p.logBox.alignment = ["fill", "fill"];
        p.logBox.preferredSize.height = 200;

        return p;
    }
};