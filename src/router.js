// src/router.js
import {createRouter, createWebHistory} from "vue-router";
import Home from "./shared/presentation/views/home.vue";
// import publishingRoutes from "./publishing/presentation/publishing-routes.js"; // Eliminado
import analyticsRoutes from "@/analytics/presentation/analytics.routes.js";

// Lazy-loaded components for routes
const about = () => import('./shared/presentation/views/about.vue');
const pageNotFound = () => import('./shared/presentation/views/page-not-found.vue');

const routes = [
    { path: '/home',            name: 'home',       component: Home,        meta: { title: 'Home' } },
    { path: '/about',           name: 'about',      component: about,       meta: { title: 'About' } },
    // { path: '/publishing',      name: 'publishing', children: publishingRoutes }, // Eliminado
    { path: '/analytics',       name: 'analytics',  children: analyticsRoutes }, // Nuevo
    { path: '/',                redirect: '/home' }, // Redirección a /home
    { path: '/:pathMatch(.*)*', name: 'not-found', component: pageNotFound, meta: { title: 'Page Not Found' } }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: routes,
});

router.beforeEach((to, from, next) => {
    console.log(`Navigating from ${from.name} to ${to.name}`);
    // Set the page title
    let baseTitle = 'TechnoGym TechnoRun Analytics'; // Nuevo branding
    document.title = `${baseTitle} - ${to.meta['title']}`;
    next();
});

export default router;