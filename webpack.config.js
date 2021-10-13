const path = require("path");

module.exports = {
    output: { chunkFilename: "js/[name].js?id=[chunkhash]" },
    resolve: {
        alias: {
            "@": path.resolve("resources/js"),
            react: "preact/compat",
            "react-dom/test-utils": "preact/test-utils",
            "react-dom": "preact/compat", // Must be below test-utils
            "react/jsx-runtime": "preact/jsx-runtime",
        },
    },
};
