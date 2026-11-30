const isRetro = new URLSearchParams(window.location.search).has("98");

if (isRetro) {
  void import("./retro/retro");
} else {
  Promise.all([
    import("react"),
    import("react-dom/client"),
    import("./App.tsx"),
    import("./index.css"),
  ]).then(
    ([{ StrictMode, createElement }, { createRoot }, { default: App }]) => {
      createRoot(document.getElementById("root")!).render(
        createElement(StrictMode, null, createElement(App)),
      );
    },
  );
}
