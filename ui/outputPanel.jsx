var OutputPanel = {
    create: function (parent, marginX, marginTop, marginBottom) {
        var p = parent.add("panel", undefined, "Output group");
        p.orientation = "column";
        p.alignChildren = ["fill", "top"];
        p.alignment = ["fill", "top"];
        p.margins = [marginX, marginTop, marginX, marginBottom];

        // =========================
        // Manual tweak values
        // =========================
        p.leftColWidth = 506;
        p.rightSpacerWidth = 40;
        p.browseBtnWidth = 40;

        // Main row: left column + right column
        p.mainGroup = p.add("group");
        p.mainGroup.orientation = "row";
        p.mainGroup.alignChildren = ["left", "top"];
        p.mainGroup.alignment = ["fill", "top"];
        p.mainGroup.spacing = 0;

        // =========================
        // LEFT COLUMN
        // =========================
        p.leftCol = p.mainGroup.add("group");
        p.leftCol.orientation = "column";
        p.leftCol.alignChildren = ["fill", "top"];
        p.leftCol.alignment = ["left", "top"];
        p.leftCol.preferredSize.width = p.leftColWidth;
        p.leftCol.minimumSize.width = p.leftColWidth;
        p.leftCol.maximumSize.width = p.leftColWidth;

        // Row 1: output path + browse
        p.pathGroup = p.leftCol.add("group");
        p.pathGroup.orientation = "row";
        p.pathGroup.alignChildren = ["left", "center"];
        p.pathGroup.alignment = ["fill", "top"];
        p.pathGroup.spacing = 8;

        p.outputPath = p.pathGroup.add("edittext", undefined, "");
        p.outputPath.alignment = ["fill", "center"];

        p.browse = p.pathGroup.add("button", undefined, "...");
        p.browse.alignment = ["right", "center"];
        p.browse.preferredSize.width = p.browseBtnWidth;

        // Row 2, 3: checkboxes
        p.overwriteChk = p.leftCol.add("checkbox", undefined, "Overwrite existing PDFs");
        p.overwriteChk.alignment = ["left", "top"];

        p.openFolderChk = p.leftCol.add("checkbox", undefined, "Open folder after export");
        p.openFolderChk.alignment = ["left", "top"];

        // =========================
        // RIGHT COLUMN
        // =========================
        p.rightCol = p.mainGroup.add("group");
        p.rightCol.orientation = "row";
        p.rightCol.alignChildren = ["left", "top"];
        p.rightCol.alignment = ["left", "top"];
        p.rightCol.spacing = 0;

        // Spacer để đẩy cụm radio sang phải
        p.rightSpacer = p.rightCol.add("group");
        p.rightSpacer.preferredSize.width = p.rightSpacerWidth;

        // Radio column
        p.radioCol = p.rightCol.add("group");
        p.radioCol.orientation = "column";
        p.radioCol.alignChildren = ["left", "top"];
        p.radioCol.alignment = ["left", "top"];

        p.radio1 = p.radioCol.add("radiobutton", undefined, "Next to source");
        p.radio2 = p.radioCol.add("radiobutton", undefined, "Flat output");
        p.radio3 = p.radioCol.add("radiobutton", undefined, "Preserve structure");

        p.radio1.value = true;

        return p;
    }
};