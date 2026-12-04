const lista = document.querySelector(".integrantes ul");

// Ao recarregar, a página volta ao topo em vez de reabrir onde estava.
history.scrollRestoration = "manual";

const atualizarFocoDaLista = () => {
  if (lista.scrollWidth > lista.clientWidth) lista.tabIndex = 0;
  else lista.removeAttribute("tabindex");
};
new ResizeObserver(atualizarFocoDaLista).observe(lista);

[...lista.children].forEach((item, ordem) => item.style.setProperty("--ordem", ordem));

const observadorDeEntrada = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas) {
    if (!isIntersecting) continue;
    target.classList.add("visivel");
    observadorDeEntrada.unobserve(target);
  }
}, { threshold: 0.25 });
document.querySelectorAll(".integrantes, .demandante").forEach((secao) => observadorDeEntrada.observe(secao));
document.documentElement.classList.add("anima");
