var InputPanel = {
    create: function (parent, panelWidth, marginX, marginTop, marginBottom) {
        var p = parent.add("panel", undefined, "Input group");
        p.orientation = "column";
        p.alignChildren = ["fill", "top"];
        p.alignment = ["left", "top"];
        p.preferredSize.width = panelWidth;
        p.margins = [marginX, marginTop, marginX, marginBottom];

        p.browseBtnWidth = 40;
        p.excludeBtnWidth = 40;

        // Row 1: path field + browse button
        p.pathGroup = p.add("group");
        p.pathGroup.orientation = "row";
        p.pathGroup.alignChildren = ["left", "center"];
        p.pathGroup.alignment = ["fill", "top"];
        p.pathGroup.spacing = 8;

        p.inputPath = p.pathGroup.add("edittext", undefined, "");
        p.inputPath.alignment = ["fill", "center"];

        p.browse = p.pathGroup.add("button", undefined, "...");
        p.browse.alignment = ["right", "center"];
        p.browse.preferredSize.width = p.browseBtnWidth;

        // Row 2: include subfolders + exclude info + exclude button
        p.optionGroup = p.add("group");
        p.optionGroup.orientation = "row";
        p.optionGroup.alignChildren = ["left", "center"];
        p.optionGroup.alignment = ["fill", "top"];
        p.optionGroup.spacing = 8;

        p.includeSub = p.optionGroup.add("checkbox", undefined, "Include subfolders");
        p.includeSub.alignment = ["left", "center"];

        p.optionSpacer = p.optionGroup.add("group");
        p.optionSpacer.alignment = ["fill", "fill"];

        p.excludeInfo = p.optionGroup.add("statictext", undefined, "No exclusions");
        p.excludeInfo.alignment = ["right", "center"];

        p.excludeBtn = p.optionGroup.add("button", undefined, "...");
        p.excludeBtn.helpTip = "Edit excluded folders";
        p.excludeBtn.alignment = ["right", "center"];
        p.excludeBtn.preferredSize.width = p.excludeBtnWidth;

        // Hidden storage for exclude text
        p.excludeFoldersText = "";

        return p;
    }
};