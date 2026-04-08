'use strict';

const Path = require('path');

module.exports = {
    watch: false,
    watchOptions: {
        ignored: /node_modules|public|public_old|reports|scripts/
    },
    entry: {
        webportal: './src/entry.js'
    },
    output: {
        path: Path.join(__dirname, 'public/javascripts/'),
        publicPath: '/javascripts/',
        filename: './[name].js',
        clean: false,
        environment: {
            module: false,
            const: false,
            arrowFunction: false,
            bigIntLiteral: false,
            destructuring: false,
            dynamicImport: false,
            forOf: false
        }
    },
    resolve: {
        extensions: [
            ".webpack.js",
            ".web.js",
            ".tsx",
            ".ts",
            ".jsx",
            ".js",
            ".mjs"
        ],
        mainFields: [
            'module',
            'browser',
            'main'
        ]
    },
    module: {
        rules: [
            // {
            //     test: /\.less$/,
            //     use: [
            //         {
            //             loader: 'style-loader',
            //             options: {
            //                 injectType: 'lazyStyleTag'
            //             }
            //         },
            //         {
            //             loader: 'css-loader'
            //         },
            //         {
            //             loader: 'less-loader',
            //             options: {
            //                 webpackImporter: true,
            //                 lessOptions: {
            //                     plugins: [new LessNPMImport({
            //                         prefix: '~'
            //                     })]
            //                 }
            //             }
            //         }
            //     ],
            //     exclude: /node_modules/,
            //     include: Path.resolve(__dirname, 'src')
            // },
            // {
            //     test: /\.css$/,
            //     use : [
            //         {
            //             loader: 'style-loader'
            //         },
            //         {
            //             loader: 'css-loader'
            //         }
            //     ]
            // },
            // {
            //     test: /(\.tsx?|\.jsx?)$/,
            //     use: 'ts-loader',
            //     exclude: /node_modules/
            // },
            // { 
            //     test: /(\.tsx?|\.jsx?)$/,
            //     enforce : 'pre',
            //     use: ["source-map-loader"],
            //     exclude: [
            //         Path.resolve(__dirname, 'node_modules/.pnpm/@nbsolutions+hex'),
            //         Path.resolve(__dirname, 'node_modules/.pnpm/@breautek+router')
            //     ]
            // }
        ]
    },
    plugins: []
};
