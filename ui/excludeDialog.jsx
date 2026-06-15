var ExcludeDialog = {
    open: function (initialText) {
        var w = new Window("dialog", "Exclude folders");
        w.orientation = "column";
        w.alignChildren = ["fill", "top"];
        w.spacing = 10;
        w.margins = 16;
        w.preferredSize.width = 300;
        w.minimumSize.width = 300;

        w.label = w.add("statictext", undefined, "Exclude folders:");
        w.label.alignment = ["left", "top"];

        w.note = w.add("statictext", undefined, "Use commas to separate folder names");
        w.note.alignment = ["left", "top"];

        w.input = w.add("edittext", undefined, initialText || "");
        w.input.alignment = ["fill", "top"];

        w.btnGroup = w.add("group");
        w.btnGroup.orientation = "row";
        w.btnGroup.alignChildren = ["right", "center"];
        w.btnGroup.alignment = ["fill", "top"];
        w.btnGroup.spacing = 10;

        w.btnSpacer = w.btnGroup.add("group");
        w.btnSpacer.alignment = ["fill", "fill"];

        w.cancelBtn = w.btnGroup.add("button", undefined, "Cancel", { name: "cancel" });
        w.okBtn = w.btnGroup.add("button", undefined, "OK", { name: "ok" });

        w.resultText = null;

        w.okBtn.onClick = function () {
            w.resultText = w.input.text || "";
            w.close(1);
        };

        w.cancelBtn.onClick = function () {
            w.close(0);
        };

        var result = w.show();
        if (result == 1) {
            return w.resultText;
        }

        return null;
    }
};