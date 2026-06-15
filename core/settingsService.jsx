var SettingsService = {
    getDefault: function () {
        return {
            inputPath: "",
            includeSubfolders: false,
            excludeFoldersText: "",

            outputPath: "",
            overwrite: true,
            openFolder: true,

            outputMode: Constants.OUTPUT_MODE.PRESERVE,
            preset: "",

            version: "1.0.0"
        };
    },

    getFile: function () {
        return new File(Folder.userData + "/BatchPDFExporter/settings.json");
    },

    ensureFolder: function () {
        var folder = new Folder(Folder.userData + "/BatchPDFExporter");
        if (!folder.exists) {
            folder.create();
        }
    },

    normalize: function (data) {
        var def = this.getDefault();
        var out = {};
        var key;

        if (!data) {
            return def;
        }

        for (key in def) {
            out[key] = def[key];
        }

        for (key in data) {
            out[key] = data[key];
        }

        if (
            out.outputMode !== Constants.OUTPUT_MODE.NEXT_TO_SOURCE &&
            out.outputMode !== Constants.OUTPUT_MODE.FLAT &&
            out.outputMode !== Constants.OUTPUT_MODE.PRESERVE
        ) {
            out.outputMode = Constants.OUTPUT_MODE.PRESERVE;
        }

        if (typeof out.excludeFoldersText !== "string") {
            out.excludeFoldersText = "";
        }

        return out;
    },

    load: function () {
        var file = this.getFile();
        var data = null;
        var parsed = null;

        try {
            if (!file.exists) {
                return this.getDefault();
            }

            file.open("r");
            data = file.read();
            file.close();

            if (!data || data === "") {
                return this.getDefault();
            }

            parsed = JSON.parse(data);
            return this.normalize(parsed);

        } catch (e) {
            try {
                if (file.opened) file.close();
            } catch (closeErr) {}

            return this.getDefault();
        }
    },

    save: function (settings) {
        var file = this.getFile();
        var safeSettings = this.normalize(settings);

        try {
            this.ensureFolder();

            file.open("w");
            file.write(JSON.stringify(safeSettings));
            file.close();

            return true;
        } catch (e) {
            try {
                if (file.opened) file.close();
            } catch (closeErr) {}

            return false;
        }
    }
};