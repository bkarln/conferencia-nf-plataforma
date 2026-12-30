import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import MapaView from './views/MapaView.vue'
import AnexosView from './views/AnexosView.vue'
import DocumentosView from './views/DocumentosView.vue'
import CustoView from './views/CustoView.vue'
import ContinuidadeView from './views/ContinuidadeView.vue'
import OperacaoView from './views/OperacaoView.vue'
import CaminhoView from './views/CaminhoView.vue'
import NotFoundView from './views/NotFoundView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'inicio', component: HomeView, meta: { title: 'Decisão' } },
    { path: '/mapa', name: 'mapa', component: MapaView, meta: { title: 'Mapeamento' } },
    { path: '/anexos', name: 'anexos', component: AnexosView, meta: { title: 'Anexos' } },
    { path: '/documentos', name: 'documentos', component: DocumentosView, meta: { title: 'Documentos' } },
    { path: '/custo', name: 'custo', component: CustoView, meta: { title: 'Custo' } },
    { path: '/continuidade', name: 'continuidade', component: ContinuidadeView, meta: { title: 'Continuidade' } },
    { path: '/operacao', name: 'operacao', component: OperacaoView, meta: { title: 'Operação' } },
    { path: '/caminho', name: 'caminho', component: CaminhoView, meta: { title: 'Caminho' } },
    { path: '/:pathMatch(.*)*', name: 'nao-encontrada', component: NotFoundView, meta: { title: 'Página não encontrada' } },
  ],
})

router.afterEach((to) => {
  document.title = `${to.meta.title} | Conferência de NF de serviço`
})

export default router
