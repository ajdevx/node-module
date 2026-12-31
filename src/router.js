export function createRouter() {
    const routes = [];

    function addRoute(method, path, handler) {
        const route = {
            method: method,
            path: path,
            handler: handler
        };

        routes.push(route);
    }

    function findRoute(method, path){
        const matchedRoute = routes.find((route)=>{
            return (
                route.method === method &&
                route.path === path
            );
        })
        return matchedRoute;
    }

    return {
        addRoute,
        findRoute
    };
}