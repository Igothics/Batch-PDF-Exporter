var ExportService = {
    exportFile: function (file, options) {
        var doc = null;
        var result = "exported";

        try {
            var outFile = new File(options.outputPath);

            if (outFile.exists) {
                if (!options.overwrite) {
                    return "skipped";
                } else {
                    result = "overwritten";
                }
            }

            // Dry run: chỉ simulate, không open/save file thật
            if (options.isDryRun) {
                if (result === "overwritten") {
                    return "overwritten";
                }
                return "dryrun";
            }

            doc = app.open(file);

            var pdfOptions = new PDFSaveOptions();
            pdfOptions.pDFPreset = options.preset;

            doc.saveAs(outFile, pdfOptions);

            return result;

        } catch (e) {
            return "error";
        } finally {
            if (doc) {
                try {
                    doc.close(SaveOptions.DONOTSAVECHANGES);
                } catch (closeErr) {}
            }
        }
    }
};