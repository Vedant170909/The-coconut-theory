/* ============================================================================
   THE COCONUT TREE — Hand-Drawn Articulated SVG Illustration Builders
   Keeps index.html semantic and readable while giving every page bespoke ink art
   ============================================================================ */

(function (global) {
  'use strict';

  /**
   * Builds the Chapter 1 Coconut Tree SVG (viewBox 0 0 520 560).
   * The falling hero coconut is an interactive HTML <button> overlay so it
   * has rock-solid focus/hover/click ergonomics across all screen sizes.
   */
  function buildCh1TreeSVG() {
    return `
    <svg viewBox="0 0 520 560" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hand-drawn illustration of a tall curved coconut palm tree">
      <defs>
        <pattern id="ch1-hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="#111111" stroke-width="1.3" opacity="0.22"/>
        </pattern>
      </defs>

      <!-- Subtle sun / journal compass doodle behind tree -->
      <circle cx="388" cy="108" r="46" fill="#ffe135" opacity="0.48"/>
      <circle cx="388" cy="108" r="54" stroke="#111111" stroke-width="1.6" stroke-dasharray="6 7" opacity="0.35"/>
      <g stroke="#111111" stroke-width="1.8" stroke-linecap="round" opacity="0.4">
        <line x1="388" y1="42" x2="388" y2="32"/>
        <line x1="442" y1="70" x2="450" y2="63"/>
        <line x1="454" y1="120" x2="465" y2="122"/>
        <line x1="334" y1="70" x2="326" y2="62"/>
      </g>

      <!-- Tiny hand-drawn bird doodles -->
      <path d="M108 118c7-7 14-7 19 0 5-7 12-7 19 0" stroke="#111111" stroke-width="2" stroke-linecap="round" opacity="0.55"/>
      <path d="M148 92c5-5 10-5 13 0 4-5 9-5 13 0" stroke="#111111" stroke-width="1.8" stroke-linecap="round" opacity="0.4"/>

      <!-- Faint plumb line showing vertical gravity drop trajectory -->
      <line id="ch1-drop-guide" x1="227" y1="210" x2="227" y2="492" stroke="#0070ff" stroke-width="1.8" stroke-dasharray="5 7" opacity="0.35"/>
      <text id="ch1-g-label" x="213" y="346" text-anchor="end" fill="#0070ff" font-family="Caveat, cursive" font-size="20" font-weight="700" opacity="0.72">g = 9.81 m/s² ↓</text>

      <!-- Curved organic palm tree trunk -->
      <g id="ch1-trunk">
        <path d="M334 504 C 350 426, 360 326, 316 218 L 282 152 L 308 148 L 344 214 C 392 324, 386 426, 376 508 Z"
              fill="#e9e1cf" stroke="#111111" stroke-width="3.2" stroke-linejoin="round"/>
        <!-- Cross-hatched shadow edge inside trunk -->
        <path d="M322 216 C 362 324, 355 426, 344 506 L 376 508 C 386 426, 392 324, 344 214 L 308 148 L 296 150 Z"
              fill="url(#ch1-hatch)"/>
        <!-- Hand-drawn bark ring ridges -->
        <g stroke="#111111" stroke-width="2.1" stroke-linecap="round" opacity="0.72">
          <path d="M333 482c14 5 28 5 44 1"/>
          <path d="M338 456c14 4 28 4 42 0"/>
          <path d="M342 429c14 4 28 4 41 0"/>
          <path d="M345 402c14 4 27 3 39-1"/>
          <path d="M346 374c14 3 26 2 37-2"/>
          <path d="M344 346c14 3 26 2 36-2"/>
          <path d="M339 318c13 2 25 1 35-3"/>
          <path d="M332 290c13 2 24 0 34-4"/>
          <path d="M323 262c12 1 24-1 33-5"/>
          <path d="M312 234c12 1 22-2 31-6"/>
          <path d="M300 206c11 0 21-3 29-7"/>
          <path d="M290 180c10 0 18-3 26-6"/>
        </g>
      </g>

      <!-- Palm Fronds Group (gentle breeze animation) -->
      <g class="ch1-fronds">
        <!-- Back fronds -->
        <path d="M295 154 C 242 94, 152 80, 92 126 C 148 112, 224 128, 286 160 Z" fill="#138446" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M298 152 C 344 76, 434 52, 496 92 C 438 88, 368 112, 306 160 Z" fill="#138446" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Upper center fronds -->
        <path d="M294 148 C 258 74, 212 32, 156 32 C 204 52, 246 96, 286 154 Z" fill="#18a558" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M298 148 C 316 74, 344 30, 392 22 C 362 54, 332 98, 304 154 Z" fill="#18a558" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Sweeping foreground fronds -->
        <path d="M292 156 C 216 122, 134 154, 88 228 C 146 186, 218 164, 288 170 Z" fill="#21bd68" stroke="#111111" stroke-width="2.9" stroke-linejoin="round"/>
        <path d="M302 158 C 378 128, 456 154, 492 228 C 434 188, 370 172, 306 172 Z" fill="#21bd68" stroke="#111111" stroke-width="2.9" stroke-linejoin="round"/>
        <path d="M296 162 C 334 176, 386 226, 404 294 C 374 238, 336 200, 298 178 Z" fill="#18a558" stroke="#111111" stroke-width="2.6" stroke-linejoin="round"/>

        <!-- Leaflet ink cuts along main fronds for hand-drawn charm -->
        <g stroke="#111111" stroke-width="1.8" stroke-linecap="round">
          <line x1="230" y1="142" x2="216" y2="162"/>
          <line x1="196" y1="144" x2="180" y2="168"/>
          <line x1="160" y1="156" x2="146" y2="184"/>
          <line x1="128" y1="176" x2="116" y2="202"/>
          <line x1="358" y1="144" x2="372" y2="166"/>
          <line x1="396" y1="148" x2="412" y2="174"/>
          <line x1="432" y1="162" x2="446" y2="188"/>
          <line x1="464" y1="184" x2="474" y2="210"/>
          <line x1="232" y1="108" x2="220" y2="128"/>
          <line x1="192" y1="98" x2="180" y2="118"/>
          <line x1="356" y1="98" x2="368" y2="120"/>
          <line x1="400" y1="82" x2="412" y2="104"/>
        </g>

        <!-- Center rib highlights -->
        <path d="M290 162 C 218 140, 146 164, 100 218" stroke="#d6f5e3" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
        <path d="M304 162 C 378 140, 444 164, 484 218" stroke="#d6f5e3" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>

        <!-- Crown tuft + companion coconuts remaining on the tree -->
        <path d="M272 162 Q 294 146 318 164 Q 306 184 282 182 Z" fill="#6b4423" stroke="#111111" stroke-width="2.4"/>
        <g transform="translate(274,166)">
          <ellipse cx="14" cy="16" rx="14" ry="15" fill="#7c4f24" stroke="#111111" stroke-width="2.6"/>
          <circle cx="9" cy="13" r="1.7" fill="#111111"/>
          <circle cx="17" cy="13" r="1.7" fill="#111111"/>
        </g>
        <g transform="translate(301,164)">
          <ellipse cx="14" cy="16" rx="13.5" ry="15" fill="#6c421d" stroke="#111111" stroke-width="2.6"/>
          <circle cx="10" cy="13" r="1.7" fill="#111111"/>
          <circle cx="18" cy="14" r="1.7" fill="#111111"/>
        </g>
        <!-- Small snapped stem stub left behind when hero coconut falls -->
        <path d="M270 164 C 248 162, 232 166, 227 174" stroke="#111111" stroke-width="2.8" stroke-linecap="round"/>
      </g>

      <!-- Comic *snap!* doodle near stem -->
      <g id="ch1-snap-text" class="ch1-snap-text">
        <text x="170" y="160" fill="#ff5c1a" font-family="Caveat, cursive" font-size="24" font-weight="700" transform="rotate(-14 170 160)">*snap!*</text>
        <path d="M210 172l-10-6M214 182l-11 2" stroke="#ff5c1a" stroke-width="2.2" stroke-linecap="round"/>
      </g>

      <!-- Ground shadow where the coconut lands -->
      <ellipse id="ch1-coco-shadow" cx="227" cy="505" rx="10" ry="3.5" fill="#111111" opacity="0.16"/>

      <!-- Ground Mound & Grass Tufts -->
      <path d="M52 508 C 148 486, 338 484, 486 510 C 446 532, 138 534, 52 508 Z"
            fill="#ebe5d5" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
      <path d="M52 508 C 148 486, 338 484, 486 510" fill="none" stroke="#18a558" stroke-width="5" stroke-linecap="round" opacity="0.35"/>
      <path d="M98 518 C 180 512, 340 512, 434 520" stroke="#111111" stroke-width="1.6" stroke-dasharray="6 7" opacity="0.35"/>

      <!-- Tree base shadow -->
      <ellipse cx="360" cy="508" rx="46" ry="9" fill="#111111" opacity="0.18"/>

      <!-- Grass doodles & pebbles -->
      <g stroke="#111111" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
        <path d="M120 499l-4-11M122 499l2-14M125 499l6-9"/>
        <path d="M294 494l-4-10M296 494l2-13M299 494l6-8"/>
        <path d="M412 500l-3-10M415 500l3-12M418 500l7-8"/>
      </g>
      <ellipse cx="164" cy="512" rx="7" ry="3.5" fill="#faf8f2" stroke="#111111" stroke-width="1.8"/>
      <ellipse cx="442" cy="515" rx="5.5" ry="3" fill="#ffe135" stroke="#111111" stroke-width="1.8"/>

      <!-- Impact dust puff -->
      <g id="ch1-impact-puff" class="ch1-impact-puff">
        <path d="M196 498 C 186 488, 194 476, 206 480" stroke="#111111" stroke-width="2.2" stroke-linecap="round" fill="#fff"/>
        <path d="M258 498 C 268 488, 260 476, 248 480" stroke="#111111" stroke-width="2.2" stroke-linecap="round" fill="#fff"/>
        <line x1="184" y1="490" x2="173" y2="483" stroke="#ff5c1a" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="270" y1="490" x2="281" y2="483" stroke="#ff5c1a" stroke-width="2.4" stroke-linecap="round"/>
        <line x1="227" y1="464" x2="227" y2="452" stroke="#ffe135" stroke-width="2.8" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  /**
   * Builds the Chapter 2 Alternate-History Storybook SVG (viewBox 0 0 1000 485).
   * Articulated named groups allow JS to choreograph every beat cleanly.
   */
  function buildCh2SceneSVG() {
    return `
    <svg viewBox="0 0 1000 485" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Animated hand-drawn story of Isaac Newton sitting under a coconut tree instead of an apple tree">
      <defs>
        <pattern id="s2-hatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <line x1="0" y1="0" x2="0" y2="7" stroke="#111111" stroke-width="1.1" opacity="0.18"/>
        </pattern>
      </defs>

      <!-- Background sketchy hills & clouds -->
      <path d="M0 402 Q 160 356, 330 392 T 680 388 T 1000 398 L 1000 485 L 0 485 Z" fill="#f3efe4"/>
      <g stroke="#111111" stroke-width="1.7" stroke-linecap="round" opacity="0.28" fill="#ffffff">
        <path d="M96 92 C 92 72, 118 66, 128 76 C 142 60, 174 68, 174 86 C 190 88, 190 108, 172 108 L 102 108 C 86 108, 82 94, 96 92 Z"/>
        <path d="M770 86 C 768 68, 792 64, 800 74 C 814 58, 844 66, 844 82 C 858 84, 856 102, 842 102 L 776 102 C 762 102, 760 88, 770 86 Z"/>
      </g>

      <!-- Editorial corner date stamp (pill backing so fronds never clash) -->
      <g>
        <rect x="16" y="14" width="182" height="28" rx="14" fill="rgba(253, 252, 247, 0.94)" stroke="#111111" stroke-width="1.8"/>
        <text x="107" y="33" text-anchor="middle" fill="#111111" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700" letter-spacing="1.2">WOOLSTHORPE · 1666</text>
      </g>

      <!-- Word-Swap Callout Banner (Apple -> Coconut!) -->
      <g id="s2-word-apple" opacity="1">
        <rect x="520" y="54" width="218" height="44" rx="20" fill="#ffffff" stroke="#111111" stroke-width="2.4"/>
        <text x="629" y="83" text-anchor="middle" fill="#111111" font-family="Caveat, cursive" font-size="30" font-weight="700">“An Apple Tree”</text>
        <line id="s2-apple-strike" x1="538" y1="77" x2="720" y2="75" stroke="#ff5c1a" stroke-width="4.5" stroke-linecap="round" opacity="0"/>
      </g>
      <g id="s2-word-coconut" opacity="0">
        <rect x="546" y="110" width="250" height="48" rx="14" fill="#ffe135" stroke="#111111" stroke-width="2.6"/>
        <text x="671" y="143" text-anchor="middle" fill="#111111" font-family="Caveat, cursive" font-size="31" font-weight="700">Nope — COCONUT! ↘</text>
      </g>

      <!-- Grass Ground Line -->
      <path d="M22 414 Q 260 404, 500 415 T 978 412" stroke="#111111" stroke-width="3" stroke-linecap="round"/>
      <path d="M40 426 Q 320 420, 620 428 T 960 424" stroke="#111111" stroke-width="1.4" stroke-dasharray="8 8" opacity="0.26"/>
      <g stroke="#111111" stroke-width="2" stroke-linecap="round">
        <path d="M126 413l-4-11M130 413l2-14M135 413l6-9"/>
        <path d="M566 414l-4-10M570 414l1-13M574 414l5-8"/>
        <path d="M902 413l-3-10M906 413l2-12M910 413l6-9"/>
      </g>

      <!-- Focus highlight ring around tree for final scene -->
      <ellipse id="s2-focus-ring" class="s2-focus-pulse" cx="318" cy="240" rx="196" ry="204" stroke="#0070ff" stroke-width="3.2" stroke-dasharray="10 10" opacity="0"/>

      <!-- ==================== 1. APPLE TREE ==================== -->
      <g id="s2-apple-tree" opacity="1">
        <ellipse cx="296" cy="414" rx="84" ry="12" fill="#111111" opacity="0.14"/>
        <path d="M266 414 C 276 346, 274 286, 260 226 L 314 226 C 306 286, 308 346, 328 414 Z"
              fill="#d9c6a9" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
        <path d="M294 226 C 288 286, 290 346, 304 414 L 328 414 C 308 346, 306 286, 314 226 Z" fill="url(#s2-hatch)"/>
        <!-- Fluffy hand-drawn canopy -->
        <path d="M170 224 C 148 186, 174 134, 218 134 C 232 90, 290 76, 330 104 C 378 82, 424 118, 412 162 C 446 184, 434 242, 386 244 C 362 272, 294 272, 262 254 C 224 270, 172 256, 170 224 Z"
              fill="#86d19f" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
        <!-- Apples -->
        <circle cx="238" cy="180" r="11" fill="#ff5c1a" stroke="#111111" stroke-width="2.2"/>
        <circle cx="308" cy="146" r="11.5" fill="#ff5c1a" stroke="#111111" stroke-width="2.2"/>
        <circle cx="364" cy="198" r="10.5" fill="#ff5c1a" stroke="#111111" stroke-width="2.2"/>
        <circle cx="278" cy="218" r="10" fill="#ff5c1a" stroke="#111111" stroke-width="2.2"/>
        <circle cx="342" cy="168" r="9.5" fill="#ff5c1a" stroke="#111111" stroke-width="2.2"/>
      </g>

      <!-- ==================== 2. COCONUT TREE ==================== -->
      <g id="s2-coconut-tree" opacity="0">
        <ellipse cx="298" cy="414" rx="76" ry="11" fill="#111111" opacity="0.14"/>
        <path d="M276 414 C 254 344, 250 250, 282 152 L 310 152 C 282 250, 286 344, 314 414 Z"
              fill="#e9e1cf" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
        <path d="M294 152 C 266 250, 270 344, 294 414 L 314 414 C 286 344, 282 250, 310 152 Z" fill="url(#s2-hatch)"/>
        <g stroke="#111111" stroke-width="1.9" stroke-linecap="round" opacity="0.68">
          <path d="M270 388c12 3 24 3 36 0"/>
          <path d="M266 360c12 3 24 2 35-1"/>
          <path d="M262 332c12 3 24 2 34-1"/>
          <path d="M260 304c12 2 24 1 34-2"/>
          <path d="M261 276c12 2 23 1 33-2"/>
          <path d="M264 248c12 2 23 0 33-3"/>
          <path d="M268 220c12 1 22 0 32-3"/>
          <path d="M274 192c11 1 21-1 30-4"/>
        </g>
        <g class="s2-fronds">
          <path d="M296 150 C 232 82, 138 78, 86 128 C 148 112, 224 124, 290 158 Z" fill="#138446" stroke="#111111" stroke-width="2.6"/>
          <path d="M298 148 C 358 76, 446 66, 496 116 C 434 102, 366 120, 304 156 Z" fill="#138446" stroke="#111111" stroke-width="2.6"/>
          <path d="M294 146 C 254 78, 214 54, 172 62 C 216 78, 252 108, 288 152 Z" fill="#18a558" stroke="#111111" stroke-width="2.6"/>
          <path d="M300 146 C 330 66, 376 26, 434 32 C 388 58, 344 100, 306 152 Z" fill="#18a558" stroke="#111111" stroke-width="2.6"/>
          <path d="M292 154 C 218 128, 148 164, 114 232 C 166 188, 226 168, 292 168 Z" fill="#21bd68" stroke="#111111" stroke-width="2.6"/>
          <path d="M302 156 C 378 130, 442 162, 476 226 C 424 186, 366 168, 306 168 Z" fill="#21bd68" stroke="#111111" stroke-width="2.6"/>
          <!-- Attached sibling coconuts -->
          <ellipse cx="282" cy="174" rx="14" ry="15" fill="#7c4f24" stroke="#111111" stroke-width="2.5"/>
          <ellipse cx="309" cy="172" rx="14" ry="15" fill="#6c421d" stroke="#111111" stroke-width="2.5"/>
          <ellipse cx="297" cy="186" rx="13" ry="14" fill="#8b5a2b" stroke="#111111" stroke-width="2.5"/>
        </g>
      </g>

      <!-- Comic puff cloud for swapping trees -->
      <g id="s2-eraser-cloud" opacity="0">
        <path d="M168 250 C 122 220, 140 146, 198 138 C 216 80, 310 60, 358 106 C 426 88, 466 156, 434 214 C 464 268, 412 318, 356 296 C 310 342, 220 328, 194 282 C 162 288, 148 268, 168 250 Z"
              fill="#ffe135" stroke="#111111" stroke-width="3.2"/>
        <text x="298" y="218" text-anchor="middle" fill="#111111" font-family="Caveat, cursive" font-size="46" font-weight="700">POOF!</text>
      </g>

      <!-- ==================== 3. ISAAC NEWTON ==================== -->
      <g id="s2-newton-group" opacity="0">
        <g id="s2-newton-body">
          <!-- Shadow -->
          <ellipse cx="428" cy="414" rx="44" ry="8" fill="#111111" opacity="0.16"/>
          <!-- Legs stretched forward sitting -->
          <path d="M402 400 L 468 400 C 476 400, 480 412, 470 414 L 396 414 Z" fill="#2c2c2e" stroke="#111111" stroke-width="2.6" stroke-linejoin="round"/>
          <!-- Buckled shoe -->
          <path d="M466 394 L 484 394 C 492 394, 494 414, 480 414 L 466 414 Z" fill="#111111"/>
          <rect x="472" y="399" width="7" height="6" fill="#ffe135"/>
          <!-- 17th-century dark coat torso -->
          <path d="M398 338 C 392 362, 386 388, 384 406 L 444 406 L 446 340 Z" fill="#1e2228" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- White cravat / collar -->
          <path d="M422 338 L 434 338 L 432 362 L 424 358 Z" fill="#ffffff" stroke="#111111" stroke-width="1.8"/>
          <!-- Head -->
          <circle cx="426" cy="316" r="22" fill="#fce7d2" stroke="#111111" stroke-width="2.6"/>
          <!-- Iconic Curled Wig -->
          <g id="s2-newton-wig">
            <path d="M403 318 C 392 308, 396 290, 412 288 C 424 282, 444 286, 448 302 C 446 296, 434 294, 424 298 C 414 302, 414 322, 414 338 C 402 340, 396 332, 403 318 Z"
                  fill="#edeae2" stroke="#111111" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M403 324 C 394 330, 394 344, 406 344 C 416 344, 416 332, 408 326" fill="#edeae2" stroke="#111111" stroke-width="2.1"/>
          </g>
          <!-- Face expressions (updated via JS) -->
          <g id="s2-newton-eyes">
            <circle cx="431" cy="313" r="2.2" fill="#111111"/>
            <circle cx="441" cy="313" r="2.2" fill="#111111"/>
          </g>
          <path id="s2-newton-mouth" d="M432 325 Q 437 329 442 324" stroke="#111111" stroke-width="2.2" stroke-linecap="round" fill="none"/>
          <!-- Resting arm holding small quill -->
          <path d="M404 356 L 424 374 L 444 370" stroke="#1e2228" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M404 356 L 424 374 L 444 370" stroke="#111111" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          <circle cx="446" cy="370" r="6" fill="#fce7d2" stroke="#111111" stroke-width="2"/>
          <!-- Animated rubbing-head arm (hidden until bonk) -->
          <g id="s2-newton-arm-rub" opacity="0">
            <path d="M442 350 C 460 338, 464 316, 442 300" stroke="#1e2228" stroke-width="10" stroke-linecap="round" fill="none"/>
            <circle cx="438" cy="298" r="6.5" fill="#fce7d2" stroke="#111111" stroke-width="2"/>
          </g>
        </g>

        <!-- Spinning dizzy stars -->
        <g id="s2-stars" opacity="0">
          <path d="M402 272l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#ffe135" stroke="#111111" stroke-width="1.5"/>
          <path d="M454 276l2.5 6 6 .8-4.2 4.2 1 6-5.3-3-5.3 3 1-6-4.2-4.2 6-.8z" fill="#ff5c1a" stroke="#111111" stroke-width="1.5"/>
          <circle cx="428" cy="264" r="4" fill="#0070ff" stroke="#111111" stroke-width="1.4"/>
        </g>

        <!-- Comic speech bubble -->
        <g id="s2-speech" opacity="0">
          <path d="M472 222 C 472 206, 492 198, 514 198 L 690 198 C 712 198, 728 210, 728 228 L 728 248 C 728 266, 712 278, 690 278 L 520 278 L 484 294 L 496 274 C 480 268, 472 256, 472 242 Z"
                fill="#ffffff" stroke="#111111" stroke-width="2.6" stroke-linejoin="round"/>
          <text id="s2-speech-text" x="600" y="234" text-anchor="middle" fill="#111111" font-family="Caveat, cursive" font-size="25" font-weight="700">Ow! Way heavier than</text>
          <text id="s2-speech-text2" x="600" y="261" text-anchor="middle" fill="#111111" font-family="Caveat, cursive" font-size="25" font-weight="700">an apple…</text>
        </g>
      </g>

      <!-- Falling Coconut #1 (hits Newton) -->
      <g id="s2-falling-coconut" opacity="0">
        <line x1="-10" y1="-44" x2="-10" y2="-18" stroke="#111111" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
        <line x1="0" y1="-58" x2="0" y2="-22" stroke="#111111" stroke-width="2.2" stroke-linecap="round" opacity="0.65"/>
        <line x1="10" y1="-40" x2="10" y2="-18" stroke="#111111" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
        <ellipse cx="0" cy="0" rx="18" ry="19.5" fill="#8b5a2b" stroke="#111111" stroke-width="2.8"/>
        <circle cx="-5" cy="-4" r="2.1" fill="#111111"/>
        <circle cx="6" cy="-4" r="2.1" fill="#111111"/>
        <circle cx="1" cy="5" r="2.2" fill="#111111"/>
      </g>

      <!-- BONK! Burst -->
      <g id="s2-bonk" opacity="0" transform="translate(426, 286)">
        <polygon points="0,-54 14,-28 46,-36 30,-10 56,8 28,16 34,44 8,26 -14,48 -18,18 -48,16 -24,-6 -40,-34 -10,-22"
                 fill="#ffe135" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
        <text x="0" y="9" text-anchor="middle" fill="#ff5c1a" font-family="Fraunces, serif" font-size="28" font-weight="900">BONK!</text>
      </g>

      <!-- ==================== 4. ILLUSTRATED BOOK ==================== -->
      <g id="s2-book-group" opacity="0">
        <!-- Shadow -->
        <ellipse cx="735" cy="414" rx="112" ry="12" fill="#111111" opacity="0.16"/>
        <!-- Open cream pages base -->
        <g id="s2-book-pages">
          <!-- Left page -->
          <path d="M624 388 Q 680 374, 735 388 L 735 280 Q 680 264, 624 282 Z"
                fill="#ffffff" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Right page -->
          <path d="M735 388 Q 792 374, 846 388 L 846 282 Q 792 264, 735 280 Z"
                fill="#faf6ea" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
          <!-- Spine & edge stack -->
          <path d="M618 394 Q 680 382, 735 394 Q 792 382, 852 394 L 846 388 L 735 388 L 624 388 Z"
                fill="#111111"/>
          <!-- Hand-drawn diagrams inside pages -->
          <text x="640" y="305" fill="#111111" font-family="Caveat, cursive" font-size="20" font-weight="700">Notes on</text>
          <text x="640" y="324" fill="#ff5c1a" font-family="Caveat, cursive" font-size="21" font-weight="700">Falling Stuff</text>
          <line x1="640" y1="336" x2="718" y2="334" stroke="#111111" stroke-width="1.6" stroke-dasharray="4 3"/>
          <line x1="640" y1="350" x2="712" y2="349" stroke="#111111" stroke-width="1.6"/>
          <line x1="640" y1="364" x2="698" y2="363" stroke="#111111" stroke-width="1.6"/>
          <!-- Right page orbit & force arrow sketch -->
          <circle cx="791" cy="326" r="24" stroke="#0070ff" stroke-width="2.2" stroke-dasharray="4 4" fill="none"/>
          <circle cx="791" cy="326" r="10" fill="#18a558" stroke="#111111" stroke-width="1.8"/>
          <circle cx="814" cy="316" r="4.5" fill="#ffe135" stroke="#111111" stroke-width="1.4"/>
          <path d="M770 366 h42" stroke="#111111" stroke-width="2" stroke-linecap="round"/>
          <text x="791" y="362" text-anchor="middle" fill="#0070ff" font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700">F = Gm₁m₂/r²</text>
        </g>

        <!-- Hinged front cover (scales closed -> flipped open in JS) -->
        <g id="s2-book-cover">
          <path d="M735 280 L 848 280 L 848 390 L 735 390 Z" fill="#18a558" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
          <rect x="752" y="302" width="78" height="44" rx="6" fill="#ffe135" stroke="#111111" stroke-width="2"/>
          <text x="791" y="322" text-anchor="middle" fill="#111111" font-family="Fraunces, serif" font-size="12" font-weight="900">PRINCIPIA</text>
          <text x="791" y="338" text-anchor="middle" fill="#111111" font-family="Caveat, cursive" font-size="14" font-weight="700">(coconut ed.)</text>
        </g>
      </g>

      <!-- Second Falling Coconut in Final Focus Scene -->
      <g id="s2-second-coconut" opacity="0">
        <line x1="-8" y1="-44" x2="-8" y2="-20" stroke="#0070ff" stroke-width="2" stroke-linecap="round"/>
        <line x1="8" y1="-38" x2="8" y2="-18" stroke="#0070ff" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="0" cy="0" rx="18" ry="19.5" fill="#8b5a2b" stroke="#111111" stroke-width="2.8"/>
        <circle cx="-5" cy="-4" r="2.1" fill="#111111"/>
        <circle cx="6" cy="-4" r="2.1" fill="#111111"/>
        <circle cx="1" cy="5" r="2.2" fill="#111111"/>
      </g>
    </svg>`;
  }

  /**
   * Generates a tiny hand-drawn planet swatch SVG for planet selector chips.
   */
  function buildPlanetSwatchSVG(planet) {
    let extra = '';
    if (planet.id === 'saturn') {
      extra = `<ellipse cx="16" cy="16" rx="14" ry="4.4" fill="none" stroke="#111111" stroke-width="2.2" transform="rotate(-18 16 16)"/>`;
    } else if (planet.id === 'uranus') {
      extra = `<ellipse cx="16" cy="16" rx="13" ry="3.2" fill="none" stroke="#111111" stroke-width="1.6" transform="rotate(68 16 16)"/>`;
    } else if (planet.id === 'jupiter') {
      extra = `<path d="M7 13h18M6 17h20M8 21h16" stroke="#111111" stroke-width="1.5" opacity="0.5"/>`;
    } else if (planet.id === 'earth') {
      extra = `<path d="M10 12c4-2 5 3 9 2s3 5-1 7-7 0-8-4z" fill="#0070ff" opacity="0.65"/>`;
    } else if (planet.id === 'mars' || planet.id === 'mercury') {
      extra = `<circle cx="12" cy="13" r="2.2" fill="rgba(17,17,17,0.22)"/><circle cx="19" cy="19" r="1.7" fill="rgba(17,17,17,0.2)"/>`;
    } else if (planet.id === 'neptune') {
      extra = `<path d="M8 14c4-1 10-1 16 1M9 19c4 1 10 1 14-1" stroke="#ffffff" stroke-width="1.4" opacity="0.7"/>`;
    } else if (planet.id === 'venus') {
      extra = `<path d="M8 13c5 2 10-2 16 0M9 19c5-2 10 2 14 0" stroke="#ffffff" stroke-width="1.6" opacity="0.6"/>`;
    }
    return `
      <svg class="planet-chip-swatch" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <circle cx="16" cy="16" r="10.2" fill="${planet.color}" stroke="#111111" stroke-width="2.2"/>
        ${extra}
      </svg>`;
  }

  /**
   * Builds the Chapter 4 Weighing Station SVG (viewBox 0 0 560 360).
   */
  function buildCh4SceneSVG() {
    return `
    <svg id="ch4-svg" viewBox="0 0 560 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustrated person standing on a planetary weighing machine">
      <defs>
        <linearGradient id="s4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop id="s4-sky-top" offset="0%" stop-color="#faf8f2"/>
          <stop id="s4-sky-bot" offset="100%" stop-color="#e3f1ff"/>
        </linearGradient>
      </defs>

      <!-- Sky backdrop -->
      <rect width="560" height="360" fill="url(#s4-sky)"/>

      <!-- Tiny distant stars / doodles -->
      <g id="s4-sky-doodles" fill="#111111" opacity="0.18">
        <circle cx="72" cy="48" r="2.2"/>
        <circle cx="144" cy="92" r="1.6"/>
        <circle cx="230" cy="42" r="2"/>
        <circle cx="352" cy="68" r="1.7"/>
        <circle cx="512" cy="160" r="2"/>
      </g>

      <!-- Peeking Planet Illustration in Top Right -->
      <g id="s4-planet-art" transform="translate(462, 76)">
        <circle id="s4-planet-orb" cx="0" cy="0" r="46" fill="#18a558" stroke="#111111" stroke-width="2.8"/>
        <g id="s4-planet-detail"></g>
      </g>

      <!-- Dynamic Surface Ground -->
      <path id="s4-horizon" d="M0 288 Q 140 264, 280 284 T 560 278 L 560 360 L 0 360 Z" fill="#b9e3c6" stroke="#111111" stroke-width="2.6"/>
      <g id="s4-surface-details"></g>

      <!-- Heavy Weighing Scale Base -->
      <g id="s4-scale-base">
        <ellipse cx="280" cy="340" rx="126" ry="12" fill="#111111" opacity="0.18"/>
        <path d="M180 284 L 380 284 L 392 336 L 168 336 Z" fill="#faf8f2" stroke="#111111" stroke-width="3" stroke-linejoin="round"/>
        <path d="M174 328 L 386 328 L 392 336 L 168 336 Z" fill="#111111"/>
        <!-- Side feet -->
        <rect x="176" y="335" width="24" height="7" rx="3" fill="#111111"/>
        <rect x="360" y="335" width="24" height="7" rx="3" fill="#111111"/>

        <!-- Analog Dial Gauge -->
        <path d="M236 306 A 44 44 0 0 1 324 306" fill="#ffffff" stroke="#111111" stroke-width="2.6"/>
        <g stroke="#111111" stroke-width="2" stroke-linecap="round">
          <line x1="244" y1="298" x2="251" y2="299"/>
          <line x1="252" y1="278" x2="258" y2="283"/>
          <line x1="280" y1="264" x2="280" y2="273"/>
          <line x1="308" y1="278" x2="302" y2="283"/>
          <line x1="316" y1="298" x2="309" y2="299"/>
        </g>
        <text x="280" y="320" text-anchor="middle" fill="#111111" font-family="IBM Plex Mono, monospace" font-size="9" font-weight="700">NEWTONS (N)</text>
        <!-- Rotating Needle -->
        <g id="s4-dial-needle">
          <line x1="280" y1="302" x2="280" y2="269" stroke="#ff5c1a" stroke-width="3.2" stroke-linecap="round"/>
          <circle cx="280" cy="302" r="6" fill="#111111" stroke="#ffe135" stroke-width="2"/>
        </g>
      </g>

      <!-- Twin Flanking Coil Springs between base & platform (never overlap dial!) -->
      <path id="s4-spring-l" d="M208 284 L 228 278 L 208 272 L 228 266 L 208 260 L 228 254" stroke="#111111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path id="s4-spring-r" d="M332 284 L 352 278 L 332 272 L 352 266 L 332 260 L 352 254" stroke="#111111" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>

      <!-- Moving Platform -->
      <g id="s4-platform-group">
        <rect x="192" y="242" width="176" height="14" rx="6" fill="#ffe135" stroke="#111111" stroke-width="2.8"/>
        <line x1="208" y1="248" x2="254" y2="248" stroke="#111111" stroke-width="1.6" stroke-dasharray="6 4" opacity="0.45"/>
      </g>

      <!-- Articulated Human Standing on Scale -->
      <g id="s4-human-group">
        <!-- Legs -->
        <path id="s4-leg-l" d="M266 196 L 262 238" stroke="#111111" stroke-width="11" stroke-linecap="round"/>
        <path id="s4-leg-r" d="M294 196 L 298 238" stroke="#111111" stroke-width="11" stroke-linecap="round"/>
        <!-- Sneakers -->
        <rect x="247" y="232" width="22" height="10" rx="5" fill="#ff5c1a" stroke="#111111" stroke-width="2"/>
        <rect x="291" y="232" width="22" height="10" rx="5" fill="#ff5c1a" stroke="#111111" stroke-width="2"/>
        <!-- Torso sweater -->
        <path d="M254 134 C 252 158, 250 182, 254 202 L 306 202 C 310 182, 308 158, 306 134 C 296 126, 264 126, 254 134 Z"
              fill="#0070ff" stroke="#111111" stroke-width="2.8" stroke-linejoin="round"/>
        <!-- Coconut shirt emblem -->
        <circle cx="280" cy="164" r="9" fill="#ffe135" stroke="#111111" stroke-width="1.8"/>
        <circle cx="277" cy="162" r="1.2" fill="#111111"/>
        <circle cx="283" cy="162" r="1.2" fill="#111111"/>
        <circle cx="280" cy="167" r="1.3" fill="#111111"/>
        <!-- Arms -->
        <path id="s4-arm-l" d="M254 140 L 236 176" stroke="#111111" stroke-width="8.5" stroke-linecap="round"/>
        <path id="s4-arm-r" d="M306 140 L 324 176" stroke="#111111" stroke-width="8.5" stroke-linecap="round"/>
        <circle cx="235" cy="178" r="5.5" fill="#fce7d2" stroke="#111111" stroke-width="2"/>
        <circle cx="325" cy="178" r="5.5" fill="#fce7d2" stroke="#111111" stroke-width="2"/>
        <!-- Scarf -->
        <path d="M266 130 Q 280 138 294 130 L 302 152 L 288 152 Z" fill="#ffe135" stroke="#111111" stroke-width="2"/>
        <!-- Head -->
        <circle cx="280" cy="103" r="24" fill="#fce7d2" stroke="#111111" stroke-width="2.8"/>
        <!-- Curly hair -->
        <path d="M257 98 C 254 78, 272 70, 286 74 C 302 72, 310 88, 303 102 C 296 90, 274 88, 257 98 Z"
              fill="#111111"/>
        <!-- Eyes & dynamic expression -->
        <circle cx="272" cy="103" r="2.6" fill="#111111"/>
        <circle cx="288" cy="103" r="2.6" fill="#111111"/>
        <path id="s4-mouth" d="M273 113 Q 280 119 287 113" stroke="#111111" stroke-width="2.3" stroke-linecap="round" fill="none"/>
      </g>

      <!-- Downward Gravity Vector Arrow on Side -->
      <g id="s4-g-arrow" transform="translate(88, 134)">
        <line id="s4-arrow-shaft" x1="0" y1="0" x2="0" y2="62" stroke="#0070ff" stroke-width="4" stroke-linecap="round"/>
        <path id="s4-arrow-head" d="M-9 50 L0 64 L9 50" stroke="#0070ff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
        <text id="s4-arrow-label" x="-2" y="-12" text-anchor="middle" fill="#0070ff" font-family="IBM Plex Mono, monospace" font-size="12" font-weight="700">g = 9.81</text>
      </g>

      <!-- Tiny hand-drawn Earth reference note -->
      <text id="s4-vibe-text" x="26" y="34" fill="#111111" font-family="Caveat, cursive" font-size="25" font-weight="700">Feels just right!</text>
    </svg>`;
  }

  global.CoconutArt = {
    buildCh1TreeSVG: buildCh1TreeSVG,
    buildCh2SceneSVG: buildCh2SceneSVG,
    buildPlanetSwatchSVG: buildPlanetSwatchSVG,
    buildCh4SceneSVG: buildCh4SceneSVG
  };
})(window);
