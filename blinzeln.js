// Das Männchen blinzelt in unregelmäßigen Abständen, manchmal zweimal kurz hintereinander
{
  const augen = document.querySelectorAll('.auge');
  const blinzeln = () => augen.forEach(a => a.animate(
    [{ transform: 'scale(1, 1)' }, { transform: 'scale(1.2, .25)', offset: .35 }, { transform: 'scale(1.2, .25)', offset: .6 }, { transform: 'scale(1, 1)' }],
    { duration: 240, easing: 'ease-in-out' }));
  const weiter = () => setTimeout(() => {
    blinzeln();
    if (Math.random() < .2) setTimeout(blinzeln, 330);
    weiter();
  }, 1500 + Math.random() * 5000);
  weiter();
}
