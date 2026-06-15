var AppController = {
    init: function () {
        this.ui = UIWindow.create();

        var self = this;
        this.ui.onClose = function () {
            try {
                self.saveSettings();
            } catch (e) {}
        };

        this.bind();
        this.loadPresets();
        this.loadSettings();
        this.ui.show();
    },

    bind: function () {
        var self = this;

        this.ui.runBtn.onClick = function () {
            self.run(false);
        };

        this.ui.dryRunBtn.onClick = function () {
            self.run(true);
        };

        this.ui.cancelBtn.onClick = function () {
            if (AppState.isRunning) {
                AppState.isCancelled = true;
                Helpers.appendLog(self.ui.logPanel, "[WARN] Cancel requested...");
                Helpers.setStatus(self.ui.logPanel, "[Stopping...]");
                Helpers.flushUI(self.ui);
            } else {
                self.saveSettings();
                self.ui.close();
            }
        };

        this.ui.saveLogBtn.onClick = function () {
            self.saveLogToFile();
        };

        this.ui.presetPanel.refresh.onClick = function () {
            self.loadPresets();

            var savedPreset = AppState.settings && AppState.settings.preset
                ? AppState.settings.preset
                : "";

            self.applyPresetSelection(savedPreset);
        };

        this.ui.inputPanel.browse.onClick = function () {
            self.pickInputFolder();
        };

        this.ui.inputPanel.excludeBtn.onClick = function () {
            self.openExcludeDialog();
        };

        this.ui.outputPanel.browse.onClick = function () {
            self.pickOutputFolder();
        };

        this.ui.outputPanel.radio1.onClick = function () {
            self.updateOutputUI();
        };

        this.ui.outputPanel.radio2.onClick = function () {
            self.updateOutputUI();
        };

        this.ui.outputPanel.radio3.onClick = function () {
            self.updateOutputUI();
        };

        Helpers.setStatus(this.ui.logPanel, "[Idle]");
        this.updateOutputUI();
        this.updateExcludeInfo();
    },

    buildLogExportText: function () {
        var lines = [];
        var now = new Date();
        var status = this.ui.logPanel.statusText ? this.ui.logPanel.statusText.text : "[Idle]";
        var progress = this.ui.progressPanel && this.ui.progressPanel.progressText
            ? this.ui.progressPanel.progressText.text
            : "";
        var logLines = Helpers.getLogLines(this.ui.logPanel);

        lines.push("Batch Export PDF Tool - Log Export");
        lines.push("Saved at: " + Helpers.formatTimestamp(now));
        lines.push("Status: " + status);

        if (progress) {
            lines.push("Progress: " + progress);
        }

        lines.push("Log lines: " + logLines.length);
        lines.push("");
        lines.push("===== LOG =====");

        if (logLines.length === 0) {
            lines.push("[No log entries]");
        } else {
            lines = lines.concat(logLines);
        }

        return lines.join("\r\n");
    },

    saveLogToFile: function () {
        var file = File.saveDialog("Save log as", "*.txt");
        var content;

        if (!file) {
            return;
        }

        if (!/\.txt$/i.test(file.name)) {
            file = new File(file.fsName + ".txt");
        }

        content = this.buildLogExportText();

        try {
            file.open("w");
            file.write(content);
            file.close();
        } catch (e) {
            try {
                if (file.opened) file.close();
            } catch (closeErr) {}
            alert("Cannot save log file");
        }
    },

    openExcludeDialog: function () {
        var currentText = this.ui.inputPanel.excludeFoldersText || "";
        var resultText = ExcludeDialog.open(currentText);

        if (resultText !== null) {
            this.ui.inputPanel.excludeFoldersText = resultText;
            this.updateExcludeInfo();
        }
    },

    updateExcludeInfo: function () {
        var names = this.parseExcludeFolders(this.ui.inputPanel.excludeFoldersText || "");
        var text = "No exclusions";

        if (names.length === 1) {
            text = "Excluded: 1";
        } else if (names.length > 1) {
            text = "Excluded: " + names.length;
        }

        this.ui.inputPanel.excludeInfo.text = text;
    },

    parseExcludeFolders: function (text) {
        var result = [];
        var map = {};
        var parts;
        var i;
        var name;
        var key;

        if (!text) {
            return result;
        }

        parts = String(text).split(",");

        for (i = 0; i < parts.length; i++) {
            name = parts[i];
            if (name === null || name === undefined) {
                continue;
            }

            name = String(name).replace(/^\s+|\s+$/g, "");
            if (!name) {
                continue;
            }

            key = name.toLowerCase();
            if (!map[key]) {
                map[key] = true;
                result.push(name);
            }
        }

        return result;
    },

    collectSettingsFromUI: function () {
        return {
            inputPath: this.ui.inputPanel.inputPath.text || "",
            includeSubfolders: this.ui.inputPanel.includeSub.value === true,
            excludeFoldersText: this.ui.inputPanel.excludeFoldersText || "",

            outputPath: this.ui.outputPanel.outputPath.text || "",
            overwrite: this.ui.outputPanel.overwriteChk.value === true,
            openFolder: this.ui.outputPanel.openFolderChk.value === true,

            outputMode: this.getOutputMode(),

            preset: this.ui.presetPanel.dropdown.selection
                ? this.ui.presetPanel.dropdown.selection.text
                : "",

            version: "1.0.0"
        };
    },

    applySettingsToUI: function (settings) {
        if (!settings) {
            return;
        }

        this.ui.inputPanel.inputPath.text = settings.inputPath || "";
        this.ui.inputPanel.includeSub.value = settings.includeSubfolders === true;
        this.ui.inputPanel.excludeFoldersText = settings.excludeFoldersText || "";

        this.ui.outputPanel.outputPath.text = settings.outputPath || "";
        this.ui.outputPanel.overwriteChk.value = settings.overwrite !== false;
        this.ui.outputPanel.openFolderChk.value = settings.openFolder !== false;

        this.applyOutputMode(settings.outputMode);
        this.applyPresetSelection(settings.preset);

        this.updateOutputUI();
        this.updateExcludeInfo();
    },

    applyOutputMode: function (mode) {
        var p = this.ui.outputPanel;

        p.radio1.value = mode === Constants.OUTPUT_MODE.NEXT_TO_SOURCE;
        p.radio2.value = mode === Constants.OUTPUT_MODE.FLAT;
        p.radio3.value = mode === Constants.OUTPUT_MODE.PRESERVE;

        if (!p.radio1.value && !p.radio2.value && !p.radio3.value) {
            p.radio3.value = true;
        }
    },

    applyPresetSelection: function (presetName) {
        var dd = this.ui.presetPanel.dropdown;
        var i;

        if (!dd || dd.items.length === 0) {
            return;
        }

        if (presetName) {
            for (i = 0; i < dd.items.length; i++) {
                if (dd.items[i].text === presetName) {
                    dd.selection = i;
                    return;
                }
            }
        }

        if (!dd.selection && dd.items.length > 0) {
            dd.selection = 0;
        }
    },

    loadSettings: function () {
        AppState.settings = SettingsService.load();
        this.applySettingsToUI(AppState.settings);
    },

    saveSettings: function () {
        AppState.settings = this.collectSettingsFromUI();
        SettingsService.save(AppState.settings);
    },

    pickInputFolder: function () {
        var folder = Folder.selectDialog("Select input folder");
        if (folder) {
            this.ui.inputPanel.inputPath.text = folder.fsName;
        }
    },

    pickOutputFolder: function () {
        var folder = Folder.selectDialog("Select output folder");
        if (folder) {
            this.ui.outputPanel.outputPath.text = folder.fsName;
        }
    },

    updateOutputUI: function () {
        var ui = this.ui.outputPanel;
        var needOutputFolder = !ui.radio1.value;

        ui.outputPath.enabled = needOutputFolder;
        ui.browse.enabled = needOutputFolder;
    },

    loadPresets: function () {
        var list = PresetService.getList();
        var dd = this.ui.presetPanel.dropdown;
        var prev = dd.selection ? dd.selection.text : null;

        dd.removeAll();

        for (var i = 0; i < list.length; i++) {
            dd.add("item", list[i]);
        }

        if (dd.items.length > 0) {
            for (var j = 0; j < dd.items.length; j++) {
                if (dd.items[j].text === prev) {
                    dd.selection = j;
                    return;
                }
            }
            dd.selection = 0;
        }
    },

    getOutputMode: function () {
        var p = this.ui.outputPanel;

        if (p.radio1.value) return Constants.OUTPUT_MODE.NEXT_TO_SOURCE;
        if (p.radio2.value) return Constants.OUTPUT_MODE.FLAT;
        return Constants.OUTPUT_MODE.PRESERVE;
    },

    getFlushInterval: function (totalFiles) {
        return Math.max(5, Math.floor(totalFiles * 0.02));
    },

    shouldFlushUI: function (index, totalFiles, flushInterval) {
        var current = index + 1;
        return (
            index === 0 ||
            current === totalFiles ||
            (current % flushInterval === 0)
        );
    },

    handleExportResult: function (result, outputFile, sourceFile, isDryRun, counters, logPanel) {
        if (result === "exported") {
            counters.successCount++;
            Helpers.appendLog(logPanel, "[DONE] " + outputFile.name);

        } else if (result === "overwritten") {
            counters.successCount++;
            counters.overwriteCount++;

            if (isDryRun) {
                Helpers.appendLog(logPanel, "[DRYRUN][OVERWRITE] " + outputFile.name);
            } else {
                Helpers.appendLog(logPanel, "[OVERWRITE] " + outputFile.name);
            }

        } else if (result === "skipped") {
            counters.skipCount++;
            Helpers.appendLog(logPanel, "[SKIP] " + outputFile.name + " (already exists)");

        } else if (result === "dryrun") {
            counters.successCount++;
            Helpers.appendLog(logPanel, "[DRYRUN] " + outputFile.name);

        } else if (result === "error") {
            counters.errorCount++;
            Helpers.appendLog(logPanel, "[ERROR] " + sourceFile.name);
        }
    },

    appendRunSummary: function (logPanel, totalFiles, counters, durationMs) {
        Helpers.appendLog(logPanel, "[INFO] Total: " + totalFiles);
        Helpers.appendLog(logPanel, "[INFO] Success: " + counters.successCount);
        Helpers.appendLog(logPanel, "[INFO] Skipped: " + counters.skipCount);
        Helpers.appendLog(logPanel, "[INFO] Overwrited: " + counters.overwriteCount);
        Helpers.appendLog(logPanel, "[INFO] Errors: " + counters.errorCount);
        Helpers.appendLog(logPanel, "[INFO] Duration: " + Helpers.formatDuration(durationMs));
    },

    setUIEnabled: function (enabled) {
        var ui = this.ui;
        var needOutputFolder = !ui.outputPanel.radio1.value;

        ui.runBtn.enabled = enabled;
        ui.dryRunBtn.enabled = enabled;

        ui.inputPanel.inputPath.enabled = enabled;
        ui.inputPanel.browse.enabled = enabled;
        ui.inputPanel.includeSub.enabled = enabled;
        ui.inputPanel.excludeBtn.enabled = enabled;

        ui.presetPanel.dropdown.enabled = enabled;
        ui.presetPanel.refresh.enabled = enabled;

        ui.outputPanel.radio1.enabled = enabled;
        ui.outputPanel.radio2.enabled = enabled;
        ui.outputPanel.radio3.enabled = enabled;

        ui.outputPanel.overwriteChk.enabled = enabled;
        ui.outputPanel.openFolderChk.enabled = enabled;

        ui.outputPanel.outputPath.enabled = enabled && needOutputFolder;
        ui.outputPanel.browse.enabled = enabled && needOutputFolder;

        ui.saveLogBtn.enabled = true;
    },

    beginRun: function (isDryRun) {
        AppState.isRunning = true;
        AppState.isCancelled = false;

        this.setUIEnabled(false);
        this.ui.cancelBtn.text = "Stop";

        if (isDryRun) {
            Helpers.setStatus(this.ui.logPanel, "[Dry Run]");
        }
    },

    endRun: function () {
        AppState.isRunning = false;
        AppState.isCancelled = false;

        this.setUIEnabled(true);
        this.ui.cancelBtn.text = "Cancel";
        this.updateOutputUI();
    },

    run: function (isDryRun) {
        var ui = this.ui;
        var startTime = new Date();
        var batchState = {
            flatNameCounts: {}
        };

        var inputPath;
        var recursive;
        var excludeFoldersText;
        var excludeFolderNames;
        var mode;
        var outputPathText;
        var overwrite;
        var openAfter;
        var preset;
        var inputFolder;
        var outputFolder;
        var files;
        var flushInterval;

        var counters = {
            successCount: 0,
            skipCount: 0,
            overwriteCount: 0,
            errorCount: 0
        };

        var cancelled = false;

        if (AppState.isRunning) {
            return;
        }

        this.saveSettings();
        this.beginRun(isDryRun);

        try {
            Helpers.clearLog(ui.logPanel);
            Helpers.setStatus(ui.logPanel, isDryRun ? "[Preparing Dry Run...]" : "[Preparing...]");
            Helpers.setProgress(ui.progressPanel, 0, 0);
            Helpers.flushUI(ui);

            inputPath = ui.inputPanel.inputPath.text;
            recursive = ui.inputPanel.includeSub.value;
            excludeFoldersText = ui.inputPanel.excludeFoldersText || "";
            excludeFolderNames = this.parseExcludeFolders(excludeFoldersText);

            mode = this.getOutputMode();
            outputPathText = ui.outputPanel.outputPath.text;
            overwrite = ui.outputPanel.overwriteChk.value;
            openAfter = ui.outputPanel.openFolderChk.value;

            preset = ui.presetPanel.dropdown.selection
                ? ui.presetPanel.dropdown.selection.text
                : null;

            if (!inputPath) {
                alert("Please select input folder");
                return;
            }

            if (!preset) {
                alert("Please select PDF preset");
                return;
            }

            inputFolder = new Folder(inputPath);

            if (!inputFolder.exists) {
                alert("Input folder does not exist");
                return;
            }

            if (mode !== Constants.OUTPUT_MODE.NEXT_TO_SOURCE) {
                if (!outputPathText) {
                    alert("Please select output folder");
                    return;
                }

                outputFolder = new Folder(outputPathText);
                if (!outputFolder.exists) {
                    try {
                        outputFolder.create();
                    } catch (e) {
                        alert("Output folder does not exist and cannot be created");
                        return;
                    }
                }
            }

            Helpers.appendLog(ui.logPanel, "[INFO] Run at: " + Helpers.formatTimestamp(startTime));
            if (isDryRun) {
                Helpers.appendLog(ui.logPanel, "[INFO] Mode: DRY RUN");
            }
            Helpers.appendLog(ui.logPanel, "[INFO] Scanning files...");
            if (excludeFolderNames.length > 0) {
                Helpers.appendLog(ui.logPanel, "[INFO] Excluding folders: " + excludeFolderNames.join(", "));
            }
            Helpers.setStatus(ui.logPanel, isDryRun ? "[Scanning files for dry run...]" : "[Scanning files...]");
            Helpers.flushUI(ui);

            files = FileScanner.scan(inputPath, recursive, excludeFolderNames);

            if (files.length === 0) {
                Helpers.appendLog(ui.logPanel, "[WARN] No .ai files found");
                Helpers.setStatus(ui.logPanel, "[Idle]");
                Helpers.setProgress(ui.progressPanel, 0, 0);
                Helpers.flushUI(ui);
                return;
            }

            flushInterval = this.getFlushInterval(files.length);

            Helpers.appendLog(ui.logPanel, "[INFO] Found " + files.length + " files");
            Helpers.appendLog(ui.logPanel, "[INFO] Output mode: " + mode);
            Helpers.appendLog(ui.logPanel, "[INFO] Preset: " + preset);
            Helpers.appendLog(ui.logPanel, "[INFO] UI flush interval: every " + flushInterval + " files");
            Helpers.setProgress(ui.progressPanel, 0, files.length);
            Helpers.setStatus(ui.logPanel, isDryRun ? "[Ready for dry run]" : "[Ready]");
            Helpers.flushUI(ui);

            for (var i = 0; i < files.length; i++) {
                var file;
                var outputFile;
                var result;

                if (AppState.isCancelled) {
                    cancelled = true;
                    Helpers.appendLog(ui.logPanel, "[WARN] Cancelled by user");
                    Helpers.setStatus(ui.logPanel, "[Stopped]");
                    Helpers.flushUI(ui);
                    break;
                }

                file = files[i];

                try {
                    outputFile = PathService.buildOutputFile(
                        file,
                        inputPath,
                        outputPathText,
                        mode,
                        batchState
                    );

                    Helpers.setStatus(
                        ui.logPanel,
                        isDryRun ? "[Dry Run] " + file.name : "[Running] " + file.name
                    );

                    result = ExportService.exportFile(file, {
                        outputPath: outputFile.fsName,
                        preset: preset,
                        overwrite: overwrite,
                        isDryRun: isDryRun
                    });

                    this.handleExportResult(
                        result,
                        outputFile,
                        file,
                        isDryRun,
                        counters,
                        ui.logPanel
                    );

                } catch (e2) {
                    counters.errorCount++;
                    Helpers.appendLog(ui.logPanel, "[ERROR] " + file.name + ": " + e2);
                }

                Helpers.setProgress(ui.progressPanel, i + 1, files.length);

                if (this.shouldFlushUI(i, files.length, flushInterval)) {
                    Helpers.flushUI(ui);
                }
            }

            this.appendRunSummary(
                ui.logPanel,
                files.length,
                counters,
                new Date().getTime() - startTime.getTime()
            );

            if (cancelled) {
                Helpers.appendLog(ui.logPanel, "[DONE] Stopped");
                Helpers.setStatus(ui.logPanel, "[Stopped]");
            } else {
                if (isDryRun) {
                    Helpers.appendLog(ui.logPanel, "[DONE] Dry Run Complete");
                } else {
                    Helpers.appendLog(ui.logPanel, "[DONE]");
                }
                Helpers.setStatus(ui.logPanel, "[Idle]");
            }

            Helpers.flushUI(ui);

            if (!isDryRun && !cancelled && openAfter) {
                try {
                    var folderToOpen = null;

                    if (mode === Constants.OUTPUT_MODE.NEXT_TO_SOURCE) {
                        folderToOpen = inputFolder;
                    } else {
                        folderToOpen = outputFolder || new Folder(outputPathText);
                    }

                    if (folderToOpen && folderToOpen.exists) {
                        folderToOpen.execute();
                    }
                } catch (e3) {
                    Helpers.appendLog(ui.logPanel, "[WARN] Cannot open folder: " + e3);
                    Helpers.flushUI(ui);
                }
            }

        } finally {
            this.endRun();
        }
    }
};