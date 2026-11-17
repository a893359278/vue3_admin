import vue from '@vitejs/plugin-vue'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, loadEnv } from 'vite'
import { viteMockServe } from 'vite-plugin-mock'
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd())
  const useMock = env.VITE_USE_MOCK === 'true'

  return {
    plugins: [
      vue(),
      createSvgIconsPlugin({
        // 图标存放目录
        iconDirs: [path.resolve(process.cwd(), 'src/assets/icons')],
        // symbol id 规则，后面使用时对应 name
        symbolId: 'icon-[dir]-[name]',
        // 是否压缩svg，默认true
        svgoOptions: true,
        // 插入位置 body-last / body-first
        inject: 'body-last',
        customDomId: '__svg__icons__dom__',
      }),
      viteMockServe({
        mockPath: 'mock', // Mock 文件目录（相对项目根）
        enable: useMock, // 用环境变量控制，避免生产混入
        logger: true, // 控制台打印匹配到的 mock 请求，便于调试
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    css: {
      preprocessorOptions: {
        scss: {
          // 每个 scss / <style lang="scss"> 自动拥有 $变量 和 @mixin
          additionalData: `@use "@/styles/_variables.scss" as *;`,
        },
      },
    },
  }
})
