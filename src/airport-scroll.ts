// Place everything relative to the centre of the stage, in hundredths of its width.
// The same scroll position always gives the same queue, including on the way back.
export function mountAirportScroll(scene: HTMLElement, reduced: MediaQueryList, signal: AbortSignal) {
  const stage = scene.querySelector<HTMLElement>('.scene-stage')!;
  const scan = scene.querySelector<HTMLElement>('.scan')!;
  const cue = scene.querySelector<SVGElement>('.scroll-cue')!;
  const [left, right] = scene.querySelectorAll<HTMLElement>('.queue-words span');
  const actors = Array.from(scene.querySelectorAll<HTMLElement>('.traveller'));
  const lead = actors[0];
  const dialogue = scene.querySelector<HTMLElement>('.dialogue')!;
  const listen = dialogue.querySelector<SVGElement>('.listen')!;
  const composer = dialogue.querySelector<HTMLElement>('.composer')!;
  const typed = composer.querySelector<HTMLElement>('.typed')!;
  const message = composer.querySelector('.full-message')!.textContent!;
  const send = composer.querySelector<SVGElement>('.send')!;
  const reply = dialogue.querySelector<HTMLElement>('.chat-reply')!;
  const light = scene.querySelector<HTMLElement>('.push-light')!;
  const reminder = dialogue.querySelector<HTMLElement>('.reminder')!;
  const clamp = (v: number) => Math.max(0, Math.min(1, v));

  function place(el: HTMLElement | SVGElement, x: number, y: number, opacity: number, scale = 1, tilt = 0) {
    el.style.opacity = String(opacity);
    el.style.transform = `translate(${x}cqw,${y}cqw) rotate(${tilt}deg) scale(${scale})`;
  }

  function draw(progress: number) {
    function beat(start: number, end: number) {
      const p = clamp((progress-start)/(end-start));
      return p*p*(3-2*p);
    }
    const ease = (start: number, end: number) => beat(.7*start, .7*end);
    const lift = ease(.105,.22);
    const form = ease(.18,.229);
    const exit = beat(.466,.512);
    const hop = Math.sin(Math.PI*lift);
    // Sweep across the title, then make room for the queue.
    const sweep = ease(0,.128);
    scan.style.setProperty('--sweep', 100*sweep+'%');
    scan.style.setProperty('--beam', String(1-ease(.12,.15)));
    place(scan, -10*(1-lift), -16*lift, 1-ease(.125,.19), 1-.43*lift);
    place(cue, 0, 0, 1-ease(0,.06));

    // Each entrance opens exactly one more space between the two words.
    const joins = [1, ease(.248,.323), ease(.359,.434), ease(.47,.545)];
    const extra = joins[1]+joins[2]+joins[3];
    const gap = 7.6+5.85*extra;
    const rowY = 6*(1-form)-11*exit;
    place(left, -7.6-gap-9*(1-form), rowY, form*(1-exit));
    place(right, -7.6+gap+9*(1-form)+4*exit, rowY-9*exit, form*(1-exit));
    // Pass a little hop down the full line before the words change.
    const wave = (i: number) => {
      const start = .55 + (3-i)*.022;
      return Math.sin(Math.PI*ease(start, start+.048));
    };
    for (let i=1; i<actors.length; i++) {
      const join = joins[i];
      const bounce = Math.sin(Math.PI*join);
      const out = beat(.467-.005*i,.52-.005*i);
      const x = -7.6+5.85*extra-11.7*i+5.85*(1-join);
      place(actors[i], x, -6*bounce-13*out-3.2*wave(i), join*(1-out),
        .08+.92*join+.19*bounce, -16*bounce+10*out+9*wave(i));
    }
    const ripple = joins.slice(1).reduce((sum,j) => sum+Math.sin(Math.PI*j),0);
    const queueX = 27-34.6*ease(.139,.203)+5.85*extra;
    const queueY = 8*hop-1.6*ripple-3.2*wave(0);

    // Scrub the actual text (including spaces) so reverse scrolling erases it.
    const enter = beat(.50,.55);
    const count = Math.round(message.length*clamp((progress-.55)/.139));
    if (typed.textContent?.length !== count) typed.textContent = message.slice(0,count);
    const press = Math.sin(Math.PI*beat(.704,.731));
    const sent = beat(.718,.772);
    const respond = beat(.765,.797);
    const leave = beat(.86,.915);
    const listenIn = beat(.542,.568)*(1-beat(.702,.721));
    place(listen, 1, -17, listenIn, .6+.4*listenIn);
    composer.style.setProperty('--draft',String(1-sent));
    composer.style.setProperty('--controls',String(1-beat(.718,.743)));
    send.style.transform = `scale(${1-.26*press})`;
    place(composer, 10*sent, 21-14*enter-16*sent-11*leave, enter*(1-leave), .88+.12*enter);
    place(reply, 3-8*(1-respond), 8+3*(1-respond)-12*leave, respond*(1-leave), .82+.18*respond);

    // Sandeul ducks behind the input and pops out beside the reply.
    const duck = beat(.707,.738);
    const cross = beat(.723,.766);
    const emerge = beat(.74,.779);
    const peek = beat(.883,.944);
    const arc = Math.sin(Math.PI*beat(.9,.969));
    // Keep the last traveller in view as the line clears and the input rises.
    const turn = beat(.477,.55);
    const x = queueX+(14-queueX)*turn-52*cross+63*peek;
    const y = queueY-8*turn-2*Math.sin(Math.PI*turn)
      +15*duck+emerge-16*peek-3*Math.sin(Math.PI*emerge)-5*arc;
    const size = 1.66-.66*lift+1.02*turn-1.22*duck+.54*emerge+1.12*peek;
    place(lead,x,y,1,size,-13*hop-9*wave(0)-11*turn+20*cross-20*peek+13*arc);

    // The banner drops in and settles just in front of the mascot.
    const notify = beat(.923,.963);
    const settle = beat(.963,.985);
    // Match the gaze to the object in view, in either scroll direction.
    const expression = lift < .5 ? 'scan'
      : joins[1] < .25 ? 'question'
      : turn < .45 ? 'check-line'
      : cross < .5 ? 'read'
      : respond < 1 ? 'reply'
      : peek < .1 ? 'confirm'
      : notify < .9 ? 'notice'
      : 'smile';
    if (lead.dataset.expression !== expression) lead.dataset.expression = expression;
    if (expression === 'scan') lead.dataset.focus = String(sweep);
    else if (expression === 'read') lead.dataset.focus = String(count/message.length);
    else if (lead.hasAttribute('data-focus')) delete lead.dataset.focus;
    place(light,0,4,beat(.9,.965),.68+.32*notify);
    place(reminder,0,9*notify-1.5*settle,beat(.923,.950),.84+.17*notify-.01*settle);
  }

  const moving = [scan, cue, left, right, ...actors,
    listen, composer, send, reply, light, reminder];
  function reset() {
    scene.removeAttribute('data-motion');
    delete lead.dataset.expression;
    delete lead.dataset.focus;
    moving.forEach(el => el.removeAttribute('style'));
  }
  let start = 0, distance = 0, previous = -1;
  function update() {
    if (!distance) return;
    const progress = clamp((window.scrollY-start)/distance);
    if (progress === previous) return;
    previous = progress;
    draw(progress);
  }
  function measure() {
    if (reduced.matches) {
      reset();
      distance = 0;
      previous = -1;
      return;
    }
    scene.setAttribute('data-motion', '');
    distance = scene.offsetHeight-stage.offsetHeight;
    start = scene.getBoundingClientRect().top + window.scrollY - parseFloat(getComputedStyle(stage).top);
    update();
  }
  const resize = new ResizeObserver(measure);
  resize.observe(scene);
  resize.observe(stage);
  resize.observe(scene.closest('.opening')!);
  window.addEventListener('scroll', update, {passive:true, signal});
  window.addEventListener('resize', measure, {signal});
  reduced.addEventListener('change', measure, {signal});
  signal.addEventListener('abort', () => { resize.disconnect(); reset(); }, {once:true});
  measure();
}
