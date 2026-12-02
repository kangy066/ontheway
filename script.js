/* On the Way: scrolling map story.
   Built the same way as the Seoul story: config.js holds the content, this file draws it. */
(function () {
    'use strict';

    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var story = document.getElementById('story');
    var live = document.getElementById('live');
    var msg = document.getElementById('map-message');

    var layerTypes = {
        'fill': ['fill-opacity'],
        'line': ['line-opacity'],
        'circle': ['circle-opacity', 'circle-stroke-opacity'],
        'symbol': ['icon-opacity', 'text-opacity'],
        'raster': ['raster-opacity'],
        'fill-extrusion': ['fill-extrusion-opacity'],
        'heatmap': ['heatmap-opacity']
    };

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    }
    function html(tag, cls, markup) {
        var n = el(tag, cls);
        n.innerHTML = markup;
        return n;
    }
    function figure(src, alt, caption) {
        var f = el('figure');
        var img = new Image();
        img.src = src;
        img.alt = alt || '';
        img.loading = 'lazy';
        // If an image cannot load (for example one hosted on another site), say so instead of showing a broken icon.
        img.onerror = function () {
            var p = el('p', 'img-missing', 'Image not available here: ' + (alt || src));
            f.replaceChild(p, img);
        };
        f.appendChild(img);
        if (caption) f.appendChild(el('figcaption', '', caption));
        return f;
    }

    /* ------------------------------------------------------------------
       1. Build the cards from config.chapters
    ------------------------------------------------------------------ */
    var header = el('header', 'title-block ' + config.theme);
    header.id = 'header';
    var hasHeader = false;
    // The title card is chapter 0, so the header only carries the byline and notes.
    if (config.byline || config.para1 || config.para2) {
        if (config.para1) header.appendChild(el('p', '', config.para1));
        if (config.para2) header.appendChild(el('p', 'small', config.para2));
        if (config.byline) header.appendChild(el('p', 'byline', config.byline));
        hasHeader = true;
    }

    var features = el('div');
    features.id = 'features';

    // The first chapter after each section divider, and the first of all.
    var openerIds = {}; var afterDivider = true;
    config.chapters.forEach(function (r) {
        if (r.toc) { afterDivider = true; return; }
        if (afterDivider) { openerIds[r.id] = true; afterDivider = false; }
    });

    config.chapters.forEach(function (record, idx) {
        var container = el('section', 'step');
        var chapter = el('div', 'card ' + config.theme);
        // Card style: 'accent' (maroon, white text) or 'soft' (tinted, no shadow). Default is white.
        if (record.style) record.style.split(' ').forEach(function (c) { if (c) chapter.classList.add(c); });

        // The maroon rule marks a card that opens a section. The cards that carry on from
        // it get a hairline instead, so the page is not one edge repeated forty times.
        if (record.toc || openerIds[record.id]) chapter.classList.add('topped');
        if (record.kicker) chapter.appendChild(el('p', 'kicker', record.kicker));
        if (record.title) {
            var t = el(idx === 0 ? 'h1' : 'h2', '', record.title);
            t.id = 'h-' + record.id;
            chapter.appendChild(t);
            container.setAttribute('aria-labelledby', t.id);
        }

        // Concept tags: the terms from my research that this chapter shows
        if (record.tags) {
            var tg = el('ul', 'tags');
            tg.setAttribute('aria-label', 'Concepts');
            record.tags.forEach(function (t) { tg.appendChild(html('li', '', t)); });
            chapter.appendChild(tg);
        }

        // Section divider: a table of contents with the current section opened
        if (record.toc && config.sections) {
            var secs = config.sections, cur = record.toc;
            chapter.classList.add('topped');
            chapter.insertBefore(el('p', 'kicker', 'Section ' + cur + ' of ' + secs.length), chapter.firstChild);
            var h = document.createElement('h2'); h.textContent = secs[cur - 1].title; chapter.insertBefore(h, chapter.children[1]);
            var ol = el('ol', 'toc');
            secs.forEach(function (sec, k) {
                var li = document.createElement('li');
                if (k + 1 < cur) li.className = 'done';
                if (k + 1 === cur) li.className = 'current';
                var a = document.createElement('a');
                a.href = '#' + sec.id;
                a.innerHTML = '<span class="toc-n">' + (k + 1) + '</span>' + sec.title;
                li.appendChild(a);
                if (k + 1 === cur) {
                    var sub = el('ul', 'toc-sub');
                    sec.chapters.forEach(function (cid) {
                        var ch = config.chapters.filter(function (c) { return c.id === cid; })[0];
                        if (!ch || !ch.title) return;
                        var sl = document.createElement('li'), sa = document.createElement('a');
                        sa.href = '#' + cid; sa.innerHTML = ch.title; sl.appendChild(sa); sub.appendChild(sl);
                    });
                    li.appendChild(sub);
                }
                ol.appendChild(li);
            });
            chapter.appendChild(ol);
        }

        // Order on every card: text, then pictures, then lists, then closing text.
        if (record.description) chapter.appendChild(html('p', idx === 0 ? 'lead' : '', record.description));
        if (record.description0) chapter.appendChild(html('p', '', record.description0));

        // A pull quote: { text, cite }
        if (record.quote) {
            var bq = el('blockquote', 'quote');
            bq.appendChild(html('p', '', record.quote.text));
            if (record.quote.cite) bq.appendChild(html('cite', '', record.quote.cite));
            chapter.appendChild(bq);
        }

        if (record.image)  chapter.appendChild(figure(record.image,  record.alt,  record.caption));
        if (record.image1) chapter.appendChild(figure(record.image1, record.alt1, record.caption1));
        if (record.image2) chapter.appendChild(figure(record.image2, record.alt2, record.caption2));
        // An embedded YouTube clip: { id, title, caption, start, end } (start/end in seconds, optional)
        if (record.youtube) {
            var yt = record.youtube;
            var yf = el('figure', 'yt');
            var box = el('div', 'yt-box');
            var q = '?rel=0' + (yt.start ? '&start=' + yt.start : '') + (yt.end ? '&end=' + yt.end : '');
            var ifr = document.createElement('iframe');
            ifr.src = 'https://www.youtube-nocookie.com/embed/' + yt.id + q;
            ifr.title = yt.title || 'YouTube video';
            ifr.loading = 'lazy';
            ifr.allow = 'accelerometer; encrypted-media; gyroscope; picture-in-picture';
            ifr.allowFullscreen = true;
            ifr.referrerPolicy = 'strict-origin-when-cross-origin';
            box.appendChild(ifr);
            yf.appendChild(box);
            var cap = document.createElement('figcaption');
            cap.innerHTML = (yt.caption ? yt.caption + ' ' : '') + '<a href="https://www.youtube.com/watch?v=' + yt.id + (yt.start ? '&t=' + yt.start + 's' : '') + '" target="_blank" rel="noopener">Watch on YouTube</a>';
            yf.appendChild(cap);
            chapter.appendChild(yf);
        }

        // A slideshow: [{ src, alt, caption }] with previous / next buttons
        if (record.slides) {
            var ss = el('div', 'slideshow');
            ss.setAttribute('role', 'group');
            ss.setAttribute('aria-roledescription', 'slideshow');
            ss.setAttribute('aria-label', record.slidesLabel || 'Photos');
            var frames = record.slides.map(function (sl, k) {
                var f = figure(sl.src, sl.alt, sl.caption);
                f.hidden = k !== 0;
                ss.appendChild(f);
                return f;
            });
            var bar = el('div', 'slide-bar');
            var prev = el('button', 'slide-btn', '‹ Previous'); prev.type = 'button';
            var count = el('span', 'slide-count');
            var next = el('button', 'slide-btn', 'Next ›'); next.type = 'button';
            count.setAttribute('aria-live', 'polite');
            var pos = 0;
            function show(n) {
                pos = (n + frames.length) % frames.length;
                frames.forEach(function (f, k) { f.hidden = k !== pos; });
                count.textContent = (pos + 1) + ' / ' + frames.length;
            }
            prev.addEventListener('click', function () { show(pos - 1); });
            next.addEventListener('click', function () { show(pos + 1); });
            bar.appendChild(prev); bar.appendChild(count); bar.appendChild(next);
            ss.appendChild(bar);
            show(0);
            chapter.appendChild(ss);
        }

        // A grid of photos: [{ src, alt, caption }]
        if (record.gallery) {
            var gal = el('div', 'gallery');
            record.gallery.forEach(function (g) { gal.appendChild(figure(g.src, g.alt, g.caption)); });
            chapter.appendChild(gal);
        }

        if (record.video) {
            var vf = el('figure', 'videoContainer');
            var v = document.createElement('video');
            v.controls = true;
            v.muted = true;
            v.playsInline = true;
            v.preload = 'metadata';
            v.loop = true;
            v.src = record.video;
            if (record.poster) v.poster = record.poster;
            if (record.videoLabel) v.setAttribute('aria-label', record.videoLabel);
            vf.appendChild(v);
            chapter.appendChild(vf);
        }

        if (record.stats) {
            var ul = el('ul', 'stats');
            record.stats.forEach(function (s) {
                var li = el('li');
                li.appendChild(el('strong', '', s.value));
                li.appendChild(el('span', '', s.label));
                ul.appendChild(li);
            });
            chapter.appendChild(ul);
        }
        if (record.ordered) {
            if (record.orderedTitle) chapter.appendChild(html('p', 'list-title', record.orderedTitle));
            var ol = el('ol', 'questions');
            record.ordered.forEach(function (item) { ol.appendChild(html('li', '', item)); });
            chapter.appendChild(ol);
        }

        // Rule and labor pairs: [{ rule, detail, labor }]
        if (record.pairs) {
            var tb = el('table', 'pairs');
            if (record.pairsCaption) { var cap = document.createElement('caption'); cap.innerHTML = record.pairsCaption; tb.appendChild(cap); }
            var th = document.createElement('thead');
            var hd = record.pairsHead || ['The institution’s rule', 'The rider’s labor'];
            th.innerHTML = '<tr><th scope="col">' + hd[0] + '</th><th scope="col">' + hd[1] + '</th></tr>';
            tb.appendChild(th);
            var tbody = document.createElement('tbody');
            record.pairs.forEach(function (p) {
                var tr = document.createElement('tr');
                if (p.zone) tr.className = 'zone';
                tr.innerHTML = '<th scope="row">' + p.rule + (p.detail ? '<span>' + p.detail + '</span>' : '') + '</th><td>' + p.labor + '</td>';
                tbody.appendChild(tr);
            });
            tb.appendChild(tbody);
            chapter.appendChild(tb);
        }

        // A relay of people, drawn as a row of boxes: ['Social worker', 'Interpreter', ...]
        if (record.chain) {
            if (record.chainTitle) chapter.appendChild(html('p', '', record.chainTitle));
            var ch = el('ol', 'chain');
            if (record.chainLabel) ch.setAttribute('aria-label', record.chainLabel);
            record.chain.forEach(function (item) { ch.appendChild(html('li', '', item)); });
            chapter.appendChild(ch);
        }

        if (record.list) {
            if (record.listTitle) chapter.appendChild(html('p', 'list-title', record.listTitle));
            var l = el('ul', 'plain' + (record.listLayout === 'columns' ? ' columns' : '') + (record.list.length === 2 ? ' two' : ''));
            record.list.forEach(function (item) { l.appendChild(html('li', '', item)); });
            chapter.appendChild(l);
        }
        if (record.description1) chapter.appendChild(html('p', '', record.description1));
        if (record.description2) chapter.appendChild(html('p', '', record.description2));
        if (record.note) chapter.appendChild(html('p', 'small', record.note));
        if (record.refs) {
            var rl = el('ul', 'refs');
            record.refs.forEach(function (item) { rl.appendChild(html('li', '', item)); });
            chapter.appendChild(rl);
        }

        if (record.links) {
            var p = el('p', 'links');
            record.links.forEach(function (lk) {
                var a = el('a', 'btn' + (lk.alt ? ' alt' : ''), lk.text);
                a.href = lk.href;
                p.appendChild(a);
            });
            chapter.appendChild(p);
        }

        if (idx === 0 && hasHeader) chapter.appendChild(header);

        container.id = record.id;
        container.setAttribute('data-index', idx);
        container.classList.add({ left: 'lefty', center: 'centered', right: 'righty', full: 'fully' }[record.alignment] || 'centered');
        if (record.valign === 'top') container.classList.add('v-top');
        if (record.valign === 'bottom') container.classList.add('v-bottom');
        container.appendChild(chapter);
        features.appendChild(container);
    });
    story.appendChild(features);

    if (config.footer) {
        var footer = el('footer', 'site-footer');
        footer.appendChild(el('p', 'small', config.footer));
        story.appendChild(footer);
    }

    var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
    var current = -1;

    /* ------------------------------------------------------------------
       2. Map
    ------------------------------------------------------------------ */
    var map = null, insetMap = null, ready = false, insetReady = false;

    function showMessage(text) {
        msg.style.display = 'flex';
        msg.querySelector('p').textContent = text;
    }

    var tokenOk = config.accessToken && config.accessToken.indexOf('pk.') === 0;
    if (typeof mapboxgl === 'undefined') {
        showMessage('The map library did not load. The text still tells the story.');
    } else if (!tokenOk) {
        showMessage('Add a public Mapbox token to config.js to show the map. The text still works without it.');
    } else {
        initMap();
    }

    function circlePolygon(center, radiusKm, n) {
        var pts = [], lat0 = center[1] * Math.PI / 180;
        var dLat = radiusKm / 111.32, dLng = radiusKm / (111.32 * Math.cos(lat0));
        for (var i = 0; i <= n; i++) {
            var a = (i / n) * 2 * Math.PI;
            pts.push([center[0] + dLng * Math.cos(a), center[1] + dLat * Math.sin(a)]);
        }
        return { type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [pts] } };
    }

    function arc(a, b, bend, n) {
        var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        var dx = b[0] - a[0], dy = b[1] - a[1];
        var cx = mx - dy * bend, cy = my + dx * bend, pts = [];
        for (var i = 0; i <= n; i++) {
            var t = i / n;
            pts.push([
                (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * cx + t * t * b[0],
                (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * cy + t * t * b[1]
            ]);
        }
        return { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts } };
    }

    var routePaths = {}, drawTimer = null, orbitTimer = null;

    function lineOf(pts) { return { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: pts.length > 1 ? pts : [pts[0], pts[0]] } }; }
    function pointOf(p) { return { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: p } }; }

    // Adds points along each segment so the drawing animation moves evenly.
    function densify(pts, step) {
        var out = [pts[0]];
        for (var i = 1; i < pts.length; i++) {
            var a = pts[i - 1], b = pts[i];
            var d = Math.sqrt(Math.pow(b[0] - a[0], 2) + Math.pow(b[1] - a[1], 2));
            var n = Math.max(1, Math.ceil(d / step));
            for (var k = 1; k <= n; k++) out.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]);
        }
        return out;
    }

    // Shows a route: areas, line, and a moving dot that draws the line from start to end.
    function showRoute(id, animate) {
        var pts = routePaths[id];
        if (!pts || !map.getSource(id + '-path')) return;
        ['-fill', '-outline', '-casing', '-line', '-head', '-stops', '-stoplabels'].forEach(function (suffix) {
            setLayerOpacity({ layer: id + suffix, opacity: suffix === '-fill' ? 0.14 : 1 });
        });
        if (!animate || reduceMotion) {
            map.getSource(id + '-path').setData(lineOf(pts));
            map.getSource(id + '-head').setData(pointOf(pts[pts.length - 1]));
            return;
        }
        var back = (config.routes[id] || {}).roundTrip;   // draw there, then run the dot home again
        var start = null, total = back ? 5200 : 3200;
        function frame(t) {
            if (start === null) start = t;
            var raw = Math.min(1, (t - start) / total);
            var out = back ? Math.min(1, raw / 0.62) : raw;          // outward leg
            var f = out < 0.5 ? 2 * out * out : 1 - Math.pow(-2 * out + 2, 2) / 2; // ease in-out
            var n = Math.max(1, Math.round(f * (pts.length - 1)));
            map.getSource(id + '-path').setData(lineOf(pts.slice(0, n + 1)));
            if (back && raw > 0.62) {
                var r = (raw - 0.62) / 0.38;                          // return leg, same line
                r = r < 0.5 ? 2 * r * r : 1 - Math.pow(-2 * r + 2, 2) / 2;
                n = Math.max(0, Math.round((1 - r) * (pts.length - 1)));
            }
            map.getSource(id + '-head').setData(pointOf(pts[n]));
            if (raw < 1) drawTimer = requestAnimationFrame(frame);
        }
        drawTimer = requestAnimationFrame(frame);
    }

    function hideRoute(id) {
        ['-fill', '-outline', '-casing', '-line', '-head', '-stops', '-stoplabels'].forEach(function (suffix) {
            setLayerOpacity({ layer: id + suffix, opacity: 0 });
        });
    }

    // Labels drawn as HTML markers, keyed by the layer id a chapter would address.
    var htmlLabels = { 'boroughs-labels': [] };

    function setLayerOpacity(spec) {
        var els = htmlLabels[spec.layer];
        if (els && els.length) {
            els.forEach(function (d) { d.classList.toggle('on', spec.opacity > 0); });
            return;
        }
        if (!map || !map.getLayer(spec.layer)) return;
        var props = layerTypes[map.getLayer(spec.layer).type] || [];
        props.forEach(function (prop) {
            var duration = reduceMotion ? 0 : (spec.duration != null ? spec.duration : 600);
            map.setPaintProperty(spec.layer, prop + '-transition', { duration: duration });
            map.setPaintProperty(spec.layer, prop, spec.opacity);
        });
    }

    function initMap() {
        mapboxgl.accessToken = config.accessToken;
        var first = config.chapters[0].location;
        map = new mapboxgl.Map({
            container: 'map',
            style: config.style,
            center: first.center, zoom: first.zoom, pitch: first.pitch || 0, bearing: first.bearing || 0,
            interactive: false,
            projection: config.projection || 'mercator'
        });
        map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'bottom-right');

        map.on('error', function (e) {
            var text = e && e.error ? String(e.error.message || e.error.status || '') : '';
            if (/401|403|token/i.test(text)) {
                showMessage('Mapbox rejected the token. Check that it is a public token and that this site’s URL is allowed.');
            }
        });

        if (config.inset) initInset(first);

        map.on('load', function () {
            if (config.use3dTerrain) {
                map.addSource('mapbox-dem', { type: 'raster-dem', url: 'mapbox://mapbox.mapbox-terrain-dem-v1', tileSize: 512, maxzoom: 14 });
                map.setTerrain({ source: 'mapbox-dem', exaggeration: 1.5 });
            }

            // Places
            map.addSource('places', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: config.places.map(function (p) {
                        return { type: 'Feature', properties: { name: p.name, kind: p.kind }, geometry: { type: 'Point', coordinates: p.coords } };
                    })
                }
            });
            map.addLayer({
                id: 'places-circle', type: 'circle', source: 'places',
                paint: {
                    'circle-radius': 9,
                    'circle-color': ['case', ['==', ['get', 'kind'], 'meeting'], '#ffffff', '#4C1130'],
                    'circle-stroke-color': '#4C1130', 'circle-stroke-width': 3,
                    'circle-opacity': 0, 'circle-stroke-opacity': 0
                }
            });
            map.addLayer({
                id: 'places-label', type: 'symbol', source: 'places',
                layout: { 'text-field': ['get', 'name'], 'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'], 'text-size': 14, 'text-anchor': 'left', 'text-offset': [1.1, 0], 'text-allow-overlap': true },
                paint: { 'text-color': '#1a1a1a', 'text-halo-color': '#ffffff', 'text-halo-width': 2, 'text-opacity': 0 }
            });

            // Parade
            map.addSource('parade', { type: 'geojson', data: { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: config.paradeRoute } } });
            map.addLayer({ id: 'parade-casing', type: 'line', source: 'parade', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 9, 'line-opacity': 0 } });
            map.addLayer({ id: 'parade-line', type: 'line', source: 'parade', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#4C1130', 'line-width': 5, 'line-opacity': 0 } });

            // NYU Rudin Center (2017): stations without step-free access and the cost of nearby AAR trips, 2015
            // Seoul study: where participants lived, at district level
            if (config.seoulHomes) {
                map.addSource('seoul-homes', { type: 'geojson', data: { type: 'FeatureCollection', features: config.seoulHomes.map(function (c) {
                    return { type: 'Feature', properties: {}, geometry: { type: 'Point', coordinates: c } };
                }) } });
                map.addLayer({ id: 'seoul-glow', type: 'circle', source: 'seoul-homes', paint: {
                    'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, 10, 13, 26], 'circle-color': '#4C1130', 'circle-blur': 1, 'circle-opacity': 0 } });
                map.addLayer({ id: 'seoul-homes', type: 'circle', source: 'seoul-homes', paint: {
                    'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, 4.5, 13, 9], 'circle-color': '#4C1130',
                    'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.5, 'circle-opacity': 0, 'circle-stroke-opacity': 0 } });
            }

            // Disability rate by borough (ACS 2020-2024), drawn as circles at borough centers
            if (config.boroughs) {
                map.addSource('boroughs', { type: 'geojson', data: { type: 'FeatureCollection', features: config.boroughs.map(function (b) {
                    return { type: 'Feature', properties: { label: b.name + '\n' + b.pct + '% · ' + Math.round(b.count / 1000) + 'K', count: b.count }, geometry: { type: 'Point', coordinates: b.coords } };
                }) } });
                map.addLayer({ id: 'boroughs-circles', type: 'circle', source: 'boroughs', paint: {
                    'circle-radius': ['interpolate', ['linear'], ['zoom'], 9, ['/', ['sqrt', ['get', 'count']], 9], 12, ['/', ['sqrt', ['get', 'count']], 3]],
                    'circle-color': '#4C1130', 'circle-opacity': 0, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2, 'circle-stroke-opacity': 0 } });
                if (window.mapboxgl && mapboxgl.Marker) {
                    // Drawn as HTML, not map glyphs, so the labels use the same typeface as the cards.
                    config.boroughs.forEach(function (b) {
                        var d = el('div', 'map-label on-dark');
                        d.innerHTML = '<b>' + b.name + '</b><span>' + b.pct + '% \u00b7 ' + Math.round(b.count / 1000) + 'K</span>';
                        new mapboxgl.Marker({ element: d }).setLngLat(b.coords).addTo(map);
                        htmlLabels['boroughs-labels'].push(d);
                    });
                } else {
                    map.addLayer({ id: 'boroughs-labels', type: 'symbol', source: 'boroughs',
                        layout: { 'text-field': ['get', 'label'], 'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'], 'text-size': 14, 'text-allow-overlap': true },
                        paint: { 'text-color': '#ffffff', 'text-halo-color': '#4C1130', 'text-halo-width': 1.5, 'text-opacity': 0 } });
                }
            }

            if (config.rudinStations) {
                map.addSource('rudin', { type: 'geojson', data: { type: 'FeatureCollection', features: config.rudinStations.map(function (st) {
                    return { type: 'Feature', properties: { name: st.name, label: st.name + ' · $' + (st.cost / 1e6).toFixed(1) + 'M', cost: st.cost }, geometry: { type: 'Point', coordinates: st.coords } };
                }) } });
                map.addLayer({ id: 'rudin-circles', type: 'circle', source: 'rudin', paint: {
                    'circle-radius': ['interpolate', ['linear'], ['zoom'], 10, ['*', 0.0000034, ['get', 'cost']], 14, ['*', 0.000009, ['get', 'cost']]],
                    'circle-color': '#9A5B13', 'circle-opacity': 0, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 1.5, 'circle-stroke-opacity': 0 } });
                map.addLayer({ id: 'rudin-labels', type: 'symbol', source: 'rudin', minzoom: 11.5,
                    layout: { 'text-field': ['get', 'label'], 'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'], 'text-size': 12,
                              'text-variable-anchor': ['top', 'bottom', 'left', 'right'], 'text-radial-offset': 1.4, 'text-allow-overlap': false },
                    paint: { 'text-color': '#1a1a1a', 'text-halo-color': '#ffffff', 'text-halo-width': 2, 'text-opacity': 0 } });
            }

            // One typeface for the base map's own labels, and a lighter grey, so place names
            // sit behind the cards instead of competing with them.
            (map.getStyle().layers || []).forEach(function (ly) {
                if (ly.type !== 'symbol') return;
                if (/^(places|boroughs|rudin|ride\d|relay)/.test(ly.id)) return;   // our own labels
                try {
                    if (ly.layout && ly.layout['text-field']) {
                        map.setLayoutProperty(ly.id, 'text-font', ['DIN Pro Regular', 'Arial Unicode MS Regular']);
                        map.setPaintProperty(ly.id, 'text-color', '#9b9598');
                        map.setPaintProperty(ly.id, 'text-halo-color', '#ffffff');
                        map.setPaintProperty(ly.id, 'text-halo-width', 1.2);
                    }
                } catch (e) { /* some label layers are locked; leave them as they are */ }
            });

            // Satellite imagery, turned on per chapter with satellite: true (parks and plazas)
            map.addSource('satellite', { type: 'raster', url: 'mapbox://mapbox.satellite', tileSize: 256 });
            map.addLayer({ id: 'satellite', type: 'raster', source: 'satellite', paint: { 'raster-opacity': 0, 'raster-fade-duration': 300 } },
                map.getLayer('places-circle') ? 'places-circle' : undefined);

            // 3D buildings, shown only when the camera is close and tilted
            if (config.buildings3d && map.getSource('composite')) {
                map.addLayer({
                    id: 'buildings-3d', type: 'fill-extrusion', source: 'composite', 'source-layer': 'building',
                    filter: ['==', ['get', 'extrude'], 'true'], minzoom: 12.5,
                    paint: {
                        'fill-extrusion-color': '#ddd3d7',
                        'fill-extrusion-height': ['get', 'height'],
                        'fill-extrusion-base': ['get', 'min_height'],
                        'fill-extrusion-opacity': 0.85
                    }
                });
            }

            // Routes: generalized start/end areas plus an approximate path that draws itself in.
            Object.keys(config.routes || {}).forEach(function (id) {
                var r = config.routes[id];
                var color = r.color || '#4C1130';
                var feats = [];
                if (r.from) feats.push(circlePolygon(r.from.center, r.from.radiusKm, 72));
                if (r.to) feats.push(circlePolygon(r.to.center, r.to.radiusKm, 72));
                routePaths[id] = densify(r.path, 0.0008);
                map.addSource(id + '-areas', { type: 'geojson', data: { type: 'FeatureCollection', features: feats } });
                map.addSource(id + '-path', { type: 'geojson', data: lineOf(routePaths[id]) });
                map.addSource(id + '-head', { type: 'geojson', data: pointOf(routePaths[id][routePaths[id].length - 1]) });
                map.addLayer({ id: id + '-fill', type: 'fill', source: id + '-areas', paint: { 'fill-color': color, 'fill-opacity': 0 } });
                map.addLayer({ id: id + '-outline', type: 'line', source: id + '-areas', paint: { 'line-color': color, 'line-width': 2, 'line-opacity': 0 } });
                map.addLayer({ id: id + '-casing', type: 'line', source: id + '-path', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': '#ffffff', 'line-width': 9, 'line-opacity': 0 } });
                map.addLayer({ id: id + '-line', type: 'line', source: id + '-path', layout: { 'line-cap': 'round', 'line-join': 'round' }, paint: { 'line-color': color, 'line-width': 5, 'line-opacity': 0 } });
                // Named stops along the route (start, shared pickup, end)
                if (r.stops) {
                    map.addSource(id + '-stops', { type: 'geojson', data: { type: 'FeatureCollection', features: r.stops.map(function (st) {
                        return { type: 'Feature', properties: { name: st.name, anchor: st.anchor || 'left' }, geometry: { type: 'Point', coordinates: st.coords } };
                    }) } });
                    map.addLayer({ id: id + '-stops', type: 'circle', source: id + '-stops', paint: { 'circle-radius': 6, 'circle-color': color, 'circle-stroke-color': '#ffffff', 'circle-stroke-width': 2, 'circle-opacity': 0, 'circle-stroke-opacity': 0 } });
                    map.addLayer({ id: id + '-stoplabels', type: 'symbol', source: id + '-stops',
                        layout: { 'text-field': ['get', 'name'], 'text-font': ['DIN Pro Medium', 'Arial Unicode MS Regular'], 'text-size': 13,
                                  'text-variable-anchor': ['left', 'right', 'top', 'bottom'], 'text-radial-offset': 0.9, 'text-justify': 'auto', 'text-allow-overlap': false },
                        paint: { 'text-color': '#1a1a1a', 'text-halo-color': '#ffffff', 'text-halo-width': 2, 'text-opacity': 0 } });
                }
                map.addLayer({ id: id + '-head', type: 'circle', source: id + '-head', paint: { 'circle-radius': 8, 'circle-color': '#ffffff', 'circle-stroke-color': color, 'circle-stroke-width': 4, 'circle-opacity': 0, 'circle-stroke-opacity': 0 } });
            });

            ready = true;
            if (current >= 0) applyChapter(current, true);
            else applyChapter(0, true);
        });
    }

    function initInset(first) {
        try {
            insetMap = new mapboxgl.Map({
                container: 'mapInset',
                style: config.style,
                center: first.center, zoom: 7.2, hash: false,
                interactive: false, attributionControl: false,
                projection: 'mercator'
            });
            insetMap.on('load', function () {
                var empty = { type: 'FeatureCollection', features: [] };
                insetMap.addSource('boundsSource', { type: 'geojson', data: empty });
                insetMap.addLayer({ id: 'boundsLayer', type: 'fill', source: 'boundsSource', paint: { 'fill-color': '#4C1130', 'fill-opacity': 0.25 } });
                insetMap.addLayer({ id: 'outlineLayer', type: 'line', source: 'boundsSource', paint: { 'line-color': '#4C1130', 'line-width': 1.5 } });
                insetReady = true;
                updateInset();
            });
            map.on('move', updateInset);
        } catch (err) {
            insetMap = null;
        }
    }

    function updateInset() {
        if (!insetMap || !insetReady || !map) return;
        var b = map.getBounds();
        var sw = b.getSouthWest(), ne = b.getNorthEast();
        insetMap.getSource('boundsSource').setData({
            type: 'FeatureCollection',
            features: [{ type: 'Feature', properties: {}, geometry: { type: 'Polygon', coordinates: [[
                [sw.lng, sw.lat], [ne.lng, sw.lat], [ne.lng, ne.lat], [sw.lng, ne.lat], [sw.lng, sw.lat]
            ]] } }]
        });
        var c = map.getCenter();
        insetMap.jumpTo({ center: [c.lng, c.lat] });
    }

    /* ------------------------------------------------------------------
       3. Chapters: camera + layers
    ------------------------------------------------------------------ */
    var lastChapter = null;

    function applyChapter(i, instant) {
        var chapter = config.chapters[i];
        if (!chapter) return;
        current = i;
        steps.forEach(function (s, k) { s.classList.toggle('active', k === i); });
        document.body.classList.toggle('side-left', chapter.alignment === 'left');
        document.body.classList.toggle('no-inset', chapter.alignment === 'full');
        if (live) live.textContent = chapter.say || chapter.title || '';
        if (!ready) return;

        if (lastChapter && lastChapter !== chapter && lastChapter.onChapterExit) lastChapter.onChapterExit.forEach(setLayerOpacity);
        if (chapter.onChapterEnter) chapter.onChapterEnter.forEach(setLayerOpacity);
        setLayerOpacity({ layer: 'satellite', opacity: chapter.satellite ? 1 : 0, duration: 900 });

        // Routes: "draw" animates the line in; "routes" just shows them.
        if (drawTimer) cancelAnimationFrame(drawTimer);
        if (orbitTimer) clearTimeout(orbitTimer);
        var wanted = (chapter.routes || []).concat(chapter.draw ? [chapter.draw] : []);
        Object.keys(routePaths).forEach(function (id) { if (wanted.indexOf(id) === -1) hideRoute(id); });
        (chapter.routes || []).forEach(function (id) { if (id !== chapter.draw) showRoute(id, false); });
        if (chapter.draw) showRoute(chapter.draw, !instant);
        lastChapter = chapter;

        var desktop = window.innerWidth > 760;
        var side = chapter.alignment === 'right' ? 'right' : (chapter.alignment === 'left' ? 'left' : null);
        var still = instant || reduceMotion;
        var opts = { duration: still ? 0 : (chapter.speed || 2600), essential: false };

        if (chapter.bounds) {
            var vh = window.innerHeight;
            var pad = desktop
                ? { top: (!side && chapter.valign === 'top') ? Math.round(vh * 0.5) : 70,
                    bottom: (!side && chapter.valign === 'bottom') ? Math.round(vh * 0.5) : 70,
                    left: side === 'left' ? 600 : 70, right: side === 'right' ? 600 : 70 }
                : { top: 40, bottom: 30, left: 30, right: 30 };
            map.fitBounds(chapter.bounds, Object.assign({ padding: pad, maxZoom: 16, pitch: chapter.pitch || 0, bearing: chapter.bearing || 0 }, opts));
        } else if (chapter.location) {
            var c = chapter.location;
            var padding = desktop
                ? { top: (!side && chapter.valign === 'top') ? Math.round(window.innerHeight * 0.45) : 0,
                    bottom: (!side && chapter.valign === 'bottom') ? Math.round(window.innerHeight * 0.45) : 0,
                    left: side === 'left' ? 480 : 0, right: side === 'right' ? 480 : 0 }
                : { top: 0, bottom: 0, left: 0, right: 0 };
            var target = Object.assign({ center: c.center, zoom: c.zoom, pitch: c.pitch || 0, bearing: c.bearing || 0, padding: padding }, opts);
            if (still) map.jumpTo(target); else map.flyTo(Object.assign(target, { curve: 1.3 }));
        }

        // Slow turn after arriving, so the map keeps moving while you read.
        if (chapter.orbit && !still) {
            var arrive = opts.duration + 200;
            orbitTimer = setTimeout(function () {
                if (current !== i) return;
                map.easeTo({ bearing: map.getBearing() + chapter.orbit, duration: 24000, easing: function (t) { return t; }, essential: false });
            }, arrive);
        }
    }

    /* ------------------------------------------------------------------
       4. Scroll, keyboard, toggle
    ------------------------------------------------------------------ */
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    var i = parseInt(e.target.getAttribute('data-index'), 10);
                    if (i !== current) applyChapter(i, false);
                }
            });
        }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
        steps.forEach(function (s) { io.observe(s); });
    }
    applyChapter(0, true);

    document.addEventListener('keydown', function (e) {
        if (e.target && /^(INPUT|TEXTAREA|SELECT|VIDEO)$/.test(e.target.tagName)) return;
        var dir = e.key === 'ArrowRight' ? 1 : (e.key === 'ArrowLeft' ? -1 : 0);
        if (!dir || e.altKey || e.ctrlKey || e.metaKey) return;
        var next = Math.max(0, Math.min(steps.length - 1, current + dir));
        if (next !== current) {
            e.preventDefault();
            steps[next].scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
            var h = steps[next].querySelector('h1, h2');
            if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
        }
    });

    var toggle = document.getElementById('toggle-text');
    toggle.addEventListener('click', function () {
        var hidden = document.body.classList.toggle('text-hidden');
        toggle.setAttribute('aria-pressed', hidden ? 'true' : 'false');
        toggle.textContent = hidden ? 'Show text' : 'Hide text';
    });

    window.addEventListener('resize', function () { if (map) map.resize(); if (insetMap) insetMap.resize(); });
})();
