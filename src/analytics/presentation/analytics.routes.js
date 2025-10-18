// Lazy-loaded components
const healthChecksList = () => import('./views/health-checks-list.vue');

const analyticsRoutes = [
    {   path: 'health-checks',  name: 'analytics-health-checks', component: healthChecksList, meta: {title: 'Health Checks'}},
];

export default analyticsRoutes;