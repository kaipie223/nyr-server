import { defineConfig, type UserConfigExport } from '@tarojs/cli'
import TsconfigPathsPlugin from 'tsconfig-paths-webpack-plugin'
// 引入依赖（保留）
import CopyWebpackPlugin from 'copy-webpack-plugin'
import { resolve } from 'path'
import devConfig from './dev'
import prodConfig from './prod'

export default defineConfig<'webpack5'>(async (merge, { command, mode }) => {
  const baseConfig: UserConfigExport<'webpack5'> = {
    projectName: 'nyr',
    date: '2026-4-18',
    designWidth: 750,
    deviceRatio: {
      640: 2.34 / 2,
      750: 1,
      375: 2,
      828: 1.81 / 2
    },
    sourceRoot: 'src',
    outputRoot: 'dist',
    plugins: [
      "@tarojs/plugin-generator"
    ],
    defineConstants: {},
    alias: {
      '@/images': resolve(__dirname, '../src/images')
    },
    copy: {
      patterns: [],
      options: {}
    },
    framework: 'react',
    compiler: 'webpack5',
    cache: {
      enable: false
    },
    mini: {
      postcss: {
        pxtransform: {
          enable: true,
          config: {}
        },
        cssModules: {
          enable: false,
          config: {
            namingPattern: 'module',
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
      webpackChain(chain) {
        // 保留 tsconfig-paths 配置
        chain.resolve.plugin('tsconfig-paths').use(TsconfigPathsPlugin)
        
        // 核心修复：新版 CopyWebpackPlugin 配置（11.x 正确写法）
        chain.plugin('copy-images')
          .use(CopyWebpackPlugin, [{
            // 新版必须用 patterns 数组包裹
            patterns: [
              {
                from: resolve(__dirname, '../images'), // 源目录（项目根目录的 images）
                to: resolve(__dirname, '../dist/images'), // 目标目录
                toType: 'dir', // 指定是目录
                force: true // 强制覆盖（新版支持，放在 pattern 里）
              }
            ],
            // 可选：插件全局配置
            options: {
              concurrency: 100 // 并发数，默认即可
            }
          }])
      }
    },
    h5: {
      publicPath: '/',
      staticDirectory: 'static',
      output: {
        filename: 'js/[name].[hash:8].js',
        chunkFilename: 'js/[name].[chunkhash:8].js',
        assetModuleFilename: 'images/[name].[hash][ext]'
      },
      miniCssExtractPluginOption: {
        ignoreOrder: true,
        filename: 'css/[name].[hash].css',
        chunkFilename: 'css/[name].[chunkhash].css'
      },
      postcss: {
        autoprefixer: {
          enable: true,
          config: {}
        },
        cssModules: {
          enable: false,
          config: {
            namingPattern: 'module',
            generateScopedName: '[name]__[local]___[hash:base64:5]'
          }
        }
      },
      webpackChain(chain) {
        chain.resolve.plugin('tsconfig-paths').use(TsconfigPathsPlugin)
        // 处理 @/images 别名
        chain.resolve.alias.set('@images', resolve(__dirname, '../src/images'))
        // 使用 CopyWebpackPlugin 复制图片到 dist/images
        chain.plugin('copy-images')
          .use(CopyWebpackPlugin, [{
            patterns: [
              {
                from: resolve(__dirname, '../src/images'),
                to: resolve(__dirname, '../dist/images'),
                toType: 'dir',
                force: true
              }
            ],
            options: {
              concurrency: 100
            }
          }])
      }
    },
    rn: {
      appName: 'taroDemo',
      postcss: {
        cssModules: {
          enable: false,
        }
      }
    }
  }

  if (process.env.NODE_ENV === 'development') {
    return merge({}, baseConfig, devConfig)
  }
  return merge({}, baseConfig, prodConfig)
})