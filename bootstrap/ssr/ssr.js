import { jsx } from "react/jsx-runtime";
import { createInertiaApp } from "@inertiajs/react";
import createServer from "@inertiajs/react/server";
import { renderToString } from "react-dom/server";
import route from "ziggy-js";
async function resolvePageComponent(path, pages) {
  for (const p of Array.isArray(path) ? path : [path]) {
    const page = pages[p];
    if (typeof page === "undefined") {
      continue;
    }
    return typeof page === "function" ? page() : page;
  }
  throw new Error(`Page not found: ${path}`);
}
const appName = "Lightsoft Digital Nusantara";
createServer(
  (page) => createInertiaApp({
    page,
    render: renderToString,
    title: (title) => `${title} - ${appName}`,
    resolve: (name) => resolvePageComponent(
      `./Pages/${name}.tsx`,
      /* @__PURE__ */ Object.assign({ "./Pages/Auth/ConfirmPassword.tsx": () => import("./assets/ConfirmPassword-DcfuyxXd.js"), "./Pages/Auth/ForgotPassword.tsx": () => import("./assets/ForgotPassword-Dq7TZ572.js"), "./Pages/Auth/Login.tsx": () => import("./assets/Login-BrL82EsI.js"), "./Pages/Auth/Register.tsx": () => import("./assets/Register-DlujxLTb.js"), "./Pages/Auth/ResetPassword.tsx": () => import("./assets/ResetPassword-CtlHHgo7.js"), "./Pages/Auth/VerifyEmail.tsx": () => import("./assets/VerifyEmail-CNL3OF64.js"), "./Pages/Dashboard.tsx": () => import("./assets/Dashboard-CBa0an1d.js"), "./Pages/Profile/Edit.tsx": () => import("./assets/Edit-BtjJcyh5.js"), "./Pages/Profile/Partials/DeleteUserForm.tsx": () => import("./assets/DeleteUserForm-CRyoRFsl.js"), "./Pages/Profile/Partials/UpdatePasswordForm.tsx": () => import("./assets/UpdatePasswordForm-5tiidph4.js"), "./Pages/Profile/Partials/UpdateProfileInformationForm.tsx": () => import("./assets/UpdateProfileInformationForm-DLc8-kkN.js"), "./Pages/Welcome.tsx": () => import("./assets/Welcome-By_mvvLX.js") })
    ),
    setup: ({ App, props }) => {
      const globalRoute = (name, params, absolute, config) => route(name, params, absolute, {
        ...page.props.ziggy,
        location: new URL(page.props.ziggy.location),
        ...config
      });
      global.route = globalRoute;
      return /* @__PURE__ */ jsx(App, { ...props });
    }
  })
);
