<script lang="ts">
  // Les pictogrammes exposés ci-dessous sont consommés via <use href="#id">.
  // Le script typé (même vide) est requis pour que svelte-check génère une déclaration.
</script>

<svg
  xmlns="http://www.w3.org/2000/svg"
  style="position:absolute;width:0;height:0;overflow:hidden"
  aria-hidden="true"
>
  <defs>
    <pattern
      id="hatch"
      width="5"
      height="5"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(35)"
    >
      <path d="M0 0V5" stroke="currentColor" stroke-width=".65" opacity=".55" />
    </pattern>
    <symbol id="ornament" viewBox="0 0 360 28">
      <g fill="none" stroke="currentColor" stroke-width="1">
        <path
          d="M0 14H100C125 14 120 2 139 5S156 23 173 14M360 14H260C235 14 240 2 221 5S204 23 187 14M40 11H93M267 11H320M40 17H93M267 17H320M110 14q19-15 33 0t30 0M250 14q-19-15-33 0t-30 0"
        />
        <path d="m180 3 6 11-6 11-6-11z" fill="currentColor" />
        <circle cx="99" cy="14" r="2" />
        <circle cx="261" cy="14" r="2" />
      </g>
    </symbol>
    <symbol id="landscape" viewBox="0 0 420 150">
      <g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="211" cy="56" r="46" stroke-width="1" />
        <path
          d="M165 55h92M168 43h86M174 31h74M183 20h56M166 67h90M174 79h74M186 92h50"
          stroke-width=".5"
          opacity=".5"
        />
        <path
          d="M4 104 54 61 74 75 110 37 146 77 165 67 200 102 236 82 265 100 294 66 314 77 350 45 416 105"
          stroke-width="1.5"
        />
        <path
          d="m54 61-5 25 25-11m36-38-11 38 14-9 14 17 19-6m204-32-12 44 14-15 13 13 12-1M4 108q55-15 110 0t90 0 100 0 112 0M0 115q50-10 110 0t100 0 100 0 110 0M25 121h75m18 4h80m28-5h64m15 8h90M40 135h90m20 6h80m38-5h92"
          stroke-width=".8"
        />
        <path
          d="M80 119V74q0-9 7-9t7 9v14h8V76q0-6 5-6t5 6v17q0 8-8 8H94v18m-14-17H69q-8 0-8-8V83q0-6 5-6t5 6v8h9M325 122V60q0-10 8-10t8 10v25h9V69q0-7 6-7t6 7v24q0 9-10 9h-11v20m-16-16h-11q-10 0-10-10V78q0-7 6-7t6 7v14h9"
          fill="url(#hatch)"
          stroke-width="2"
        />
        <path
          d="M206 124q8-11 14 0m-27 4q6-10 10 0m60 5q6-12 13 0M15 129q5-9 10 0M383 125q6-10 13 0"
        />
        <path d="M148 17q5-5 10 0 5-5 10 0m96 12q5-5 10 0 5-5 10 0" />
      </g>
    </symbol>
    <symbol id="billiard" viewBox="0 0 100 100">
      <g stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <!-- Pieds arrière, partiellement cachés par le plateau. -->
        <g stroke-width="1">
          <path d="M28.2 57 28.9 78M31.8 57 31.1 78M27.8 78H32.2V80.5H27.8Z" />
          <path d="M28.5 61.5H31.5" stroke-width=".5" opacity=".7" />
          <path d="M68.2 57 68.9 78M71.8 57 71.1 78M67.8 78H72.2V80.5H67.8Z" />
          <path d="M68.5 61.5H71.5" stroke-width=".5" opacity=".7" />
        </g>
        <!-- Pieds avant. -->
        <g stroke-width="1">
          <path d="M13.9 57 14.7 83.5M18.1 57 17.3 83.5M13 83.5H19V87H13Z" />
          <path d="M13.8 62H18.2" stroke-width=".5" opacity=".7" />
          <path d="M81.9 57 82.7 83.5M86.1 57 85.3 83.5M81 83.5H87V87H81Z" />
          <path d="M82.2 62H86.2" stroke-width=".5" opacity=".7" />
        </g>
        <!-- Plateau : bord extérieur, moulure et rebord intérieur. -->
        <path d="M20 18H80L90 52H10Z" stroke-width="1.2" />
        <path d="M21.5 20H78.5L87.3 50H12.7Z" stroke-width=".45" opacity=".7" />
        <path d="M24.5 24H75.5L82 46H18Z" stroke-width=".8" />
        <!-- Bandeau et moulure du plateau. -->
        <path d="M10 52V57H90V52" stroke-width=".9" />
        <path d="M13 55.2H87" stroke-width=".45" opacity=".7" />
        <!-- Poches. -->
        <g stroke-width=".7">
          <circle cx="24.5" cy="24" r="2.4" fill="currentColor" fill-opacity=".35" />
          <circle cx="50" cy="24" r="2.3" fill="currentColor" fill-opacity=".35" />
          <circle cx="75.5" cy="24" r="2.4" fill="currentColor" fill-opacity=".35" />
          <circle cx="18" cy="46" r="2.4" fill="currentColor" fill-opacity=".35" />
          <circle cx="50" cy="46" r="2.3" fill="currentColor" fill-opacity=".35" />
          <circle cx="82" cy="46" r="2.4" fill="currentColor" fill-opacity=".35" />
        </g>
        <!-- Billes. -->
        <g stroke-width=".8">
          <circle cx="38" cy="39" r="2.1" />
          <circle cx="58" cy="31.5" r="2.1" />
          <circle cx="63" cy="34" r="2.1" />
          <circle cx="67.5" cy="31.5" r="2.1" />
          <circle cx="58" cy="31.5" r=".45" fill="currentColor" stroke="none" />
          <circle cx="63" cy="34" r=".45" fill="currentColor" stroke="none" />
          <circle cx="67.5" cy="31.5" r=".45" fill="currentColor" stroke="none" />
        </g>
      </g>
    </symbol>
    <symbol id="mobile" viewBox="0 0 100 100">
      <g stroke="currentColor" fill="none" stroke-width="1.5">
        <rect x="26" y="7" width="48" height="86" rx="6" fill="url(#hatch)" />
        <rect x="31" y="16" width="38" height="64" fill="#f2e3bf" />
        <path d="M43 12h14M42 86h16M35 61h30M35 66h30M35 72h20" />
        <circle cx="50" cy="40" r="16" />
        <circle cx="50" cy="40" r="11" />
        <circle cx="50" cy="40" r="6" />
        <path d="m49 39 3-3m-9 12 3-3m10 1 3-3" stroke-width="3" />
      </g>
    </symbol>
    <symbol id="server" viewBox="0 0 100 100">
      <g stroke="currentColor" fill="none" stroke-width="1.5">
        <path d="M19 17 30 9h51v72l-11 10H19Z" fill="url(#hatch)" />
        <path d="M19 17h51v74M70 17l11-8" />
        <g fill="#f2e3bf">
          <rect x="25" y="24" width="39" height="15" />
          <rect x="25" y="45" width="39" height="15" />
          <rect x="25" y="66" width="39" height="15" />
        </g>
        <path d="M39 29h19M39 34h19M39 50h19M39 55h19M39 71h19M39 76h19" />
        <circle cx="31" cy="31" r="2" />
        <circle cx="31" cy="52" r="2" />
        <circle cx="31" cy="73" r="2" />
      </g>
    </symbol>
    <symbol id="code" viewBox="0 0 100 100">
      <g stroke="currentColor" fill="none" stroke-width="1.6" stroke-linejoin="round">
        <rect x="8" y="17" width="84" height="57" rx="3" fill="url(#hatch)" />
        <rect x="13" y="23" width="74" height="44" fill="#f2e3bf" />
        <path
          d="m37 35-10 10 10 10m26-20 10 10-10 10m-9-24-8 28M42 74l-3 10m19-10 3 10M29 85h42M9 91h82"
        />
      </g>
    </symbol>
    <symbol id="train" viewBox="0 0 100 100">
      <g
        stroke="currentColor"
        fill="none"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path d="M9 77h82M16 82h68" />
        <path d="M24 66V39h34v27Z" fill="url(#hatch)" />
        <path d="M58 66V46h13l8 10v10Z" fill="url(#hatch)" />
        <path d="M30 39V25h12v14m16 0V29h10v17" />
        <rect x="28" y="44" width="12" height="10" fill="#f2e3bf" />
        <rect x="43" y="44" width="10" height="10" fill="#f2e3bf" />
        <circle cx="33" cy="70" r="6" />
        <circle cx="57" cy="70" r="6" />
        <circle cx="73" cy="70" r="4.5" />
        <path
          d="M33 70h24m24 0h7m-22-5h11M67 56h6m-49-41q7-8 14 0m-7-6q7-8 14 0m20 5q7-8 14 0m-7-6q7-8 14 0"
          opacity=".7"
        />
      </g>
    </symbol>
  </defs>
</svg>
