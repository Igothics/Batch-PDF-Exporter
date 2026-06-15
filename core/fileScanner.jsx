var FileScanner = {
    scan: function (folderPath, recursive, excludeFolderNames) {
        var result = [];
        var visited = {};
        var folder = new Folder(folderPath);
        var excludeMap = {};
        var i;

        if (!folder.exists) return result;

        if (excludeFolderNames && excludeFolderNames.length) {
            for (i = 0; i < excludeFolderNames.length; i++) {
                if (excludeFolderNames[i]) {
                    excludeMap[String(excludeFolderNames[i]).toLowerCase()] = true;
                }
            }
        }

        function shouldSkipFolder(f) {
            var name = "";
            try {
                name = f.name ? String(f.name).toLowerCase() : "";
            } catch (e) {
                name = "";
            }

            if (!name) {
                return false;
            }

            return excludeMap[name] === true;
        }

        function scanFolder(f, isRoot) {
            var key = f.fsName;
            if (visited[key]) return;
            visited[key] = true;

            if (!isRoot && shouldSkipFolder(f)) {
                return;
            }

            var items;
            try {
                items = f.getFiles();
            } catch (e) {
                return;
            }

            for (var j = 0; j < items.length; j++) {
                var item = items[j];

                if (item instanceof File) {
                    if (/\.ai$/i.test(item.name)) {
                        result.push(item);
                    }
                } else if (recursive && item instanceof Folder) {
                    scanFolder(item, false);
                }
            }
        }

        scanFolder(folder, true);
        return result;
    }
};