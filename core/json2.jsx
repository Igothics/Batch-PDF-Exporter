if (typeof JSON !== "object") {
    JSON = {};
}

(function () {
    if (typeof JSON.stringify !== "function") {
        JSON.stringify = function (value) {
            function escapeString(str) {
                return '"' + str
                    .replace(/\\/g, "\\\\")
                    .replace(/"/g, '\\"')
                    .replace(/\r/g, "\\r")
                    .replace(/\n/g, "\\n")
                    .replace(/\t/g, "\\t") + '"';
            }

            function serialize(obj) {
                var i, key, items;

                if (obj === null) {
                    return "null";
                }

                if (typeof obj === "string") {
                    return escapeString(obj);
                }

                if (typeof obj === "number" || typeof obj === "boolean") {
                    return String(obj);
                }

                if (obj instanceof Array) {
                    items = [];
                    for (i = 0; i < obj.length; i++) {
                        items.push(serialize(obj[i]));
                    }
                    return "[" + items.join(",") + "]";
                }

                if (typeof obj === "object") {
                    items = [];
                    for (key in obj) {
                        if (obj.hasOwnProperty && !obj.hasOwnProperty(key)) {
                            continue;
                        }
                        items.push(escapeString(key) + ":" + serialize(obj[key]));
                    }
                    return "{" + items.join(",") + "}";
                }

                return "null";
            }

            return serialize(value);
        };
    }

    if (typeof JSON.parse !== "function") {
        JSON.parse = function (text) {
            return eval("(" + text + ")");
        };
    }
})();