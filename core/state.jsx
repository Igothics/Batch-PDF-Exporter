var AppState = {
    isRunning: false,
    isCancelled: false,

    settings: {
        inputPath: "",
        includeSubfolders: false,
        excludeFoldersText: "",

        outputPath: "",
        overwrite: true,
        openFolder: true,

        outputMode: "preserve",
        preset: "",

        version: "1.0.0"
    }
};