var PathService = {
    MODE_NEXT_TO_SOURCE: "next_to_source",
    MODE_FLAT: "flat",
    MODE_PRESERVE: "preserve",

    getOutputMode: function (outputPanel) {
        if (outputPanel.radio1.value) return this.MODE_NEXT_TO_SOURCE;
        if (outputPanel.radio2.value) return this.MODE_FLAT;
        return this.MODE_PRESERVE;
    },

    buildOutputPath: function (sourceFile, inputRootPath, outputRootPath, mode, batchState) {
        return this.buildOutputFile(sourceFile, inputRootPath, outputRootPath, mode, batchState);
    },

    buildOutputFile: function (sourceFile, inputRootPath, outputRootPath, mode, batchState) {
        var pdfName = sourceFile.displayName.replace(/\.ai$/i, ".pdf");

        if (mode === this.MODE_NEXT_TO_SOURCE) {
            return new File(sourceFile.fullName.replace(/\.ai$/i, ".pdf"));
        }

        if (!outputRootPath) {
            throw new Error("Output folder is required for this mode");
        }

        var outputRoot = new Folder(outputRootPath);
        if (!outputRoot.exists) {
            outputRoot.create();
        }

        if (mode === this.MODE_FLAT) {
            pdfName = this.resolveFlatPdfName(pdfName, batchState);
            return new File(outputRoot.fsName + "/" + pdfName);
        }

        if (mode === this.MODE_PRESERVE) {
            var sourceFolderPath = sourceFile.parent.fsName;
            var inputRootFs = new Folder(inputRootPath).fsName;

            var relativePath = this.getRelativePath(sourceFolderPath, inputRootFs);
            var targetFolderPath = outputRoot.fsName;

            if (relativePath) {
                targetFolderPath += "/" + relativePath;
            }

            var targetFolder = new Folder(targetFolderPath);
            this.ensureFolder(targetFolder);

            return new File(targetFolder.fsName + "/" + pdfName);
        }

        throw new Error("Unknown output mode: " + mode);
    },

    resolveFlatPdfName: function (pdfName, batchState) {
        var key;
        var count;
        var parts;

        if (!batchState) {
            return pdfName;
        }

        if (!batchState.flatNameCounts) {
            batchState.flatNameCounts = {};
        }

        key = String(pdfName).toLowerCase();

        if (batchState.flatNameCounts[key] === undefined) {
            batchState.flatNameCounts[key] = 0;
            return pdfName;
        }

        batchState.flatNameCounts[key]++;
        count = batchState.flatNameCounts[key];

        parts = this.splitFileName(pdfName);
        return parts.base + "(" + count + ")" + parts.ext;
    },

    splitFileName: function (fileName) {
        var idx = fileName.lastIndexOf(".");

        if (idx <= 0) {
            return {
                base: fileName,
                ext: ""
            };
        }

        return {
            base: fileName.substring(0, idx),
            ext: fileName.substring(idx)
        };
    },

    getRelativePath: function (fullPath, rootPath) {
        var normalize = function (s) {
            s = String(s).replace(/\\/g, "/");
            s = s.replace(/\/+$/, "");
            return s.toLowerCase();
        };

        var fullNorm = normalize(fullPath);
        var rootNorm = normalize(rootPath);

        if (fullNorm === rootNorm) {
            return "";
        }

        if (fullNorm.indexOf(rootNorm + "/") !== 0) {
            throw new Error("Source file is outside input root");
        }

        return fullPath.replace(/\\/g, "/").substring(rootPath.replace(/\\/g, "/").replace(/\/+$/, "").length + 1);
    },

    ensureFolder: function (folder) {
        if (folder.exists) return true;

        var parent = folder.parent;
        if (parent && !parent.exists) {
            this.ensureFolder(parent);
        }

        return folder.create();
    }
};