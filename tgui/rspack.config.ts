import path from 'node:path';
import { RsdoctorRspackPlugin } from '@rsdoctor/core';
import { defineConfig } from '@rspack/cli';
import rspack, { type Compiler, type StatsOptions } from '@rspack/core';

const dirname = path.resolve();
const cssOnlyEntries = ['tgui-chat-dark', 'Fonts', 'FontAwesome'];
const isFontChunk = (name?: string) => Boolean(name?.startsWith('Font'));
class RemoveStyleOnlyJsPlugin {
	apply(compiler: Compiler) {
		const name = 'RemoveStyleOnlyJsPlugin';

		compiler.hooks.thisCompilation.tap(name, (compilation) => {
			compilation.hooks.processAssets.tap(
				{ name, stage: rspack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE },
				() => {
					for (const entry of cssOnlyEntries) {
						compilation.deleteAsset(`${entry}.bundle.js`);
					}
				},
			);
		});
	}
}

export function createStats(verbose: boolean): StatsOptions {
	return {
		assets: verbose,
		builtAt: false,
		cached: false,
		children: false,
		chunks: false,
		colors: true,
		entrypoints: true,
		hash: false,
		modules: false,
		performance: false,
		timings: verbose,
		version: verbose,
	};
}

export default defineConfig({
	context: dirname,
	mode: 'production',
	devtool: false,
	target: ['web'],
	entry: {
		tgui: './packages/tgui',
		'tgui-panel': './packages/tgui-panel',
		'tgui-say': './packages/tgui-say',
		'tgui-chat-dark': './packages/tgui-chat-dark',
		'tgui-escape-menu': './packages/tgui-escape-menu',
		Fonts: 'tgui-modern/fonts',
		FontAwesome: 'tgui-modern/fonts/fontawesome',
	},
	output: {
		path: path.resolve(dirname, 'public'),
		filename: '[name].bundle.js',
		chunkFilename: '[name].bundle.js',
		chunkLoadTimeout: 15000,
		publicPath: '/',
		assetModuleFilename: '[name][ext]',
	},
	module: {
		rules: [
			{
				test: /\.(?:[tj]sx?|cjs)$/,
				use: {
					loader: 'builtin:swc-loader',
					options: {
						jsc: {
							parser: { syntax: 'typescript', tsx: true },
							transform: { react: { runtime: 'automatic' } },
						},
					},
				},
			},
			{
				test: /\.(png|jpg)$/,
				type: 'asset/resource',
				generator: {
					filename: '[name][ext]',
				},
			},
			{
				test: /\.svg$/,
				oneOf: [
					{
						issuer: /\.(s)?css$/,
						type: 'asset/inline',
					},
					{
						type: 'asset/resource',
					},
				],
				generator: {
					filename: '[name][ext]',
				},
			},
			{
				test: /\.s?css$/,
				use: [
					rspack.CssExtractRspackPlugin.loader,
					'css-loader',
					{
						loader: 'sass-loader',
						options: {
							api: 'modern-compiler',
							implementation: 'sass-embedded',
						},
					},
				],
			},
			{
				test: /\.(woff2?|ttf|eot)$/,
				type: 'asset/resource',
				generator: {
					filename: '[name][ext]',
					outputPath: 'fonts/',
				},
			},
		],
	},
	plugins: [
		process.env.RSDOCTOR && new RsdoctorRspackPlugin(),
		new rspack.CssExtractRspackPlugin({
			filename: ({ chunk }) =>
				isFontChunk(chunk?.name) ? 'fonts/[name].css' : '[name].bundle.css',
			chunkFilename: '[name].bundle.css',
		}),
		new rspack.CircularDependencyRspackPlugin({
			failOnError: true,
			exclude: /node_modules/,
		}),
		new rspack.IgnorePlugin({
			resourceRegExp: /\.test\.tsx?$/,
			contextRegExp: /__mocks__/,
		}),
		new RemoveStyleOnlyJsPlugin(),
	],
	resolve: {
		extensions: ['.tsx', '.ts', '.js', '.jsx'],
		alias: {
			tgui: path.resolve(dirname, './packages/tgui'),
			'tgui-panel': path.resolve(dirname, './packages/tgui-panel'),
			'tgui-say': path.resolve(dirname, './packages/tgui-say'),
			'tgui-escape-menu': path.resolve(dirname, './packages/tgui-escape-menu'),
			'tgui-dev-server': path.resolve(dirname, './packages/tgui-dev-server'),
		},
	},
	optimization: {
		emitOnErrors: false,
		splitChunks: {
			cacheGroups: {
				dependencies: {
					name: 'dependencies',
					test: /[\\/]node_modules[\\/]/,
					chunks: 'all',
					minChunks: 2,
					enforce: true,
				},
			},
		},
	},
	performance: {
		hints: false,
	},
	stats: createStats(true),
});
