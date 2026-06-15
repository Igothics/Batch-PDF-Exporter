var UIWindow = {
    create: function () {
        var w = new Window("dialog", "Batch Export PDF Tool - v1.0.0");
        w.orientation = "column";
        w.alignChildren = ["fill", "top"];
        w.preferredSize.width = 720;
        w.minimumSize.width = 720;

        // Shared layout constants
        w.panelMarginX = 12;
        w.panelMarginTop = 20;
        w.panelMarginBottom = 12;

        w.topGroupSpacing = 12;
        w.inputPanelWidth = 440;
        w.presetPanelWidth = 220;

        // Top row: Input panel + Preset panel
        w.topGroup = w.add("group");
        w.topGroup.orientation = "row";
        w.topGroup.alignChildren = ["left", "fill"];
        w.topGroup.alignment = ["fill", "top"];
        w.topGroup.spacing = w.topGroupSpacing;

        w.inputPanel = InputPanel.create(
            w.topGroup,
            w.inputPanelWidth,
            w.panelMarginX,
            w.panelMarginTop,
            w.panelMarginBottom
        );

        w.presetPanel = PresetPanel.create(
            w.topGroup,
            w.presetPanelWidth,
            w.panelMarginX,
            w.panelMarginTop,
            w.panelMarginBottom
        );

        w.outputPanel = OutputPanel.create(
            w,
            w.panelMarginX,
            w.panelMarginTop,
            w.panelMarginBottom
        );

        w.progressPanel = ProgressPanel.create(w);
        w.logPanel = LogPanel.create(w);

        w.actionGroup = w.add("group");
        w.actionGroup.orientation = "row";
        w.actionGroup.alignChildren = ["left", "center"];
        w.actionGroup.alignment = ["fill", "top"];
        w.actionGroup.spacing = 10;

        // Save Log bên trái
        w.saveLogBtn = w.actionGroup.add("button", undefined, "Save Log");

        // Spacer ở giữa
        w.actionSpacer = w.actionGroup.add("group");
        w.actionSpacer.alignment = ["fill", "fill"];

        // Group riêng cho cụm nút bên phải
        w.rightBtnGroup = w.actionGroup.add("group");
        w.rightBtnGroup.orientation = "row";
        w.rightBtnGroup.alignChildren = ["left", "center"];
        w.rightBtnGroup.alignment = ["right", "center"];
        w.rightBtnGroup.spacing = 10;

        // Buttons bên phải
        w.cancelBtn = w.rightBtnGroup.add("button", undefined, "Cancel");
        w.dryRunBtn = w.rightBtnGroup.add("button", undefined, "Dry Run");
        w.runBtn = w.rightBtnGroup.add("button", undefined, "Run");

        return w;
    }
};