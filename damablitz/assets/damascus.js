const draw = (n, item) => Array.from({ length: n }, (_, i) => item(i)).join('');
const ease = t => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, t)))) / 2;

function minaret(x, y, spire) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-11 0H11L14 204H-14Z" fill="url(#reel-steel)"/>
    <path d="M-15 0H15L11 8H-11ZM-13 22H13V26H-13Z" fill="#435a6e"/>
    <path d="M-6 14H6M-6 35V156M5 35V156" stroke="#7995aa"/>
    <path d="M-7 0V-26H7V0Z" fill="#15293d"/>
    <path d="M-9 -26H9L0 ${spire ? -63 : -38}Z" fill="url(#reel-steel)"/>
    <path d="M0 -30V${spire ? -74 : -48}M-12 -7H12M-11 -23H11"/>
    <path d="M-4 -9V-20M4 -9V-20" stroke="#ff9d49" stroke-width="3" data-lit="${x}"/>
  </g>`;
}

// Repeating rooflines at three depths. Keep the lights in bands for a single
// traveling reveal instead of updating each tiny window on every frame.
function district(x, y, n, size) {
  return `<g transform="translate(${x} ${y}) scale(${size})" stroke-width="1">
    ${draw(n, i => `<g transform="translate(${i * 32} ${(i * 31 + 12) % 46})">
      <path d="M0 0H35V89H0ZM8 0V-7H26V0Z" fill="#142636" stroke="#6b8499"/>
      <path d="M2 5H34M25 5V89" stroke="#385168"/>
      <path d="M6 13h5m5 0h5M6 24h5m5 0h5M6 35h5m5 0h5" stroke="#536679" stroke-width="4"/>
      <path d="${i % 2 ? 'M6 13h5M16 24h5M6 35h5' : 'M16 13h5M6 24h5m5 0h5'}" stroke="#ff953c" stroke-width="4" data-lit="${x+size*(i*32+12)}"/>
    </g>`)}
  </g>`;
}

export function damascus(svg) {
  svg.innerHTML = `
    <defs>
      <clipPath id="city-frame"><rect x="22" y="12" width="516" height="400"/></clipPath>
      <linearGradient id="city-dusk" x2="0" y2="1">
        <stop stop-color="#ffab61"/><stop offset="1" stop-color="#ff5506"/>
      </linearGradient>
    </defs>
    <g clip-path="url(#city-frame)">
      <g data-sun stroke="none">
        <circle r="137" fill="url(#reel-glow)" opacity=".55"/>
        <circle r="62" fill="url(#city-dusk)"/>
        <path d="M-98 8H-29M-84 16H-56M38 31H102" stroke="#ffcd9d" stroke-width="2"/>
      </g>
      <g data-ridge stroke="#526f86">
        <path d="M0 245L54 224 100 213 155 180 190 185 260 219 325 183 362 186 415 153 485 185 510 183 570 212V380H0Z" fill="#192d3e"/>
        <path d="M0 200L42 173 68 171 105 145 122 149 180 176 225 201 275 208 336 218 402 200 475 228 535 212 570 210V380H0Z" fill="#243d50"/>
        <path d="M95 152L101 109 107 146M101 146V91M95 115H107M93 130H109" stroke="#98b0c1"/>
        <circle cx="101" cy="91" r="3" stroke="none" fill="#ff7115"/>
        <path d="M34 198L105 157 164 180M65 193L105 168 160 204M315 242L403 211 456 233"/>
        <g opacity=".6">${district(0,202,26,.68)}${district(0,255,22,.86)}</g>
      </g>
      <g data-network>
        ${[[53,278,122,89],[502,274,435,-40],[100,91,188,47],[455,199,390,133]].map(([x,y,a,b]) => `
          <g data-line>
            <path d="M280 194Q${a} ${b} ${x} ${y}" pathLength="1" stroke-dasharray="1" stroke="#ff7819" stroke-width="2.5"/>
            <g transform="translate(${x} ${y})" stroke="#ff8530">
              <circle r="25" fill="url(#reel-glow)" stroke="none"/>
              <circle r="5" fill="#fff5da" stroke-width="3"/>
              <circle r="11"/>
            </g>
          </g>`).join('')}
      </g>
      <g data-old-city>
        ${minaret(166,209,false)}
        ${minaret(395,185,true)}
        <path d="M91 343L156 306H402L470 343V415H91Z" fill="url(#reel-steel)"/>
        <path d="M104 345H452V414H104Z" fill="#203849"/>
        ${draw(12, i => `<path transform="translate(${111+i*28} 360)" d="M0 54V11Q0 3 12 0Q24 3 24 11V54Z" fill="#071624"/>`)}
        <path d="M280 246V206" stroke="#f4d0a6" stroke-width="2"/>
        <circle cx="280" cy="219" r="3" fill="#ff7419"/>
        <path d="M235 274Q237 234 280 224Q323 234 325 274Z" fill="url(#reel-steel)"/>
        <path d="M247 274Q247 241 280 224Q313 241 313 274M266 274Q266 237 280 224Q294 237 294 274" stroke="#7f9aad"/>
        <path d="M232 274H328V306H232Z" fill="#142738"/>
        <path d="M229 274H331M232 281H328" stroke-width="3"/>
        <path d="${draw(9,i => `M${240+i*10} 286v13`)}" stroke="#ffab4c" stroke-width="5" data-lit/>
        <path d="M207 411V337L280 299 353 337V411Z" fill="url(#reel-steel)"/>
        <path d="M200 341L280 299 360 341M213 341H347M213 347H347" stroke-width="3"/>
        <path d="M225 411V380Q225 371 236 365Q247 371 247 380V411M258 411V374Q258 363 280 353Q302 363 302 374V411M313 411V380Q313 371 324 365Q335 371 335 380V411" fill="#0c1b2a"/>
        <path d="M264 411V375Q264 368 280 360Q296 368 296 375V411Z" fill="url(#reel-orange)" stroke="none" data-lit/>
      </g>
      <g data-front>${district(-18,324,5,1.05)}${district(418,328,5,1.05)}</g>
      <g data-pin>
        <circle r="81" fill="url(#reel-glow)" stroke="none" opacity=".8"/>
        <path d="M0 57C-8 43-34 20-34 0A34 34 0 1 1 34 0C34 20 8 43 0 57Z" fill="url(#reel-orange)" stroke="#ffbd89" stroke-width="2"/>
        <path d="M3 -24H18L4 -6H19L-13 22L-4 1H-19Z" fill="white" stroke="none"/>
      </g>
    </g>
    <path d="M18 412H542 M60 425H174 M216 425H498" stroke="#849bb0"/>`;
  const [sun, ridge, oldCity, front, pin] = ['sun','ridge','old-city','front','pin']
    .map(name => svg.querySelector(`[data-${name}]`));
  const links = [...svg.querySelectorAll('[data-line]')];
  const lights = [...svg.querySelectorAll('[data-lit]')].map(light => ({
    light, delay: Math.abs(280 - Number(light.dataset.lit || 280)) / 145
  }));
  return time => {
    const progress = ease(time / 4.75);
    sun.setAttribute('transform', `translate(${396 + 23*progress} ${140 + 98*progress})`);
    ridge.setAttribute('transform', `translate(${-8*(1-progress)} 0)`);
    oldCity.setAttribute('transform', `translate(0 ${16*(1-ease(time/1.35))})`);
    front.setAttribute('transform', `translate(0 ${34*(1-ease(time/1.8))})`);
    const focus = ease((time-.35)/.78);
    pin.setAttribute('transform', `translate(280 ${84 + 51*focus + 3*Math.sin(time*4)}) scale(${focus})`);
    links.forEach((link,i) => {
      const flow = ease((time-.85-i*.42)/1.16);
      link.firstElementChild.style.strokeDashoffset = 1-flow;
      link.lastElementChild.style.opacity = ease((flow-.91)/.09);
      link.lastElementChild.lastElementChild.setAttribute('r', 12+3*Math.sin(time*6+i));
    });
    lights.forEach(({light,delay}) => {
      light.style.opacity = ease((time - 1.16 - delay)/.53);
    });
  };
}
