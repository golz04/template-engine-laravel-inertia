import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import createServer from '@inertiajs/react/server';
import { renderToString } from 'react-dom/server';
import { route } from 'ziggy-js';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createServer((page) =>
    createInertiaApp({
        page,
        render: renderToString,
        title: (title) => `${title} - ${appName}`,
        resolve: (name) =>
            resolvePageComponent(
                `./Pages/${name}.tsx`,
                import.meta.glob('./Pages/**/*.tsx'),
            ),
        setup: ({ App, props }) => {
            const globalRoute = (name: any, params: any, absolute: any, config: any) =>
                (route as any)(name, params, absolute, {
                    ...(page.props.ziggy as any),
                    location: new URL((page.props.ziggy as any).location),
                    ...config,
                });

            (globalThis as any).route = globalRoute;

            return <App {...props} />;
        },
    }),
);
