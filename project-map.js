(() => {
  const map = document.querySelector('#project-map');
  const canvas = map.querySelector('canvas');
  const context = canvas.getContext('2d');
  const background = document.createElement('canvas');
  const backgroundContext = background.getContext('2d');
  const stops = [...map.querySelectorAll('.route-stop')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const mapWidth = 680;
  const mapHeight = 410;
  // Maintain a separate street layout for narrow panels. Buttons and lines share the same endpoints.
  const start = [48, 366];
  const west = [178, 223];
  const center = [331, 210];
  const east = [481, 219];
  const trunk = [start, [88, 323], [157, 295], west];
  const cross = [...trunk, [239, 202], center];
  const routes = {
    android:    { color: '#7af5dc', points: [...trunk, [153, 171], [92, 127], [116, 86]] },
    harmony:    { color: '#c9adff', points: [...cross, [361, 168], [312, 109], [331, 80]] },
    react:      { color: '#85caff', points: [...cross, [388, 158], [433, 115], [505, 124], [561, 92]] },
    mona:       { color: '#ffc582', points: [...trunk, [222, 178]] },
    charging:   { color: '#b3ed87', points: [...cross, [388, 158], [451, 180]] },
    hongkong:   { color: '#ffac9f', points: [start, [88, 323], [119, 268]] },
    bus:        { color: '#f7d579', points: [...trunk, [239, 258], [296, 241], [331, 271]] },
    enterprise: { color: '#a6bfff', points: [...cross, [402, 234], east, [531, 288], [559, 264]] },
    hitch:      { color: '#72dfef', points: [start, [88, 323], [157, 295], [222, 338], [210, 371]] },
    ground:     { color: '#efacf8', points: [start, [88, 323], [157, 295], [222, 338], [319, 329], [378, 297], [466, 368]] },
  };

  // The narrow layout follows a central street with five pairs of stops.
  const narrowStops = {
    android: [156, 61], harmony: [500, 72], react: [175, 144], mona: [517, 152],
    charging: [151, 224], hongkong: [495, 232], bus: [170, 305], enterprise: [508, 312],
    hitch: [153, 383], ground: [497, 389],
  };
  const spine = [[334, 389], [346, 316], [324, 278], [348, 232], [320, 190], [348, 152], [318, 115], [335, 72]];
  function placeStops(narrow) {
    stops.forEach(button => {
      const name = button.dataset.route;
      const route = routes[name];
      const stop = narrowStops[name];
      if (narrow) {
        const branch = spine.findIndex(([, y]) => y <= stop[1] + 14);
        route.path = [...spine.slice(0, branch + 1), stop];
      } else {
        route.path = route.points;
      }
      const [x, y] = route.path.at(-1);
      button.style.setProperty('--stop-x', x / mapWidth * 100 + '%');
      button.style.setProperty('--stop-y', y / mapHeight * 100 + '%');
      button.style.setProperty('--route-color', route.color);
    });
  }
  let activeRoute = 'android';
  let routeFrame = 0;

  function trace(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    points.slice(1).forEach(point => ctx.lineTo(...point));
  }

  function paintBlocks(ctx, angle, offsetX, offsetY, tint) {
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.rotate(angle);
    for (let column = -10; column < 15; column += 1) {
      for (let row = -9; row < 14; row += 1) {
        const x = column * 46;
        const y = row * 32 + (column % 3) * 8;
        ctx.fillStyle = (column * 11 + row * 7) % 5 === 0 ? '#132b32' : tint;
        ctx.fillRect(x + 2, y + 2, 41, 27);
        ctx.fillStyle = '#193040';
        ctx.fillRect(x + 8, y + 7, 12, 6);
        ctx.fillRect(x + 24, y + 9, 12, 13);
      }
    }
    ctx.restore();
  }

  function paintBackground() {
    const ctx = backgroundContext;
    ctx.fillStyle = '#08121d';
    ctx.fillRect(0, 0, mapWidth, mapHeight);
    paintBlocks(ctx, -0.59, 110, 60, '#10202e');

    ctx.save();
    trace(ctx, [[283, 0], [680, 0], [680, 410], [475, 410], [414, 296], [416, 170]]);
    ctx.clip();
    ctx.fillStyle = '#08121d';
    ctx.fillRect(0, 0, mapWidth, mapHeight);
    paintBlocks(ctx, 0.43, 38, 84, '#11232f');
    ctx.restore();

    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(272, -25);
    ctx.bezierCurveTo(316, 65, 425, 125, 413, 195);
    ctx.bezierCurveTo(388, 271, 445, 341, 500, 440);
    ctx.lineWidth = 36;
    ctx.strokeStyle = '#1b3347';
    ctx.stroke();
    ctx.lineWidth = 31;
    ctx.strokeStyle = '#0b192a';
    ctx.stroke();
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#244155';
    ctx.stroke();

    const mainRoads = [
      [[0, 288], [132, 223], [202, 149], [328, 101], [438, 49], [548, -10]],
      [[0, 378], [107, 323], [189, 298], [260, 331], [374, 308], [486, 294], [690, 187]],
      [[42, 418], [96, 357], [130, 279], [173, 225], [138, 156], [75, 89], [0, 57]],
      [[134, 410], [248, 371], [320, 338], [345, 264], [397, 217], [486, 178], [601, 92], [680, 67]],
      [[681, 324], [596, 338], [550, 307], [529, 258], [580, 212], [636, 170], [679, 138]],
    ];
    mainRoads.forEach(points => {
      trace(ctx, points);
      ctx.lineWidth = 6;
      ctx.strokeStyle = '#0a1521';
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#294052';
      ctx.stroke();
    });

    const vignette = ctx.createRadialGradient(328, 203, 82, 328, 203, 409);
    vignette.addColorStop(0, '#050c1600');
    vignette.addColorStop(1, '#050c16c4');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, mapWidth, mapHeight);
  }

  function pointAlong(points, fraction) {
    const segments = points.slice(1).map(([x, y], index) => {
      const [fromX, fromY] = points[index];
      return Math.hypot(x - fromX, y - fromY);
    });
    let remaining = segments.reduce((total, distance) => total + distance, 0) * fraction;
    for (const [index, distance] of segments.entries()) {
      if (remaining <= distance) {
        const [x, y] = points[index];
        const [toX, toY] = points[index + 1];
        return [x + (toX - x) * remaining / distance, y + (toY - y) * remaining / distance];
      }
      remaining -= distance;
    }
    return points.at(-1);
  }

  function paintRoutes(tracer) {
    if (!context || !background.width) return;
    context.drawImage(background, 0, 0, mapWidth, mapHeight);
    context.lineJoin = 'round';
    context.lineCap = 'round';
    context.setLineDash([4, 7]);
    context.lineWidth = 1.7;
    context.strokeStyle = '#7a9db4a0';
    Object.entries(routes).forEach(([name, route]) => {
      if (name === activeRoute) return;
      trace(context, route.path);
      context.stroke();
    });
    context.setLineDash([]);
    const route = routes[activeRoute];
    trace(context, route.path);
    context.lineWidth = 15;
    context.strokeStyle = route.color + '23';
    context.stroke();
    context.lineWidth = 7;
    context.strokeStyle = '#07131f';
    context.stroke();
    context.lineWidth = 3.4;
    context.strokeStyle = route.color;
    context.stroke();

    context.beginPath();
    context.arc(...route.path[0], 12, 0, Math.PI * 2);
    context.fillStyle = route.color + '30';
    context.fill();
    context.beginPath();
    context.arc(...route.path[0], 5, 0, Math.PI * 2);
    context.fillStyle = '#edfbff';
    context.fill();

    if (tracer === undefined) return;
    const [x, y] = pointAlong(route.path, tracer);
    context.beginPath();
    context.arc(x, y, 7, 0, Math.PI * 2);
    context.fillStyle = route.color + '65';
    context.fill();
    context.beginPath();
    context.arc(x, y, 3.6, 0, Math.PI * 2);
    context.fillStyle = '#ffffff';
    context.fill();
  }

  function resizeMap() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    placeStops(width < 430);
    const density = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * density);
    canvas.height = Math.round(height * density);
    background.width = canvas.width;
    background.height = canvas.height;
    const scaleX = canvas.width / mapWidth;
    const scaleY = canvas.height / mapHeight;
    context.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    backgroundContext.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    paintBackground();
    paintRoutes();
  }

  function animateRoute() {
    cancelAnimationFrame(routeFrame);
    paintRoutes();
    if (motion.matches || !context || !backgroundContext) return;
    const started = performance.now();
    const advance = now => {
      const fraction = Math.max(0, (now - started) / 1050);
      if (fraction < 1 && !motion.matches) {
        paintRoutes(fraction);
        routeFrame = requestAnimationFrame(advance);
      } else {
        paintRoutes();
      }
    };
    routeFrame = requestAnimationFrame(advance);
  }

  stops.forEach(button => {
    const { route } = button.dataset;
    button.addEventListener('click', () => {
      activeRoute = route;
      map.style.setProperty('--active-route', routes[route].color);
      stops.forEach(stop => {
        const selected = stop === button;
        stop.setAttribute('aria-pressed', String(selected));
        document.getElementById(stop.getAttribute('aria-controls')).hidden = !selected;
      });
      animateRoute();
    });
  });
  placeStops(canvas.getBoundingClientRect().width < 430);
  map.classList.add('map-ready');
  if (context && backgroundContext) {
    resizeMap();
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeMap).observe(canvas);
    } else {
      window.addEventListener('resize', resizeMap);
    }
    animateRoute();
  }

  const header = document.querySelector('.header');
  let progressFrame = 0;
  function updateProgress() {
    progressFrame = 0;
    const { scrollHeight, scrollTop, clientHeight } = document.scrollingElement;
    const progress = Math.min(1, Math.max(0, scrollTop / (scrollHeight - clientHeight || 1)));
    header.style.setProperty('--read-progress', progress.toFixed(4));
  }
  function queueProgress() {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
  }
  window.addEventListener('scroll', queueProgress, { passive: true });
  window.addEventListener('resize', queueProgress);
  if ('ResizeObserver' in window) new ResizeObserver(queueProgress).observe(document.body);
  updateProgress();
})();
