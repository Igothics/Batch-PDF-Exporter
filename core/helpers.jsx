var Helpers = {
    ensureLogBuffer: function (ui) {
        if (!ui._logLines) {
            ui._logLines = [];
        }
    },

    renderLog: function (ui) {
        var i;
        this.ensureLogBuffer(ui);

        ui.logBox.removeAll();

        for (i = 0; i < ui._logLines.length; i++) {
            ui.logBox.add("item", ui._logLines[i]);
        }

        if (ui.logBox.items.length > 0) {
            ui.logBox.selection = ui.logBox.items[ui.logBox.items.length - 1];
        }
    },

    appendLog: function (ui, msg) {
        this.ensureLogBuffer(ui);
        ui._logLines.push(msg);

        if (ui.logBox) {
            ui.logBox.add("item", msg);
            if (ui.logBox.items.length > 0) {
                ui.logBox.selection = ui.logBox.items[ui.logBox.items.length - 1];
            }
        }
    },

    replaceLastLog: function (ui, msg) {
        this.ensureLogBuffer(ui);

        if (ui._logLines.length === 0) {
            this.appendLog(ui, msg);
            return;
        }

        ui._logLines[ui._logLines.length - 1] = msg;

        if (ui.logBox && ui.logBox.items && ui.logBox.items.length > 0) {
            ui.logBox.items[ui.logBox.items.length - 1].text = msg;
            ui.logBox.selection = ui.logBox.items[ui.logBox.items.length - 1];
        } else {
            this.renderLog(ui);
        }
    },

    log: function (ui, msg) {
        this.appendLog(ui, msg);
    },

    clearLog: function (ui) {
        ui._logLines = [];
        if (ui.logBox) {
            ui.logBox.removeAll();
        }
    },

    getLogLines: function (ui) {
        this.ensureLogBuffer(ui);
        return ui._logLines.slice(0);
    },

    getLogText: function (ui) {
        var lines = this.getLogLines(ui);
        return lines.join("\r\n");
    },

    setStatus: function (ui, msg) {
        if (ui.statusText) {
            ui.statusText.text = msg || "[Idle]";
        }
    },

    setProgress: function (ui, current, total) {
        var safeTotal = total || 0;
        var percent = safeTotal > 0 ? Math.round((current / safeTotal) * 100) : 0;

        ui.progressText.text = "Processing " + current + " / " + safeTotal + " files (" + percent + "%)";
        ui.progressBar.maxvalue = safeTotal > 0 ? safeTotal : 1;
        ui.progressBar.value = current;
    },

    flushUI: function (win) {
        try { win.update(); } catch (e) {}
        $.sleep(1);
    },

    flushUIHeavy: function (win) {
        try { win.layout.layout(true); } catch (e) {}
        try { win.update(); } catch (e2) {}
        $.sleep(1);
    },

    pad2: function (n) {
        return (n < 10 ? "0" : "") + n;
    },

    formatTimestamp: function (d) {
        return d.getFullYear() + "-" +
            this.pad2(d.getMonth() + 1) + "-" +
            this.pad2(d.getDate()) + " " +
            this.pad2(d.getHours()) + ":" +
            this.pad2(d.getMinutes()) + ":" +
            this.pad2(d.getSeconds());
    },

    formatDuration: function (ms) {
        var totalSec = Math.floor(ms / 1000);
        var h = Math.floor(totalSec / 3600);
        var m = Math.floor((totalSec % 3600) / 60);
        var s = totalSec % 60;

        return this.pad2(h) + ":" + this.pad2(m) + ":" + this.pad2(s);
    }
};