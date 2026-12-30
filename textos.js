/* Barra de progresso de leitura no topo dos textos. */
{
  const barra = document.getElementById('prog');
  const atualizar = () => {
    const raiz = document.documentElement;
    const total = raiz.scrollHeight - innerHeight;
    barra.style.transform = `scaleX(${total > 0 ? Math.min(1, scrollY / total) : 0})`;
  };
  addEventListener('scroll', atualizar, { passive: true });
  addEventListener('resize', atualizar);
  atualizar();
}
