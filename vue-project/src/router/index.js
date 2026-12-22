import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BankView from '../views/BankView.vue'
import PracticeView from '../views/PracticeView.vue'
import LoginView from '../views/LoginView.vue'
import XingceView from '../views/XingceView.vue'
import XingceModuleView from '../views/XingceModuleView.vue'
import ShenlunView from '../views/ShenlunView.vue'
import ShenlunWriteView from '../views/ShenlunWriteView.vue'
import PanduanView from '../views/PanduanView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      // 🌟 新增：告诉系统，这个页面不需要显示导航栏
      meta: { hideNav: true, title: '登录' } 
    },
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: { title: '首页答疑' }
    },
    {
      path: '/bank',
      name: 'bank',
      component: BankView,
      meta: { title: '专项题库' }
    },
    {
      path: '/practice',
      name: 'practice',
      component: PracticeView,
      meta: { title: '速算练习' }
    },
    {
      path: '/xingce',
      name: 'xingce',
      component: XingceView,
      meta: { title: '行测训练' }
    },
    {
      path: '/xingce/:module',
      name: 'xingce-module',
      component: XingceModuleView,
      meta: { title: '行测答题' }
    },
    {
      path: '/shenlun',
      name: 'shenlun',
      component: ShenlunView,
      meta: { title: '申论训练' }
    },
    {
      path: '/shenlun/write',
      name: 'shenlun-write',
      component: ShenlunWriteView,
      meta: { title: '申论写作' }
    },
    {
      path: '/panduan',
      name: 'Panduan',
      component: PanduanView,
      meta: { requiresAuth: true, title: '判断推理辅导' }
    }
  ]
})

const APP_TITLE = '国考智能备考'
router.afterEach((to) => {
  document.title = to.meta.title ? `${to.meta.title} · ${APP_TITLE}` : APP_TITLE
})

// 路由守卫：登录拦截
router.beforeEach((to, from, next) => {
  if (to.name !== 'login') {
    const token = localStorage.getItem('token')
    if (!token) {
      next({ name: 'login' })
    } else {
      next()
    }
  } else {
    next()
  }
})

export default router