import { createApp } from 'vue'
import App from './App.vue'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
import 'virtual:svg-icons-register'

import '@/styles/index.scss'

const app = createApp(App)

app.use(ElementPlus)

app.use(ElementPlus, {
  locale: zhCn,
})

app.mount('#app')
