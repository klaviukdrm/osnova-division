(function () {
    'use strict';

    const WIDTH = 700;
    const HEIGHT = 650;
    const CACHE = new Map();

    // Base palette matched to UPF dark-blue site theme (neutral apparel shadows, no purple cast)
    const SHADE_PALETTE = {
        black: { hi: '#323a46', mid: '#1d232d', lo: '#11161d', seam: '#64748b' },
        white: { hi: '#ffffff', mid: '#e8edf4', lo: '#c5cedb', seam: '#94a3b8' }
    };

    const PATHS = {
        // Long-sleeve / sweatshirt / hoodie body
        longBody: 'M 256 159 Q 222 173 191 182 Q 167 190 147 217 L 78 463 Q 75 480 90 487 L 148 502 Q 161 502 166 484 L 224 332 L 217 533 Q 216 551 232 554 L 468 554 Q 484 550 483 532 L 476 332 L 534 484 Q 540 502 552 502 L 610 487 Q 625 481 622 463 L 553 217 Q 534 191 509 182 Q 475 174 444 159 Q 418 149 404 139 Q 395 173 350 175 Q 303 173 292 139 Q 276 151 256 159 Z',
        // Short-sleeve t-shirt silhouette
        tshirtBody: 'M 255 142 Q 219 156 184 166 Q 156 175 139 201 L 96 312 Q 92 325 104 333 L 169 365 Q 181 369 189 354 L 222 292 L 216 544 Q 216 562 234 565 L 466 565 Q 484 562 484 544 L 478 292 L 511 354 Q 519 369 531 365 L 596 333 Q 608 325 604 312 L 561 201 Q 544 175 516 166 Q 481 156 445 142 Q 419 132 405 123 Q 393 157 350 159 Q 307 157 295 123 Q 279 134 255 142 Z',
        hood: 'M 272 177 Q 260 139 268 108 Q 285 42 349 43 Q 414 40 431 106 Q 439 134 429 177 Q 400 188 350 187 Q 298 188 272 177 Z',
        sideHood: 'M 176 534 Q 166 414 178 297 Q 186 124 269 89 Q 372 43 459 109 Q 527 166 544 262 Q 557 326 541 418 Q 506 522 432 552 Q 283 586 176 534 Z',
        sleeve: 'M 252 84 Q 320 65 448 84 Q 469 97 460 133 L 421 522 L 407 568 Q 350 582 293 568 L 279 522 L 240 133 Q 231 97 252 84 Z',
        insideNeck: 'M 80 529 L 116 257 Q 124 218 170 207 L 249 185 Q 267 155 292 131 L 409 131 Q 428 151 451 185 L 530 207 Q 574 218 584 257 L 620 529 Q 543 565 350 564 Q 156 566 80 529 Z'
    };

    function drawPath(ctx, d, fill, stroke = 'transparent', width = 1) {
        const p = new Path2D(d);
        ctx.fillStyle = fill;
        ctx.fill(p);
        if (stroke && stroke !== 'transparent') {
            ctx.strokeStyle = stroke;
            ctx.lineWidth = width;
            ctx.stroke(p);
        }
    }

    function drawLines(ctx, d, color, width = 2, dash = []) {
        const p = new Path2D(d);
        ctx.save();
        ctx.lineWidth = width;
        ctx.lineCap = 'round';
        ctx.strokeStyle = color;
        ctx.setLineDash(dash);
        ctx.stroke(p);
        ctx.restore();
    }

    function renderMockupCanvas(kind, color, zone) {
        const canvas = document.createElement('canvas');
        canvas.width = WIDTH;
        canvas.height = HEIGHT;
        const ctx = canvas.getContext('2d');
        if (!ctx) return canvas;

        // Site navy backdrop with subtle grid
        const bgGrad = ctx.createRadialGradient(350, 230, 35, 350, 320, 460);
        bgGrad.addColorStop(0, '#162844');
        bgGrad.addColorStop(1, '#070f1d');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);

        ctx.fillStyle = 'rgba(125, 179, 252, 0.14)';
        for (let x = 18; x < WIDTH; x += 20) {
            for (let y = 18; y < HEIGHT; y += 20) {
                ctx.beginPath();
                ctx.arc(x, y, 0.85, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const tone = SHADE_PALETTE[color] || SHADE_PALETTE.black;
        const bodyGrad = ctx.createLinearGradient(120, 70, 620, 580);
        bodyGrad.addColorStop(0, tone.lo);
        bodyGrad.addColorStop(0.36, tone.hi);
        bodyGrad.addColorStop(0.65, tone.mid);
        bodyGrad.addColorStop(1, tone.lo);

        // Soft floor shadow
        ctx.save();
        ctx.fillStyle = 'rgba(2, 6, 23, 0.48)';
        ctx.filter = 'blur(12px)';
        ctx.beginPath();
        ctx.ellipse(350, 585, 210, 26, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        const edge = 'rgba(15, 23, 42, 0.42)';
        const pale = `${tone.seam}99`;
        const semi = `${tone.seam}64`;

        if (zone === 'sleeve_left' || zone === 'sleeve_right') {
            ctx.save();
            if (zone === 'sleeve_right') {
                ctx.translate(WIDTH, 0);
                ctx.scale(-1, 1);
            }
            drawPath(ctx, PATHS.sleeve, bodyGrad, edge, 3);
            drawPath(ctx, 'M 278 516 Q 350 526 422 516 L 408 569 Q 350 581 292 569 Z', tone.mid, edge, 1.5);
            drawLines(ctx, 'M 264 102 Q 290 160 314 516 M 442 108 Q 422 309 412 519 M 282 521 Q 350 532 419 521', pale, 2);
            for (let i = 0; i < 18; i += 1) {
                const rx = 294 + i * 6.5;
                drawLines(ctx, `M ${rx} 532 l 0 33`, semi, 1);
            }
            ctx.restore();
            return canvas;
        }

        if (zone === 'hood_left' || zone === 'hood_right') {
            ctx.save();
            if (zone === 'hood_right') {
                ctx.translate(WIDTH, 0);
                ctx.scale(-1, 1);
            }
            drawPath(ctx, PATHS.sideHood, bodyGrad, edge, 3);
            drawPath(ctx, 'M 178 525 Q 277 568 421 546 Q 496 525 541 419 Q 508 553 442 568 Q 285 596 178 542 Z', tone.mid, edge, 2);
            drawLines(ctx, 'M 277 88 Q 369 151 447 251 Q 526 351 496 501 M 184 519 Q 298 565 422 543 Q 495 517 531 435', pale, 3);
            drawLines(ctx, 'M 284 87 Q 377 155 453 250 Q 528 351 503 497', semi, 2, [3, 5]);
            ctx.restore();
            return canvas;
        }

        if (zone === 'tag') {
            drawPath(ctx, PATHS.insideNeck, bodyGrad, edge, 3);
            drawPath(ctx, 'M 237 198 Q 264 168 286 126 Q 348 153 414 126 Q 437 163 463 198 Q 405 277 350 274 Q 290 273 237 198 Z', tone.lo, edge, 3);
            drawPath(ctx, 'M 281 148 Q 353 182 419 148 L 442 197 Q 408 222 350 224 Q 292 221 258 196 Z', tone.mid, pale, 2);
            drawLines(ctx, 'M 259 218 Q 349 301 441 218 M 276 153 Q 345 190 426 154', pale, 2, [4, 5]);
            return canvas;
        }

        if (kind === 'tshirt') {
            drawPath(ctx, PATHS.tshirtBody, bodyGrad, edge, 3);
            if (zone === 'front') {
                drawPath(ctx, 'M 295 124 Q 322 157 350 157 Q 378 157 405 124 L 413 134 Q 391 174 350 176 Q 309 174 287 134 Z', tone.mid, pale, 2);
            } else {
                drawPath(ctx, 'M 295 124 Q 324 139 350 139 Q 376 139 405 124 L 411 133 Q 383 151 350 152 Q 317 151 289 133 Z', tone.mid, pale, 2);
            }
            [
                'M 186 168 Q 226 226 222 292',
                'M 514 168 Q 474 226 478 292',
                'M 218 542 Q 350 554 482 542',
                'M 103 314 L 173 348',
                'M 597 314 L 527 348'
            ].forEach((d) => drawLines(ctx, d, semi, 2, [4, 4]));
            return canvas;
        }

        ctx.save();
        if (kind === 'longsleeve') {
            ctx.translate(0, 44);
            ctx.scale(1, 0.92);
        }
        if (kind === 'hoodie') {
            drawPath(ctx, PATHS.hood, bodyGrad, edge, 3);
        }
        drawPath(ctx, PATHS.longBody, bodyGrad, edge, 3);

        if (kind === 'hoodie') {
            if (zone === 'front') {
                drawPath(ctx, 'M 283 160 Q 297 106 350 101 Q 399 103 420 160 Q 387 176 350 178 Q 310 177 283 160 Z', tone.lo, edge, 2);
                drawLines(ctx, 'M 328 168 Q 322 190 328 225 M 372 168 Q 378 192 372 229', pale, 4);
                drawPath(ctx, 'M 299 421 L 401 421 Q 414 453 437 471 L 437 505 L 263 505 L 263 471 Q 285 451 299 421 Z', tone.mid, semi, 2);
                drawLines(ctx, 'M 277 498 L 423 498 M 294 435 Q 281 459 269 472 M 406 435 Q 419 459 431 472', pale, 2);
            } else {
                drawPath(ctx, PATHS.hood, bodyGrad, edge, 2);
                drawLines(ctx, 'M 350 48 Q 343 119 350 184 M 276 172 Q 354 212 425 174', pale, 2);
            }
        } else {
            // Crewneck collar for longsleeve / sweatshirt
            const collarDepth = zone === 'back' ? 156 : 168;
            drawPath(ctx, `M 292 140 Q 320 ${collarDepth} 350 ${collarDepth} Q 380 ${collarDepth} 408 140 L 416 151 Q 394 ${collarDepth + 20} 350 ${collarDepth + 22} Q 306 ${collarDepth + 20} 284 151 Z`, tone.mid, pale, 2);
        }

        const seamLines = [
            'M 207 190 Q 233 254 224 333',
            'M 493 190 Q 467 254 476 333',
            'M 219 527 Q 350 539 481 527',
            'M 87 461 L 160 483',
            'M 613 461 L 540 483'
        ];
        if (kind === 'sweatshirt' || kind === 'hoodie') {
            seamLines.push(
                'M 258 243 Q 253 339 261 388',
                'M 442 243 Q 453 330 445 388'
            );
        }
        seamLines.forEach((d) => drawLines(ctx, d, semi, 2, [4, 4]));
        ctx.restore();

        return canvas;
    }

    function getMockupDataUrl(kind = 'tshirt', color = 'black', zone = 'front') {
        const key = `${kind}:${color}:${zone}`;
        if (CACHE.has(key)) {
            return CACHE.get(key);
        }
        const canvas = renderMockupCanvas(kind, color, zone);
        const url = canvas.toDataURL('image/png');
        CACHE.set(key, url);
        return url;
    }

    window.EditorGarmentArt = {
        WIDTH,
        HEIGHT,
        getMockupDataUrl
    };
})();
