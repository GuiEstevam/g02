const topo = document.querySelector(".topo");
const linksDoMenu = topo.querySelectorAll("nav a");
const secoes = [...document.querySelectorAll("main > section")];
const lista = document.querySelector(".integrantes ul");

const atualizarTopo = () => {
  const secao = secoes.findLast((item) => item.getBoundingClientRect().top <= 32) ?? secoes[0];
  const distancia = Math.abs(secao.getBoundingClientRect().top);

  topo.dataset.secao = secao.id;
  topo.classList.toggle("rolou", scrollY > 24);
  topo.classList.toggle("entre-secoes", distancia > 32);
};
addEventListener("scroll", atualizarTopo, { passive: true });
addEventListener("resize", atualizarTopo);
atualizarTopo();

const observadorDoMenu = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas) {
    for (const link of linksDoMenu) {
      if (link.hash === `#${target.id}`) link.ariaCurrent = isIntersecting ? "true" : null;
    }
  }
}, { rootMargin: "-50% 0px" });
secoes.forEach((secao) => observadorDoMenu.observe(secao));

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
