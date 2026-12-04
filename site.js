const raiz = document.documentElement;
const topo = document.querySelector(".topo");
const linksDoMenu = topo.querySelectorAll("nav a");

const secoes = [...document.querySelectorAll("main > section")];

// A navbar faz parte do hero; ao rolar, ganha a cor da seção que está atrás dela.
const atualizarTopo = () => {
  topo.classList.toggle("rolou", scrollY > 24);
  topo.dataset.secao = secoes.findLast((secao) => secao.getBoundingClientRect().top <= 32)?.id ?? secoes[0].id;
};
addEventListener("scroll", atualizarTopo, { passive: true });
addEventListener("resize", atualizarTopo);
atualizarTopo();

// Sublinha no menu a seção que cruza o meio da tela.
const observadorDoMenu = new IntersectionObserver((entradas) => {
  for (const { target, isIntersecting } of entradas) {
    for (const link of linksDoMenu) {
      if (link.hash === `#${target.id}`) link.ariaCurrent = isIntersecting ? "true" : null;
    }
  }
}, { rootMargin: "-50% 0px" });
secoes.forEach((secao) => observadorDoMenu.observe(secao));

// Revela cada seção uma única vez, quando ela entra na tela.
if (raiz.classList.contains("anima")) {
  const observadorDeEntrada = new IntersectionObserver((entradas) => {
    for (const { target, isIntersecting } of entradas) {
      if (!isIntersecting) continue;
      target.classList.add("visivel");
      observadorDeEntrada.unobserve(target);
    }
  }, { threshold: 0.25 });
  document.querySelectorAll(".integrantes, .demandante").forEach((secao) => observadorDeEntrada.observe(secao));
}
