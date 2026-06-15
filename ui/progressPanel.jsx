var ProgressPanel = {
    create: function (parent) {
        var g = parent.add("group");
        g.orientation = "column";
        g.alignChildren = ["fill", "center"];
        g.alignment = ["fill", "top"];
        g.spacing = 6;

        g.progressText = g.add("statictext", undefined, "Processing 0 / 0 files (0%)");
        g.progressText.alignment = ["fill", "center"];
        g.progressText.justify = "center";

        g.progressBar = g.add("progressbar", undefined, 0, 100);
        g.progressBar.alignment = ["fill", "center"];

        return g;
    }
};