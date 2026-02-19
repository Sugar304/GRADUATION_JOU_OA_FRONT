import '@/styles/main.scss'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import * as echarts from 'echarts';
import FcDesigner from '@form-create/designer';
import '@/components/icons/iconfont.css'
import './styles/main.scss';
import zhCn from "element-plus/es/locale/lang/zh-cn";
import store from './store';

const app = createApp(App)

app.use(store);

app.use(router)

app.use(ElementPlus, {
  locale: zhCn,
})
app.use(FcDesigner);
app.use(FcDesigner.formCreate);

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.config.globalProperties.$echarts = echarts

app.mount('#app')