/*
  DuckExplains 28: THE DRAWINGS

  Everything you can see that is not text lives here, as inline SVG.
  The rest of the app only uses three functions:

    Art.hero()              the duck with reading glasses and an open book
    Art.thumb(n)            the small picture on lesson card n (1 to 10)
    Art.mount(figure, n)    the interactive illustration for lesson n

  From top to bottom: colors and helpers, shared pictures, hero, thumbs,
  the ten scenes, and the small engine that makes the scenes react to taps.
  All names, numbers and messages in the scenes are made up for teaching.
*/
(function () {
  "use strict";

  const INK = "#0b0d14";
  const GREY = "#b9bcc4";
  const STEEL = "#7d8798";
  const NIGHT = "#24262d";
  const YELLOW = "#ffd43b";
  const BLUE = "#54baff";
  const CYAN = "#42d9ff";
  const GREEN = "#45edaa";
  const PURPLE = "#b794ff";
  const ORANGE = "#ff9f43";
  const PINK = "#ff78b7";
  const RED = "#ff7171";

  /* ---------- Helpers ---------- */

  // One of the shared pictures below, placed at x, y with a given size.
  const icon = (name, x, y, size, color = "var(--accent)") =>
    `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 100 100" color="${color}" overflow="visible">${pictures[name]}</svg>`;

  // A line of text. "round" switches to the chunky headline letters.
  const text = (x, y, words, o = {}) =>
    `<text x="${x}" y="${y}" font-size="${o.size || 15}" fill="${o.fill || "#fff"}" text-anchor="${o.anchor || "middle"}"` +
    `${o.round ? ' class="round"' : ""}${o.part ? ` data-part="${o.part}"` : ""}>${words}</text>`;

  // A group that a scene can move, show or hide by name.
  const part = (name, inside, attributes = "") => `<g data-part="${name}" ${attributes}>${inside}</g>`;

  const box = (x, y, w, h, fill, o = {}) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 10}" fill="${fill}"` +
    `${o.stroke ? ` stroke="${o.stroke}" stroke-width="${o.line || 3}"` : ""}${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}` +
    `${o.part ? ` data-part="${o.part}"` : ""}/>`;

  const line = (d, color = STEEL, o = {}) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${o.line || 4}" stroke-linecap="round" stroke-linejoin="round"` +
    `${o.dash ? ` stroke-dasharray="${o.dash}"` : ""}${o.part ? ` data-part="${o.part}"` : ""}${o.more || ""}/>`;

  const tick = (x, y, size = 1) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><circle r="15" fill="${GREEN}" stroke="${INK}" stroke-width="3"/><path d="M-7 0L-2 6L8 -6" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;

  const cross = (x, y, size = 1) =>
    `<g transform="translate(${x} ${y}) scale(${size})"><circle r="15" fill="${RED}" stroke="${INK}" stroke-width="3"/><path d="M-6 -6L6 6M6 -6L-6 6" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`;

  /* ---------- The duck. Same drawing as in parts 1 to 27. ---------- */

  const duckBody =
    '<path d="M22 96C22 84 34 82 42 92C58 110 84 112 104 100C88 76 96 30 140 28C184 28 198 68 182 98C210 122 206 174 160 192C104 210 28 188 22 96Z" fill="#ffd43b"/>' +
    '<path d="M24 120C60 176 150 184 198 138C196 164 184 183 160 192C108 210 38 192 24 120Z" fill="#000" opacity=".17"/>' +
    '<path d="M66 134C84 116 126 116 142 138C130 168 86 172 66 134Z" fill="#000" opacity=".13"/>' +
    '<path d="M110 58C114 44 126 36 140 36" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".6"/>' +
    '<path d="M180 72C200 66 220 72 224 82C212 94 192 96 178 92Z" fill="#ff8a1f"/>' +
    '<path d="M182 84C198 86 212 85 224 82C212 94 192 96 178 92Z" fill="#c95a00"/>';

  const shades =
    '<path d="M112 54L196 54L192 74C188 84 172 84 166 70L160 66L154 70C150 88 128 88 124 72L122 62L112 60Z" fill="#0b0d14" stroke="#0b0d14" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M132 76L140 60M174 74L181 60" stroke="#3fd8ff" stroke-width="5" stroke-linecap="round"/>';

  const duck = (x, y, width, flip = false) =>
    `<svg x="${x}" y="${y}" width="${width}" height="${width * 0.75}" viewBox="14 24 216 174" overflow="visible">` +
    `<g${flip ? ' transform="translate(244 0) scale(-1 1)"' : ""}>${duckBody}${shades}</g></svg>`;

  /* ---------- Shared pictures, each drawn in a 100 by 100 square ---------- */

  const pictures = {
    // Reused from earlier parts.
    rack: '<path d="M24 90V95M76 90V95" stroke="#7d8798" stroke-width="10" stroke-linecap="round"/><rect x="11" y="4" width="78" height="88" rx="10" fill="#fff"/><path d="M11 78Q50 88 89 78V82Q89 92 79 92H21Q11 92 11 82Z" fill="#000" opacity=".17"/>' +
      [[12, "#3fd8ff"], [36, "#ffd91a"], [60, "#3fd8ff"]].map(([y, light]) =>
        `<rect x="19" y="${y}" width="62" height="20" rx="5" fill="#24262d"/><circle cx="29" cy="${y + 10}" r="4" fill="#4fdc6b"/><circle cx="41" cy="${y + 10}" r="4" fill="${light}"/><path d="M55 ${y + 7}H73M55 ${y + 13}H73" stroke="#7d8798" stroke-width="3" stroke-linecap="round"/>`).join(""),
    laptop: '<path d="M22 14H78Q86 14 86 22V72H14V22Q14 14 22 14Z" fill="#fff"/><rect x="20" y="20" width="60" height="46" rx="3" fill="#24262d"/><path d="M2 72H98V76Q98 86 88 86H12Q2 86 2 76Z" fill="#b9bcc4"/><path d="M2 78H98Q97 86 88 86H12Q3 86 2 78Z" fill="#000" opacity=".17"/><path d="M40 72H60V73Q60 77 56 77H44Q40 77 40 73Z" fill="#7d8798"/>',
    lock: '<path d="M29 48V31Q29 9 50 9Q71 9 71 31V48" fill="none" stroke="#b9bcc4" stroke-width="12"/><rect x="14" y="43" width="72" height="53" rx="12" fill="#ffd43b"/><path d="M14 78Q50 90 86 78V84Q86 96 74 96H26Q14 96 14 84Z" fill="#000" opacity=".17"/><path d="M24 62V58Q24 53 29 53H35" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/><circle cx="50" cy="64" r="8" fill="#24262d"/><path d="M50 66V80" stroke="#24262d" stroke-width="7" stroke-linecap="round"/>',
    db: '<path d="M10 20V80C10 89 28 96 50 96C72 96 90 89 90 80V20Z" fill="currentColor"/><path d="M10 72C10 81 28 88 50 88C72 88 90 81 90 72V80C90 89 72 96 50 96C28 96 10 89 10 80Z" fill="#000" opacity=".17"/><path d="M10 42C10 51 28 58 50 58C72 58 90 51 90 42M10 64C10 73 28 80 50 80C72 80 90 73 90 64" fill="none" stroke="#0b0d14" stroke-width="5"/><ellipse cx="50" cy="20" rx="40" ry="16" fill="currentColor"/><ellipse cx="50" cy="20" rx="40" ry="16" fill="#fff" opacity=".45"/><path d="M21 19C24 13 33 10 44 9.5" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>',
    browser: '<rect x="4" y="8" width="92" height="84" rx="10" fill="#fff"/><path d="M4 28V18Q4 8 14 8H86Q96 8 96 18V28Z" fill="#b9bcc4"/><circle cx="15" cy="18" r="4" fill="#ff4438"/><circle cx="27" cy="18" r="4" fill="#ffd91a"/><circle cx="39" cy="18" r="4" fill="#4fdc6b"/><rect x="49" y="13" width="41" height="10" rx="5" fill="#fff"/>',
    ram: '<path d="M8 24H92Q98 24 98 30V42A5 5 0 0 0 98 52V68H2V52A5 5 0 0 0 2 42V30Q2 24 8 24Z" fill="currentColor"/><path d="M2 58Q50 64 98 58V68H2Z" fill="#000" opacity=".17"/>' +
      [11, 32, 53, 74].map((x) => `<rect x="${x}" y="34" width="15" height="21" rx="3" fill="#0b0d14"/><path d="M${x + 4} 39H${x + 9}" stroke="#7d8798" stroke-width="3" stroke-linecap="round"/>`).join("") +
      '<path d="M7 68H45V78H7ZM53 68H93V78H53Z" fill="#ff8a1f"/><path d="M14.5 68V78M22 68V78M29.5 68V78M37 68V78M61 68V78M69 68V78M77 68V78M85 68V78" stroke="#000" stroke-width="2" opacity=".25"/>',
    shield: '<path d="M50 4Q68 16 90 17V47Q90 80 50 97Q10 80 10 47V17Q32 16 50 4Z" fill="currentColor"/><path d="M50 4Q68 16 90 17V47Q90 80 50 97Z" fill="#000" opacity=".17"/><path d="M20 45V26Q30 25 38 21" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/><path d="M30 50L45 65L71 35" fill="none" stroke="#0b0d14" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>',
    policy: '<path d="M50 4Q68 16 90 17V47Q90 80 50 97Q10 80 10 47V17Q32 16 50 4Z" fill="currentColor"/><path d="M50 4Q68 16 90 17V47Q90 80 50 97Z" fill="#000" opacity=".17"/><path d="M32 38H68M32 54H68M38 70H62" fill="none" stroke="#0b0d14" stroke-width="9" stroke-linecap="round"/>',
    router: '<path d="M22 56L14 14M78 56L86 14" stroke="#7d8798" stroke-width="7" stroke-linecap="round"/><path d="M35 31Q50 17 65 31M42 41Q50 34 58 41" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M18 88V93M82 88V93" stroke="#7d8798" stroke-width="9" stroke-linecap="round"/><rect x="4" y="52" width="92" height="38" rx="11" fill="#fff"/><path d="M4 76Q50 86 96 76V79Q96 90 85 90H15Q4 90 4 79Z" fill="#000" opacity=".17"/><rect x="14" y="60" width="72" height="15" rx="7.5" fill="#24262d"/><circle cx="25" cy="67.5" r="4" fill="#4fdc6b"/><circle cx="38" cy="67.5" r="4" fill="#4fdc6b"/><circle cx="51" cy="67.5" r="4" fill="#ffd91a"/>',
    tables: ["translate(0 0) scale(.62)", "translate(38 38) scale(.62)"].map((place, i) =>
      `<g transform="${place}">${i ? '<rect x="-2" y="2" width="104" height="96" rx="15" fill="#0b0d14"/>' : ""}<rect x="4" y="8" width="92" height="84" rx="10" fill="#fff"/><path d="M4 30V18Q4 8 14 8H86Q96 8 96 18V30Z" fill="${i ? "currentColor" : "#3fd8ff"}"/><path d="M4 51H96M4 72H96M34.5 30V92M65.5 30V92" stroke="#b9bcc4" stroke-width="4"/><path d="M13.5 41H25M44.5 41H55.5M75 41H86.5M13.5 62H25M44.5 62H55.5M75 62H86.5M13.5 82H25M44.5 82H55.5M75 82H86.5" stroke="#b9bcc4" stroke-width="6" stroke-linecap="round"/><path d="M13.5 20H25M44.5 20H55.5M75 20H86.5" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`).join(""),

    // New for part 28.
    badge: '<path d="M50 2V18" stroke="currentColor" stroke-width="12" stroke-linecap="round"/><rect x="8" y="16" width="84" height="78" rx="12" fill="#fff"/><path d="M8 78Q50 88 92 78V82Q92 94 80 94H20Q8 94 8 82Z" fill="#000" opacity=".17"/><path d="M38 24H62" stroke="#24262d" stroke-width="6" stroke-linecap="round"/><rect x="17" y="36" width="32" height="40" rx="6" fill="currentColor"/><circle cx="33" cy="50" r="8" fill="#0b0d14"/><path d="M20 74Q22 61 33 61Q44 61 46 74Z" fill="#0b0d14"/><path d="M58 42H82M58 55H82M58 68H72" stroke="#b9bcc4" stroke-width="7" stroke-linecap="round"/>',
    cloud: '<path d="M26 84Q4 84 4 63Q4 45 21 42Q24 14 50 14Q72 14 78 34Q96 37 96 60Q96 84 74 84Z" fill="currentColor"/><path d="M5 68Q50 80 95 66Q92 84 74 84H26Q8 84 5 68Z" fill="#000" opacity=".17"/><path d="M33 38Q37 25 50 24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>',
    services: '<path d="M50 34V56M50 56H18V64M50 56H82V64" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><rect x="32" y="4" width="36" height="34" rx="8" fill="currentColor"/><rect x="2" y="62" width="32" height="32" rx="8" fill="#42d9ff"/><rect x="66" y="62" width="32" height="32" rx="8" fill="#b794ff"/><path d="M32 28Q50 33 68 28V30Q68 38 60 38H40Q32 38 32 30ZM2 84Q18 89 34 84V86Q34 94 26 94H10Q2 94 2 86ZM66 84Q82 89 98 84V86Q98 94 90 94H74Q66 94 66 86Z" fill="#000" opacity=".17"/>',
    chart: '<rect x="4" y="6" width="92" height="88" rx="12" fill="#fff"/><path d="M20 20V78H82" fill="none" stroke="#24262d" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 68Q38 30 52 42T80 24" fill="none" stroke="#12b877" stroke-width="7" stroke-linecap="round"/><g fill="#ff8a1f"><circle cx="34" cy="60" r="5"/><circle cx="46" cy="34" r="5"/><circle cx="62" cy="50" r="5"/><circle cx="76" cy="38" r="5"/></g>',
    nodes: '<path d="M28 30H72M26 34L46 72M74 34L54 72" stroke="#fff" stroke-width="6" stroke-linecap="round"/><g>' +
      [[4, 8, "currentColor"], [62, 8, "#42d9ff"], [33, 60, "#ffd43b"]].map(([x, y, c]) =>
        `<rect x="${x}" y="${y}" width="34" height="34" rx="8" fill="${c}"/><path d="M${x + 8} ${y + 12}H${x + 26}M${x + 8} ${y + 22}H${x + 26}" stroke="#0b0d14" stroke-width="5" stroke-linecap="round"/>`).join("") + "</g>",
    phone: '<rect x="26" y="4" width="48" height="92" rx="11" fill="#fff"/><rect x="32" y="14" width="36" height="66" rx="3" fill="#24262d"/><path d="M44 88H56" stroke="#7d8798" stroke-width="5" stroke-linecap="round"/><path d="M40 46Q50 36 60 46M45 53Q50 48 55 53" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
    globe: '<circle cx="50" cy="50" r="44" fill="currentColor"/><path d="M8 62Q50 84 92 62A44 44 0 0 1 8 62Z" fill="#000" opacity=".17"/><path d="M50 6Q22 50 50 94M50 6Q78 50 50 94M8 38H92M8 62H92" fill="none" stroke="#0b0d14" stroke-width="5"/>',
    eye: '<path d="M4 50Q26 18 50 18T96 50Q74 82 50 82T4 50Z" fill="#fff"/><circle cx="50" cy="50" r="20" fill="#0b0d14"/><circle cx="57" cy="43" r="6" fill="#fff"/>',
    pencil: '<path d="M10 90L16 66L70 12Q76 6 82 12L88 18Q94 24 88 30L34 84Z" fill="#ffd43b"/><path d="M10 90L16 66L34 84Z" fill="#fff"/><path d="M10 90L12 80L20 88Z" fill="#0b0d14"/><path d="M62 20L80 38L88 30Q94 24 88 18L82 12Q76 6 70 12Z" fill="#ff78b7"/>',
  };

  /* ---------- Hero: shades up, reading glasses on ---------- */

  function hero() {
    return `<svg class="hero-duck" viewBox="0 0 480 356" role="img" aria-label="The yellow duck wears round reading glasses, with its sunglasses pushed up on its head, beside an open book">
      <ellipse cx="168" cy="322" rx="122" ry="12" fill="#181818"/><ellipse cx="376" cy="334" rx="100" ry="11" fill="#181818"/>
      <g transform="translate(-8 34) scale(1.46)">
        ${duckBody}
        <g class="hero-shades" transform="translate(-13 -38) rotate(-7 154 70)"><path d="M112 54L196 54L192 74C188 84 172 84 166 70L160 66L154 70C150 88 128 88 124 72L122 62L112 60Z" fill="none" stroke="#666b78" stroke-width="9" stroke-linejoin="round"/>${shades}</g>
        <g class="hero-glasses">
          <path d="M117 66L104 62" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <circle cx="135" cy="71" r="18" fill="#fff" stroke="${INK}" stroke-width="5"/>
          <circle cx="175" cy="69" r="17" fill="#fff" stroke="${INK}" stroke-width="5"/>
          <path d="M152 66Q155 62 159 65" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
          <g class="hero-eyes"><circle cx="141" cy="76" r="7.5" fill="${INK}"/><circle cx="180" cy="74" r="7.5" fill="${INK}"/><circle cx="143.500" cy="73" r="2.500" fill="#fff"/><circle cx="182.500" cy="71" r="2.500" fill="#fff"/></g>
        </g>
      </g>
      <g>
        <path d="M282 250Q330 232 376 252Q422 232 470 250V332Q422 316 376 334Q330 316 282 332Z" fill="${BLUE}"/>
        <path d="M282 320Q330 304 376 322Q422 304 470 320V332Q422 316 376 334Q330 316 282 332Z" fill="#000" opacity=".25"/>
        <path d="M291 242Q334 222 376 244V322Q334 302 291 320Z" fill="#fff"/>
        <path d="M376 244Q418 222 461 242V320Q418 302 376 322Z" fill="#fff"/>
        <path d="M376 244Q390 236 402 234V308Q388 312 376 322Z" fill="#000" opacity=".1"/>
        <path d="M304 256Q334 246 362 257M304 288Q334 278 362 289M392 257Q420 246 448 256M392 289Q412 281 430 283" fill="none" stroke="${GREY}" stroke-width="6" stroke-linecap="round"/>
        <path d="M304 272Q334 262 362 273" fill="none" stroke="${YELLOW}" stroke-width="9" stroke-linecap="round"/>
        <path d="M392 273Q420 262 448 272" fill="none" stroke="${GREY}" stroke-width="6" stroke-linecap="round"/>
      </g>
    </svg>`;
  }

  /* ---------- Lesson card pictures ---------- */

  const thumbs = {
    1: ["badge", BLUE], 2: ["lock", GREEN], 3: ["tables", PURPLE], 4: ["services", ORANGE], 5: ["cloud", CYAN],
    6: ["shield", PINK], 7: ["ram", "#ffcf52"], 8: null, 9: ["chart", GREEN], 10: ["nodes", "#ff8966"],
  };

  function thumb(n) {
    const picture = thumbs[n];
    const inside = picture
      ? icon(picture[0], 98, 34, 180, picture[1]) + duck(34, 176, 150)
      : duck(134, 44, 160, true) + duck(38, 162, 170);
    return `<svg viewBox="0 0 340 340" aria-hidden="true" focusable="false"><circle cx="170" cy="170" r="170" fill="#080808"/>${inside}</svg>`;
  }

  /* ---------- The ten scenes ----------
     Each scene has:
       picture   what the drawing shows, for screen readers
       height    the drawing is always 400 wide
       choices   groups of buttons: [key, label, [[value, words], ...]]
       start     the first value for every key
       draw()    the parts of the drawing
       update()  moves and changes the parts for the current choices
       words()   [headline, explanation] for the current choices
  */

  const scenes = {};

  /* 1. Authentication and authorization */
  const doors = [["public", "Public", "#e4e6ec", 67], ["member", "Member", BLUE, 200], ["admin", "Administrator", PINK, 333]];

  scenes[1] = {
    picture: "A duck shows an identity badge at a reception desk below three doors: Public, Member and Administrator",
    height: 326,
    choices: [["role", "Dot's badge", [["none", "No badge"], ["member", "Member role"], ["admin", "Administrator role"]]]],
    start: { role: "member" },
    draw: () =>
      doors.map(([id, name, color, x]) =>
        box(x - 44, 8, 88, 126, STEEL, { rx: 8 }) + box(x - 38, 14, 76, 120, "#fff3bd", { rx: 3 }) +
        `<path d="M${x - 38} 134L${x - 14} 104H${x + 14}L${x + 38} 134Z" fill="${YELLOW}"/>` +
        part(`${id}-leaf`, box(x - 38, 14, 76, 120, color, { rx: 3 }) +
          `<path d="M${x - 26} 26H${x + 26}V62H${x - 26}ZM${x - 26} 90H${x + 26}V124H${x - 26}Z" fill="#000" opacity=".17"/><circle cx="${x + 28}" cy="77" r="5" fill="${INK}"/>`, 'class="leaf"') +
        part(`${id}-lock`, icon("lock", x - 17, 58, 34)) +
        text(x, 156, name, { round: 1, size: 18 }) + text(x, 176, "", { part: `${id}-state`, size: 15 })).join("") +
      line("M4 134H396", STEEL, { line: 4 }) +
      duck(26, 200, 116) +
      box(8, 272, 158, 50, BLUE) + `<path d="M8 308Q87 318 166 308V312Q166 322 156 322H18Q8 322 8 312Z" fill="#000" opacity=".2"/>` +
      text(87, 303, "Reception", { round: 1, size: 19, fill: INK }) +
      part("card", box(186, 198, 206, 124, "#fff", { rx: 14 }) + `<path d="M186 230V212Q186 198 200 198H378Q392 198 392 212V230Z" fill="${BLUE}"/>` +
        text(289, 221, "Identity badge", { size: 16, fill: INK }) + text(289, 257, "Dot Duck", { round: 1, size: 25, fill: INK }) +
        text(289, 280, "", { part: "role", size: 16, fill: INK }) + `<g>${tick(222, 302, 0.62)}</g>` + text(236, 307, "Identity confirmed", { size: 15, fill: "#0a6b45", anchor: "start" })) +
      part("no-card", box(188, 200, 202, 120, "none", { rx: 14, stroke: STEEL, dash: "8 9" }) + text(289, 255, "Who is this?", { round: 1, size: 23 }) + text(289, 282, "Identity not confirmed", { size: 15, fill: GREY })),
    update(s, $) {
      const open = { public: true, member: s.role !== "none", admin: s.role === "admin" };
      for (const [id] of doors) {
        $(`${id}-leaf`).style.transform = open[id] ? "scaleX(.24)" : "none";
        $.show(`${id}-lock`, !open[id]);
        $.say(`${id}-state`, open[id] ? "Access allowed" : "Access denied");
        $(`${id}-state`).setAttribute("fill", open[id] ? GREEN : RED);
      }
      $.show("card", s.role !== "none");
      $.show("no-card", s.role === "none");
      $.say("role", s.role === "admin" ? "Role: Administrator" : "Role: Member");
    },
    words: (s) => ({
      none: ["No authentication yet", "The desk cannot confirm who this is. Only the public door opens, because it asks for no identity."],
      member: ["Authenticated, with member permissions", "The badge answers “Who are you?”. The rules for each door answer “What may you do?”. A confirmed identity still does not open the administrator door."],
      admin: ["Same identity, different permissions", "Dot is the same duck with the same name. Only the role changed, so authorization now allows one more door."],
    })[s.role],
  };

  /* 2. HTTPS and TLS */
  scenes[2] = {
    picture: "A browser sends a message to a server across a network, with cards showing what was sent, seen on the way and received",
    height: 306,
    choices: [
      ["mode", "Connection", [["http", "HTTP"], ["https", "HTTPS"]]],
      ["event", "On the way, someone", [["look", "looks at it"], ["edit", "changes it"]]],
    ],
    start: { mode: "https", event: "look" },
    draw: () =>
      line("M98 78H302", STEEL, { part: "wire", dash: "2 12", line: 5 }) +
      part("tunnel", box(92, 46, 216, 64, "#123d2d", { rx: 32, stroke: GREEN, line: 5 }) + icon("lock", 180, 8, 40)) +
      icon("browser", 2, 28, 100) + duck(20, 62, 62) + icon("rack", 298, 24, 102) +
      part("message", box(142, 60, 116, 36, "#fff", { rx: 8 }) + text(200, 84, "", { part: "note", round: 1, size: 19, fill: INK })) +
      part("look", icon("eye", 179, 122, 42)) + part("edit", icon("pencil", 181, 120, 38)) +
      [["sent", "Sent", 2], ["seen", "On the way", 137], ["got", "Received", 272]].map(([id, name, x]) =>
        box(x, 186, 126, 112, "#181818", { rx: 14, stroke: "#3a3a3a", line: 2, part: `${id}-box` }) +
        text(x + 63, 210, name, { size: 15, fill: GREY }) + text(x + 63, 245, "", { part: id, round: 1, size: 21 }) + text(x + 63, 277, "", { part: `${id}-note`, size: 15 })).join("") +
      line("M200 168V180", STEEL, { line: 4 }),
    update(s, $) {
      const safe = s.mode === "https", edit = s.event === "edit";
      $.show("tunnel", safe); $.show("wire", !safe); $.show("look", !edit); $.show("edit", edit);
      $.say("note", safe ? "k8#Qz!7" : edit ? "9 tickets" : "2 tickets");
      $.say("sent", "2 tickets"); $.say("sent-note", "by the duck");
      $.say("seen", safe ? "k8#Qz!7" : edit ? "9 tickets" : "2 tickets");
      $.say("seen-note", edit ? (safe ? "tampered" : "rewritten") : safe ? "unreadable" : "readable");
      $.say("got", safe && edit ? "Rejected" : edit ? "9 tickets" : "2 tickets");
      $.say("got-note", edit ? (safe ? "change found" : "not noticed") : "as sent");
      const bad = { seen: !safe, got: edit && !safe };
      for (const id of ["seen", "got"]) {
        $(`${id}-box`).setAttribute("stroke", bad[id] ? RED : GREEN);
        $(`${id}-note`).setAttribute("fill", bad[id] ? RED : GREEN);
      }
      $("sent-note").setAttribute("fill", GREY);
      $.replay("message", "arrive");
    },
    words: (s) => ({
      "http look": ["HTTP: no confidentiality", "The message travels as plain text, so anyone who can observe the traffic can read it."],
      "http edit": ["HTTP: no integrity protection", "Two tickets became nine. The server has no way to notice the change."],
      "https look": ["HTTPS: confidentiality in transit", "TLS encrypts the message on its way. An observer sees only scrambled data, and the server can still read it."],
      "https edit": ["HTTPS: integrity in transit", "The change does not match the protection on the message, so the receiver detects it and rejects the data."],
    })[`${s.mode} ${s.event}`],
  };

  /* 3. Database normalization */
  const customers = [["C1", "Dot", "dot@pond.example"], ["C2", "Moe", "moe@pond.example"], ["C3", "Ivy", "ivy@pond.example"]];
  const orders = [["101", 0], ["102", 1], ["103", 0], ["104", 2], ["105", 1]];
  const customerY = (i) => 74 + i * 62;
  const orderY = (i) => 60 + i * 40;

  scenes[3] = {
    picture: "Fictional customers and orders, shown either in one table with repeated details or in two related tables",
    height: 268,
    choices: [
      ["mode", "Table design", [["one", "One table"], ["two", "Normalize"]]],
      ["who", "Follow a customer", [["0", "Dot"], ["1", "Moe"], ["2", "Ivy"]]],
    ],
    start: { mode: "one", who: "0" },
    draw() {
      const head = (x, y, w, color, cells) => `<path d="M${x} ${y + 32}V${y + 10}Q${x} ${y} ${x + 10} ${y}H${x + w - 10}Q${x + w} ${y} ${x + w} ${y + 10}V${y + 32}Z" fill="${color}"/>` +
        cells.map(([cx, words]) => text(cx, y + 22, words, { size: 15, fill: INK, anchor: "start" })).join("");
      const flat = head(4, 24, 392, PURPLE, [[14, "Order"], [66, "Cust. ID"], [136, "Name"], [188, "Email"]]) +
        orders.map(([id, c], i) => {
          const y = orderY(i), again = orders.findIndex((o) => o[1] === c) < i;
          return part(`flat-${i}`, box(4, y, 392, 36, "#fff", { rx: 6 }) + (again ? box(130, y + 3, 262, 30, ORANGE, { rx: 5 }) : "") +
            [[14, id], [66, customers[c][0]], [136, customers[c][1]], [188, customers[c][2]]].map(([x, words]) => text(x, y + 24, words, { size: 16, fill: INK, anchor: "start" })).join("") +
            (again ? text(386, y + 24, "again", { size: 14, fill: INK, anchor: "end" }) : ""));
        }).join("");
      const split = text(4, 15, "Customers", { round: 1, size: 18, anchor: "start" }) + text(396, 15, "Orders", { round: 1, size: 18, anchor: "end" }) +
        orders.map(([, c], i) => line(`M246 ${customerY(c) + 20}C266 ${customerY(c) + 20} 266 ${orderY(i) + 18} 286 ${orderY(i) + 18}`, PURPLE, { part: `link-${i}`, line: 4 })).join("") +
        head(4, 24, 242, PURPLE, [[12, "ID"], [42, "Name"], [94, "Email"]]) +
        customers.map((row, i) => part(`customer-${i}`, box(4, customerY(i), 242, 40, "#fff", { rx: 6 }) +
          [[12, row[0]], [42, row[1]], [94, row[2]]].map(([x, words]) => text(x, customerY(i) + 26, words, { size: 16, fill: INK, anchor: "start" })).join(""))).join("") +
        head(286, 24, 110, CYAN, [[294, "Order"], [346, "Cust."]]) +
        orders.map(([id, c], i) => part(`order-${i}`, box(286, orderY(i), 110, 36, "#fff", { rx: 6 }) + text(296, orderY(i) + 24, id, { size: 16, fill: INK, anchor: "start" }) + text(352, orderY(i) + 24, customers[c][0], { size: 16, fill: INK, anchor: "start" }))).join("");
      return part("flat", text(4, 15, "Orders and customers together", { round: 1, size: 18, anchor: "start" }) + flat) + part("split", split);
    },
    update(s, $) {
      const who = Number(s.who), two = s.mode === "two";
      $.show("flat", !two); $.show("split", two);
      $("split").style.transform = two ? "none" : "scale(.94)";
      const dim = (name, on) => { $(name).style.opacity = on ? 1 : 0.5; };
      orders.forEach(([, c], i) => {
        dim(`flat-${i}`, c === who); dim(`order-${i}`, c === who);
        $(`link-${i}`).style.opacity = c === who ? 1 : 0.2;
        $(`link-${i}`).setAttribute("stroke-width", c === who ? 6 : 3);
      });
      customers.forEach((_, i) => dim(`customer-${i}`, i === who));
    },
    words(s) {
      const name = customers[s.who][1], count = orders.filter((o) => o[1] === Number(s.who)).length;
      const often = count === 1 ? "one order" : "two orders";
      if (s.mode === "one") {
        return count > 1
          ? [`${name}'s details are stored twice`, "If a new email address reaches only one of the rows, the table contradicts itself. That is an update anomaly."]
          : [`${name} exists only inside one order`, "Delete order 104 and Ivy's email address disappears with it. That is a deletion anomaly."];
      }
      return [`${name}'s details are stored once`, `The customer ID connects ${name} to ${often}. A new email address means one change, and deleting an order leaves the customer in place. Products are left out to keep the picture small.`];
    },
  };

  /* 4. APIs and microservices */
  const services = [["inventory", "Inventory", CYAN, 44, 2], ["orders", "Orders", ORANGE, 148, 148], ["payments", "Payments", PURPLE, 252, 294]];

  scenes[4] = {
    picture: "An online shop built from three parts, Inventory, Orders and Payments, either inside one application or as separate services",
    height: 330,
    choices: [["mode", "Architecture", [["mono", "Monolith"], ["micro", "Microservices"]]]],
    start: { mode: "mono" },
    draw: () =>
      icon("browser", 158, -4, 84) + duck(176, 28, 48) + text(254, 40, "Online shop", { round: 1, size: 18, anchor: "start" }) +
      line("M200 82V126M192 118L200 127L208 118", "#fff", { line: 4 }) +
      part("shell", box(30, 134, 340, 108, "#33210f", { rx: 18, stroke: ORANGE, line: 4 })) +
      services.map(([id, name, color]) =>
        line("M52 74V110", STEEL, { part: `${id}-wire` }) + part(`${id}-db`, icon("db", 26, 104, 52, color)) +
        part(id, box(0, 0, 104, 76, color, { rx: 12 }) + `<path d="M0 60Q52 70 104 60V64Q104 76 92 76H12Q0 76 0 64Z" fill="#000" opacity=".17"/>` + text(52, 45, name, { round: 1, size: 21, fill: INK }))).join("") +
      part("calls", line("M164 215H134M141 209L133 215L141 221M236 215H266M259 209L267 215L259 221", INK, { line: 4 })) +
      part("shared-wire", line("M200 244V256", STEEL)) + part("shared-db", icon("db", 172, 252, 56, ORANGE)) +
      part("apis", line("M146 188H110M118 180L109 188L118 196M254 188H290M282 180L291 188L282 196", "#fff", { line: 4 }) +
        text(127, 172, "API", { size: 15 }) + text(273, 172, "API", { size: 15 })) +
      text(200, 324, "", { part: "under", size: 16 }),
    update(s, $) {
      const micro = s.mode === "micro";
      for (const [id, , , together, apart] of services) {
        const x = micro ? apart : together;
        $.move(id, x, 150);
        $.move(`${id}-db`, micro ? x : 148, 150);
        $.move(`${id}-wire`, micro ? x : 148, 150);
        $.show(`${id}-db`, micro); $.show(`${id}-wire`, micro);
      }
      $.show("shell", !micro); $.show("calls", !micro); $.show("shared-db", !micro); $.show("shared-wire", !micro); $.show("apis", micro);
      $.say("under", micro ? "Three deployments, three data stores" : "One deployment, one data store");
    },
    words: (s) => ({
      mono: ["One application, released together", "The three parts call each other directly inside the same program. That is simple to run and trace, but every release covers all of them."],
      micro: ["Three services that talk through APIs", "Orders asks Inventory and Payments over the network. Each service can be released and scaled on its own, but any of those calls can be slow or fail."],
    })[s.mode],
  };

  /* 5. Cloud computing */
  const serverX = [56, 152, 248, 344];

  scenes[5] = {
    picture: "Visiting ducks send requests through a load balancer to servers in a cloud, and all servers use one shared database",
    height: 352,
    choices: [["demand", "Situation", [["low", "Low demand"], ["high", "High demand"], ["scale", "Scale resources"]]]],
    start: { demand: "low" },
    draw: () =>
      Array.from({ length: 8 }, (_, i) => part(`visitor-${i}`, duck(6 + i * 49, 4, 44))).join("") +
      text(200, 60, "", { part: "traffic", size: 16 }) +
      `<path d="M44 272Q4 268 4 214Q4 168 42 156Q56 116 104 122Q146 92 200 104Q262 92 300 122Q346 118 360 158Q396 172 396 216Q396 268 356 272Z" fill="#10313b"/>` +
      serverX.map((x, i) => part(`server-${i}`,
        line(`M200 104V120Q200 134 ${x} 134V152`, "#fff", { line: 3 }) + icon("rack", x - 38, 148, 76) +
        box(x - 32, 232, 64, 12, INK, { rx: 6 }) + `<rect data-part="load-${i}" x="${x - 32}" y="232" width="64" height="12" rx="6" class="bar"/>` +
        text(x, 263, "", { part: `share-${i}`, size: 16 }))).join("") +
      box(130, 78, 140, 32, "#fff", { rx: 16 }) + text(200, 100, "Load balancer", { size: 16, fill: INK }) +
      line("M200 274V294", STEEL) + icon("db", 172, 288, 56, CYAN) + text(238, 324, "Shared database", { size: 15, fill: GREY, anchor: "start" }),
    update(s, $) {
      const busy = s.demand !== "low", scaled = s.demand === "scale";
      const share = { low: 30, high: 120, scale: 60 }[s.demand];
      for (let i = 0; i < 8; i++) $.show(`visitor-${i}`, busy || i === 3 || i === 4);
      serverX.forEach((x, i) => {
        const on = scaled || i === 1 || i === 2;
        $.show(`server-${i}`, on);
        $.move(`server-${i}`, 0, on ? 0 : 26);
        $(`load-${i}`).style.transform = `scaleX(${Math.min(share, 100) / 100})`;
        $(`load-${i}`).setAttribute("fill", share > 100 ? RED : GREEN);
        $.say(`share-${i}`, `${share}%`);
      });
      $.say("traffic", busy ? "480 requests a minute" : "120 requests a minute");
    },
    words: (s) => ({
      low: ["Two servers have room to spare", "Each one handles 60 requests a minute and could handle 200. Extra servers would mostly add cost."],
      high: ["Two servers cannot keep up", "Each one now receives 240 requests a minute but can handle only 200. Requests start to wait."],
      scale: ["Horizontal scaling shares the load", "Four servers receive 120 requests each. They still use the same database, so that can become the next bottleneck."],
    })[s.demand],
    note: "All numbers are made up. One visiting duck stands for 60 requests a minute.",
  };

  /* 6. Network segmentation */
  const routes = {
    guestnet: { full: "M200 212V72", stop: "M200 212V176", from: "Guests", to: "the internet" },
    guestin: { full: "M200 212V150H335V212", stop: "M200 212V176", from: "Guests", to: "internal services" },
    staffin: { full: "M65 212V150H335V212", stop: "M65 212V150H176", from: "Employees", to: "internal services" },
  };

  scenes[6] = {
    picture: "Employees, guests and internal services connect to each other and to the internet through one central point",
    height: 330,
    choices: [
      ["mode", "Network", [["shared", "One shared network"], ["zones", "Separate zones"]]],
      ["route", "Try a connection", [["guestnet", "Guest to internet"], ["guestin", "Guest to internal"], ["staffin", "Employee to internal"]]],
    ],
    start: { mode: "zones", route: "guestnet" },
    draw: () =>
      part("shared", box(3, 212, 394, 114, "#3b1b2b", { rx: 18, stroke: PINK, line: 4 })) +
      part("zones", [[3, CYAN, "#10313b"], [138, YELLOW, "#3a3010"], [273, PINK, "#3b1b2b"]].map(([x, c, f]) => box(x, 212, 124, 114, f, { rx: 18, stroke: c, line: 4 })).join("")) +
      line("M65 208V150H335V208M200 208V76", "#3a3d46", { line: 5 }) +
      line("M200 212V72", GREEN, { line: 8, part: "route", more: ' pathLength="100" class="route"' }) +
      icon("globe", 170, 6, 60, BLUE) + text(242, 42, "Internet", { round: 1, size: 19, anchor: "start" }) +
      `<circle cx="200" cy="150" r="31" fill="#080808"/>` +
      part("router", icon("router", 173, 121, 54, PINK)) + part("shield", icon("policy", 173, 121, 56, PINK)) +
      text(242, 122, "", { part: "gate", size: 15, fill: GREY, anchor: "start" }) +
      icon("laptop", 37, 222, 56) + icon("phone", 172, 224, 56, YELLOW) + icon("rack", 308, 224, 54) +
      text(65, 306, "Employees", { round: 1, size: 18 }) + text(200, 306, "Guests", { round: 1, size: 18 }) + text(335, 297, "Internal", { round: 1, size: 18 }) + text(335, 316, "services", { round: 1, size: 18 }) +
      part("guard", duck(338, 62, 58, true)) + part("yes", tick(168, 128, 1)) + part("no", cross(168, 128, 1)),
    update(s, $) {
      const zones = s.mode === "zones", blocked = zones && s.route === "guestin", route = routes[s.route];
      $.show("shared", !zones); $.show("zones", zones); $.show("router", !zones); $.show("shield", zones); $.show("guard", zones);
      $.show("yes", !blocked); $.show("no", blocked);
      $.say("gate", zones ? "Checks the policy" : "Passes it on");
      $("route").setAttribute("d", blocked ? route.stop : route.full);
      $("route").setAttribute("stroke", blocked ? RED : GREEN);
      $.replay("route", "travel");
    },
    words(s) {
      const { from, to } = routes[s.route];
      if (s.mode === "shared") return [`${from} can reach ${to}`, s.route === "guestin"
        ? "Nothing separates a visitor's phone from internal systems. A problem on one device can affect far more of the network."
        : "The connection works, but the network treats every device alike. It cannot give guests and employees different rules."];
      return ({
        guestnet: ["Allowed: guests can reach the internet", "Visitors need to get online during meetings, so the policy permits this path and nothing more."],
        guestin: ["Blocked: guests cannot reach internal services", "Visitors have no business need for internal systems. The request stops at the policy check between the zones."],
        staffin: ["Allowed: employees can reach internal services", "The policy permits this path because the work needs it. A stricter policy could limit it to certain departments."],
      })[s.route];
    },
    note: "A simplified picture. Real policies are more detailed than three paths.",
  };

  /* 7. Memory management */
  const slotX = (i) => 12 + i * 96;
  const workloads = { light: 2, busy: 4, heavy: 8 };

  scenes[7] = {
    picture: "Eight virtual pages, four places in RAM and four places in storage. Pages in use are placed in RAM first",
    height: 322,
    choices: [["load", "Workload", [["light", "Light"], ["busy", "Busy"], ["heavy", "Heavy"]]]],
    start: { load: "light" },
    // Extra button: ask for a page that is waiting in storage.
    action: {
      words: "Use a stored page",
      ready: (s) => s.load === "heavy",
      run(s) {
        s.ram = [...s.ram.slice(1), s.disk[0]];
        s.disk = [...s.disk.slice(1), s.order[0]];
        s.order = [...s.order.slice(1), s.ram[3]];
        s.moves += 1;
      },
    },
    prepare(s) {
      const count = workloads[s.load];
      s.ram = [1, 2, 3, 4].filter((p) => p <= count);
      s.disk = [5, 6, 7, 8].filter((p) => p <= count);
      s.order = [...s.ram];
      s.moves = 0;
    },
    draw: () =>
      text(4, 16, "Virtual pages", { round: 1, size: 18, anchor: "start" }) + text(396, 16, "", { part: "using", size: 15, fill: GREY, anchor: "end" }) +
      Array.from({ length: 8 }, (_, i) => box(4 + i * 49.5, 26, 45, 34, "#181818", { rx: 7, stroke: "#4a4a4a", line: 3, part: `v-${i + 1}` }) + text(26.5 + i * 49.5, 49, i + 1, { size: 17, part: `n-${i + 1}` })).join("") +
      box(2, 80, 396, 94, "#3a3010", { rx: 16, stroke: "#ffcf52", line: 4 }) + text(14, 104, "RAM", { round: 1, size: 19, anchor: "start" }) + text(386, 103, "fast, 4 places", { size: 15, fill: "#ffcf52", anchor: "end" }) +
      box(2, 222, 396, 94, "#1d1f26", { rx: 16, stroke: STEEL, line: 4 }) + text(14, 246, "Storage", { round: 1, size: 19, anchor: "start" }) + text(386, 245, "much slower", { size: 15, fill: GREY, anchor: "end" }) +
      [0, 1, 2, 3].map((i) => box(slotX(i), 116, 88, 44, "none", { rx: 8, stroke: "#8a7434", line: 2, dash: "5 6" }) + box(slotX(i), 258, 88, 44, "none", { rx: 8, stroke: "#555a68", line: 2, dash: "5 6" })).join("") +
      duck(4, 180, 48) + text(62, 204, "", { part: "pressure", size: 16, anchor: "start" }) +
      Array.from({ length: 8 }, (_, i) => part(`page-${i + 1}`, box(0, 0, 88, 44, i % 2 ? "#ffcf52" : "#ffe08a", { rx: 8 }) + text(44, 29, `Page ${i + 1}`, { size: 17, fill: INK }))).join(""),
    update(s, $) {
      for (let p = 1; p <= 8; p++) {
        const inRam = s.ram.indexOf(p), inDisk = s.disk.indexOf(p), used = inRam >= 0 || inDisk >= 0;
        $.show(`page-${p}`, used);
        if (inRam >= 0) $.move(`page-${p}`, slotX(inRam), 116); else $.move(`page-${p}`, slotX(inDisk >= 0 ? inDisk : (p - 1) % 4), 258);
        $(`page-${p}`).style.opacity = !used ? 0 : inRam >= 0 ? 1 : 0.62;
        $(`v-${p}`).setAttribute("fill", inRam >= 0 ? "#ffcf52" : used ? "#4a4d57" : "#181818");
        $(`n-${p}`).setAttribute("fill", inRam >= 0 ? INK : used ? "#fff" : "#8d9099");
      }
      $.say("using", `${workloads[s.load]} of 8 in use`);
      $.say("pressure", { light: "Low memory pressure", busy: "RAM is full", heavy: s.moves ? `Page faults so far: ${s.moves}` : "High memory pressure" }[s.load]);
    },
    words(s) {
      if (s.moves) return [`Page ${s.ram[3]} was not in RAM: a page fault`, `The system moved page ${s.disk[3]} out to make room. If it must do this constantly, little time is left for real work. That is thrashing.`];
      return ({
        light: ["Everything in use fits in RAM", "The two pages in use are available immediately, and two places are still free."],
        busy: ["RAM is full, but nothing has to move", "All four pages in use still fit. The next page will need a place, and there is none left."],
        heavy: ["Eight pages compete for four places", "Four less active pages now wait in storage. Use one of them to see what the operating system has to do."],
      })[s.load];
    },
    note: "A conceptual model. Real systems have millions of pages and smarter ways to choose which one moves.",
  };

  /* 8. Concurrency and parallelism */
  const slot = (i) => 96 + i * 37.5;
  const plans = {
    sequential: { a: [0, 1, 2, 3], b: [4, 5, 6, 7], bLane: 0, end: 8 },
    concurrent: { a: [0, 2, 4, 6], b: [1, 3, 5, 7], bLane: 0, end: 8 },
    parallel: { a: [0, 1, 2, 3], b: [0, 1, 2, 3], bLane: 1, end: 4 },
  };

  scenes[8] = {
    picture: "A timeline with two duck workers and the same eight steps of work, four for task A and four for task B",
    height: 296,
    choices: [["plan", "Way of working", [["sequential", "Sequential"], ["concurrent", "Concurrent"], ["parallel", "Parallel"]]]],
    start: { plan: "sequential" },
    draw: () =>
      [0, 1].map((lane) => box(92, 22 + lane * 92, 304, 66, "#181818", { rx: 12 })).join("") +
      part("duck-1", duck(4, 24, 78)) + part("duck-2", duck(4, 116, 78)) +
      part("rest", text(244, 153, "The second duck is resting", { size: 16, fill: GREY })) +
      Array.from({ length: 8 }, (_, i) => line(`M${slot(i) + 17.5} 196V202`, STEEL, { line: 3 }) + text(slot(i) + 17.5, 220, i + 1, { size: 15, fill: GREY })).join("") +
      text(4, 220, "Time step", { size: 15, fill: GREY, anchor: "start" }) +
      ["a", "b"].map((task) => [0, 1, 2, 3].map((i) =>
        part(`${task}-${i}`, box(0, 0, 34, 50, task === "a" ? "#9385ff" : YELLOW, { rx: 8 }) + text(17, 32, `${task.toUpperCase()}${i + 1}`, { round: 1, size: 18, fill: INK }))).join("")).join("") +
      part("finish", line("M0 12V192", "#fff", { line: 4 }) + `<path d="M0 -4H-54V20H0Z" fill="#fff"/>` + text(-27, 14, "Done", { size: 16, fill: INK })) +
      part("hand", line("M0 20V192", GREEN, { line: 5 })) +
      box(4, 244, 22, 22, "#9385ff", { rx: 5 }) + text(34, 261, "Task A: resize an image", { size: 16, anchor: "start" }) +
      box(4, 272, 22, 22, YELLOW, { rx: 5 }) + text(34, 289, "Task B: prepare a report", { size: 16, anchor: "start" }),
    update(s, $) {
      const plan = plans[s.plan], two = plan.bLane === 1;
      for (let i = 0; i < 4; i++) {
        $.move(`a-${i}`, slot(plan.a[i]) + 0.5, 30);
        $.move(`b-${i}`, slot(plan.b[i]) + 0.5, 30 + plan.bLane * 92);
      }
      $("duck-2").style.opacity = two ? 1 : 0.35;
      $.show("rest", !two);
      $.move("finish", slot(plan.end) - 1, 0);
      $("hand").style.setProperty("--from", "96px");
      $("hand").style.setProperty("--to", `${slot(plan.end) - 2}px`);
      $("hand").style.setProperty("--time", `${plan.end * 0.28}s`);
      $.replay("hand", "sweep");
    },
    words: (s) => ({
      sequential: ["One duck, one task at a time", "Task B cannot start until all of task A is finished. The work is done after eight steps."],
      concurrent: ["One duck switches between both tasks", "Both tasks make progress during the same period, although only one step runs at a time. The total is still eight steps, but task B starts much earlier."],
      parallel: ["Two ducks work at the same moment", "A step of each task runs simultaneously, so the same work is done after four steps. This works because the tasks do not depend on each other."],
    })[s.plan],
    note: "Real tasks also need time for switching and coordination, which this picture leaves out.",
  };

  /* 9. Machine learning and overfitting */
  const trainingPoints = [[44, 168], [82, 118], [126, 128], [168, 62], [214, 88], [262, 40], [308, 78], [352, 30], [384, 58]];
  const validationPoints = [[62, 146], [106, 106], [148, 92], [190, 84], [238, 62], [286, 56], [330, 52], [370, 44]];
  const samples = Array.from({ length: 86 }, (_, i) => 44 + i * 4);

  // A curve through every training point (Catmull-Rom), so its error on them is zero.
  function wiggle(x) {
    const p = trainingPoints, i = Math.max(0, p.findIndex((_, k) => k === p.length - 2 || x <= p[k + 1][0]));
    const [x1, y1] = p[i], [x2, y2] = p[i + 1], y0 = (p[i - 1] || p[i])[1], y3 = (p[i + 2] || p[i + 1])[1], t = (x - x1) / (x2 - x1);
    return y1 + 0.62 * t * (y2 - y0) + t * t * (3 * (y2 - y1) - 1.24 * (y2 - y0) - 0.62 * (y3 - y1)) + t * t * t * (2 * (y1 - y2) + 0.62 * (y2 - y0) + 0.62 * (y3 - y1));
  }
  const models = {
    under: { curve: () => 88, training: 61, validation: 60 },
    balanced: { curve: (x) => 44 + 122 * Math.exp(-(x - 44) / 92), training: 78, validation: 76 },
    over: { curve: wiggle, training: 99, validation: 71 },
  };

  scenes[9] = {
    picture: "A chart with training points, validation points and the curve a model has learned, above two bars that compare the scores",
    height: 324,
    choices: [["model", "Model", [["under", "Underfitting"], ["balanced", "Balanced"], ["over", "Overfitting"]]]],
    start: { model: "balanced" },
    draw: () =>
      box(28, 6, 370, 180, "#181818", { rx: 10 }) + line("M28 8V186H396", STEEL, { line: 3 }) +
      `<text transform="translate(17 96) rotate(-90)" font-size="15" fill="${GREY}" text-anchor="middle">Outcome</text>` + text(212, 206, "Customer activity", { size: 15, fill: GREY }) +
      line("M44 88H384", GREEN, { part: "curve", line: 5 }) +
      trainingPoints.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>`).join("") +
      validationPoints.map(([x, y]) => `<path d="M${x} ${y - 9}L${x + 9} ${y}L${x} ${y + 9}L${x - 9} ${y}Z" fill="${CYAN}" stroke="${INK}" stroke-width="2"/>`).join("") +
      [["training", "Training", YELLOW, 226], ["validation", "Validation", CYAN, 276]].map(([id, name, color, y]) =>
        (id === "training" ? `<circle cx="12" cy="${y + 10}" r="8" fill="${color}"/>` : `<path d="M12 ${y}L22 ${y + 10}L12 ${y + 20}L2 ${y + 10}Z" fill="${color}"/>`) +
        text(30, y + 16, name, { size: 17, anchor: "start" }) + box(116, y - 4, 224, 28, "#181818", { rx: 8 }) +
        `<rect data-part="${id}-bar" x="116" y="${y - 4}" width="224" height="28" rx="8" fill="${color}" class="bar"/>` + text(398, y + 18, "", { part: `${id}-score`, round: 1, size: 22, anchor: "end" })).join(""),
    update(s, $) {
      const model = models[s.model];
      for (const id of ["training", "validation"]) {
        $(`${id}-bar`).style.transform = `scaleX(${model[id] / 100})`;
        $.say(`${id}-score`, `${model[id]}%`);
      }
      $.tween("curve", samples.map(model.curve), (ys) => $("curve").setAttribute("d", `M${samples.map((x, i) => `${x} ${ys[i].toFixed(1)}`).join("L")}`));
    },
    words: (s) => ({
      under: ["Too simple: both scores are low", "A flat line ignores the pattern in the data. The model does poorly even on the examples it was trained on."],
      balanced: ["The model learned the general pattern", "It misses some training points, but its score on unseen validation data is almost as good. That is generalization."],
      over: ["The gap reveals overfitting", "The curve bends to hit every training point, including the noise. Training looks nearly perfect while validation gets worse."],
    })[s.model],
    note: "Illustrative points and scores, not results from a real model.",
  };

  /* 10. Distributed systems */
  const nodes = [["a", "Node A", 58, 8], ["b", "Node B", 342, 8], ["c", "Node C", 200, 176]];

  scenes[10] = {
    picture: "Three server nodes, A, B and C, each keep a copy of the same stock number and share updates",
    height: 326,
    choices: [["net", "Network", [["normal", "Normal operation"], ["cut", "Network interruption"], ["back", "Communication restored"]]]],
    start: { net: "normal" },
    draw: () =>
      line("M104 54H296", GREEN, { line: 6 }) +
      part("links", line("M86 142L156 208M314 142L244 208", GREEN, { line: 6 })) +
      part("broken", line("M86 142L156 208M314 142L244 208", RED, { line: 5, dash: "3 13" }) + cross(121, 175) + cross(279, 175)) +
      part("pulse-ab", `<circle r="9" fill="#fff"/>`) + part("pulse-ac", `<circle r="9" fill="#fff"/>`) + part("pulse-bc", `<circle r="9" fill="#fff"/>`) +
      nodes.map(([id, name, x, y]) => icon("rack", x - 46, y, 92) +
        box(x - 54, y + 98, 108, 48, "#181818", { rx: 12, stroke: GREEN, line: 4, part: `${id}-box` }) + text(x, y + 117, name, { size: 15, fill: GREY }) + text(x, y + 138, "", { part: id, round: 1, size: 20 })).join("") +
      duck(6, 238, 96) + part("sale", text(200, 34, "One item sold", { size: 16 })) + part("old", text(262, 304, "Out of date", { size: 16, fill: ORANGE, anchor: "start" })),
    update(s, $) {
      const cut = s.net === "cut";
      $.show("links", !cut); $.show("broken", cut); $.show("sale", cut); $.show("old", cut);
      const stock = s.net === "normal" ? 8 : 7;
      $.say("a", `Stock: ${stock}`); $.say("b", `Stock: ${stock}`); $.say("c", `Stock: ${cut ? 8 : stock}`);
      $("c-box").setAttribute("stroke", cut ? ORANGE : GREEN);
      const go = (name, x1, y1, x2, y2, on) => {
        const el = $(name);
        el.style.setProperty("--start", `translate(${x1}px, ${y1}px)`);
        el.style.setProperty("--end", `translate(${x2}px, ${y2}px)`);
        if (on) $.replay(name, "send"); else el.classList.remove("send");
      };
      go("pulse-ab", 104, 54, 296, 54, true);
      go("pulse-ac", 86, 142, 156, 208, !cut);
      go("pulse-bc", 314, 142, 244, 208, !cut);
    },
    words: (s) => ({
      normal: ["All three replicas agree", "Nodes A, B and C exchange updates. A reader gets the same answer from any of them."],
      cut: ["The replicas temporarily disagree", "A and B record a sale, but the update cannot reach C. C can answer with old data or refuse to answer until it is sure. That is the choice between availability and consistency."],
      back: ["The replicas agree again", "C receives the update it missed and catches up. In a system with eventual consistency, the disagreement was temporary."],
    })[s.net],
    note: "A predefined animation, not a real distributed system.",
  };

  /* ---------- The engine: buttons in, moving picture out ---------- */

  const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Gives a scene short tools for its own drawing: find, show, move, say, replay and tween.
  function tools(svg) {
    const found = new Map([...svg.querySelectorAll("[data-part]")].map((el) => [el.dataset.part, el]));
    const $ = (name) => found.get(name);
    const now = {};
    let turn = 0;
    $.show = (name, on) => { $(name).style.opacity = on ? 1 : 0; };
    $.move = (name, x, y) => { $(name).style.transform = `translate(${x}px, ${y}px)`; };
    $.say = (name, words) => { if ($(name).textContent !== String(words)) $(name).textContent = words; };
    $.replay = (name, animation) => {
      const el = $(name);
      el.classList.remove(animation);
      void el.getBoundingClientRect();
      el.classList.add(animation);
    };
    $.tween = (name, goal, paint) => {
      const from = now[name], mine = ++turn, began = performance.now();
      if (!from || calm()) { now[name] = goal; paint(goal); return; }
      const step = (time) => {
        if (mine !== turn || !svg.isConnected) return; // A newer tap, or the scene is gone.
        const t = Math.min(1, Math.max(0, (time - began) / 450)), ease = 1 - (1 - t) ** 3;
        now[name] = goal.map((y, i) => from[i] + (y - from[i]) * ease);
        paint(now[name]);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    return $;
  }

  function mount(container, n) {
    const scene = scenes[n];
    if (!container || !scene) return;
    const state = { ...scene.start };
    scene.prepare?.(state);

    const stage = document.createElement("div");
    stage.className = "demo-stage";
    stage.innerHTML = `<svg viewBox="0 0 400 ${scene.height}" role="img" aria-label="${scene.picture}">${scene.draw()}</svg>`;
    const $ = tools(stage.firstElementChild);

    const controls = document.createElement("div");
    controls.className = "demo-controls";
    controls.innerHTML = scene.choices.map(([key, label, options]) =>
      `<div class="demo-choice" role="group" aria-label="${label}"><span aria-hidden="true">${label}</span><div>` +
      options.map(([value, words]) => `<button type="button" data-key="${key}" data-value="${value}">${words}</button>`).join("") +
      `</div></div>`).join("") + (scene.action ? `<button type="button" class="demo-action">${scene.action.words}</button>` : "");

    const caption = document.createElement("figcaption");
    caption.className = "demo-caption";
    caption.innerHTML = `<div aria-live="polite" aria-atomic="true"><strong></strong><p></p></div>${scene.note ? `<small>${scene.note}</small>` : ""}`;

    function refresh() {
      scene.update(state, $);
      for (const button of controls.querySelectorAll("[data-key]")) {
        button.setAttribute("aria-pressed", String(state[button.dataset.key] === button.dataset.value));
      }
      const action = controls.querySelector(".demo-action");
      if (action) action.disabled = !scene.action.ready(state);
      const [headline, explanation] = scene.words(state);
      caption.querySelector("strong").textContent = headline;
      caption.querySelector("p").textContent = explanation;
    }

    // The listener lives on this scene's own buttons, so it disappears with them.
    controls.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.key) {
        state[button.dataset.key] = button.dataset.value;
        scene.prepare?.(state);
      } else {
        scene.action.run(state);
      }
      refresh();
    });

    refresh();
    container.classList.add("demo");
    container.replaceChildren(stage, controls, caption);
  }

  window.Art = { hero, thumb, mount };
})();
