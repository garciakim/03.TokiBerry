 // Variables holding configuration
    let settings = {
      topText1: "Live",
      topText2: "English",
      topSub: "(Sub)",
      fontFamily: "'M PLUS Rounded 1c', sans-serif",
      timeFontSize: 55,
      headerFontSize: 22,
      dateFontSize: 30,
      letterSpacing: -1,
      widgetScale: 1.0,
      widgetWidth: 200,
      textColor: "#4E1E00",
      accentColor: "#FF1F78",
      bgColor: "#FFFDF5",
      bgOpacity: 100,
      borderColor: "#4E1E00",
      borderStyle: "dotted",
      borderWidth: 5,
      borderRadius: 10,
      innerBorderStyle: "dotted",
      innerBorderColor: "#4E1E00",
      innerBorderWidth: 5,
      widgetEdgeStyle: "normal",
      shadowStyle: "none",
      shadowColor: "#FF85A2",
      showSeconds: false,
      secondsStyle: "superscript",
      glowEffect: "none",
      dateFormat: "MM/DD",
      dayFormat: "uppercase",
      timeFormat: "HH:mm",
      colonAnimation: "anim-blink",
      floatingParticles: "none",
      digitAnimation: "pop",
      posX: 50, // Centers a 200px width element in 1920px ( (1920 - 200)/2 = 860 )
      posY: 50,
      alignPreset: "top-center"
    };

    // Keep track of the last rendered time and individual digits to apply character digit animations correctly
    let lastTimeStr = "";
    let prevDigits = {};

    // Helper to convert hex to rgba
    function hexToRgba(hex, alpha) {
      hex = hex.replace('#', '');
      if (hex.length === 3) {
        hex = hex.split('').map(c => c + c).join('');
      }
      const r = parseInt(hex.substring(0, 2), 16);
      const g = parseInt(hex.substring(2, 4), 16);
      const b = parseInt(hex.substring(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }

    // Presets definitions
    const presets = {
      "pink-cream": {
        topText1: "Live",
        topText2: "English",
        topSub: "(Sub)",
        fontFamily: "'M PLUS Rounded 1c', sans-serif",
        timeFontSize: 65,
        headerFontSize: 22,
        dateFontSize: 30,
        letterSpacing: -1,
        widgetScale: 1.0,
        textColor: "#4E1E00",
        accentColor: "#FF1F78",
        bgColor: "#FFFDF5",
        bgOpacity: 100,
        borderColor: "#4E1E00",
        borderStyle: "dotted",
        borderWidth: 5,
        borderRadius: 10,
        innerBorderStyle: "dotted",
        innerBorderColor: "#4E1E00",
        innerBorderWidth: 5,
        widgetEdgeStyle: "normal",
        shadowStyle: "none",
        shadowColor: "#FF85A2",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "none",
        dateFormat: "MM/DD",
        dayFormat: "uppercase",
        timeFormat: "HH:mm",
        colonAnimation: "anim-blink",
        floatingParticles: "none",
        digitAnimation: "pop"
      },
      "dark-chocolate": {
        topText1: "SWEET",
        topText2: "COCOA",
        topSub: "♡",
        fontFamily: "'Fredoka', sans-serif",
        timeFontSize: 70,
        headerFontSize: 24,
        dateFontSize: 30,
        letterSpacing: 0,
        widgetScale: 1.0,
        textColor: "#3D2314",
        accentColor: "#FF7597",
        bgColor: "#FFF0F3",
        bgOpacity: 95,
        borderColor: "#3D2314",
        borderStyle: "dashed",
        borderWidth: 4,
        borderRadius: 24,
        innerBorderStyle: "dashed",
        innerBorderColor: "#3D2314",
        innerBorderWidth: 4,
        widgetEdgeStyle: "normal",
        shadowStyle: "soft",
        shadowColor: "#FF7597",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "soft",
        dateFormat: "MM/DD",
        dayFormat: "capitalize",
        timeFormat: "hh:mm A",
        colonAnimation: "anim-pulse",
        floatingParticles: "hearts",
        digitAnimation: "slide"
      },
      "lavender-dreams": {
        topText1: "LULU",
        topText2: "DREAMS",
        topSub: "✨",
        fontFamily: "'Nunito', sans-serif",
        timeFontSize: 65,
        headerFontSize: 20,
        dateFontSize: 28,
        letterSpacing: 1,
        widgetScale: 1.0,
        textColor: "#3A2E5D",
        accentColor: "#A78BFA",
        bgColor: "#F5F3FF",
        bgOpacity: 90,
        borderColor: "#A78BFA",
        borderStyle: "solid",
        borderWidth: 3,
        borderRadius: 30,
        innerBorderStyle: "solid",
        innerBorderColor: "#A78BFA",
        innerBorderWidth: 3,
        widgetEdgeStyle: "normal",
        shadowStyle: "glow",
        shadowColor: "#A78BFA",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "strong",
        dateFormat: "MMMM DD",
        dayFormat: "uppercase",
        timeFormat: "HH:mm",
        colonAnimation: "anim-glow",
        floatingParticles: "stars",
        digitAnimation: "pop"
      },
      "mint-cream": {
        topText1: "MINTY",
        topText2: "FRESH",
        topSub: "☀",
        fontFamily: "'Quicksand', sans-serif",
        timeFontSize: 60,
        headerFontSize: 20,
        dateFontSize: 26,
        letterSpacing: 2,
        widgetScale: 1.1,
        textColor: "#1D423B",
        accentColor: "#10B981",
        bgColor: "#ECFDF5",
        bgOpacity: 95,
        borderColor: "#A7F3D0",
        borderStyle: "double",
        borderWidth: 8,
        borderRadius: 18,
        innerBorderStyle: "double",
        innerBorderColor: "#A7F3D0",
        innerBorderWidth: 8,
        widgetEdgeStyle: "ticket",
        shadowStyle: "none",
        shadowColor: "#A7F3D0",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "none",
        dateFormat: "DD/MM",
        dayFormat: "lowercase",
        timeFormat: "HH:mm",
        colonAnimation: "anim-blink",
        floatingParticles: "sakura",
        digitAnimation: "pop"
      },
      "cyber-neon": {
        topText1: "STREAM",
        topText2: "ONLINE",
        topSub: "🔴",
        fontFamily: "'Cherry Bomb One', cursive",
        timeFontSize: 70,
        headerFontSize: 22,
        dateFontSize: 32,
        letterSpacing: 1,
        widgetScale: 1.0,
        textColor: "#FFFFFF",
        accentColor: "#39FF14",
        bgColor: "#120024",
        bgOpacity: 90,
        borderColor: "#FF007F",
        borderStyle: "solid",
        borderWidth: 4,
        borderRadius: 15,
        innerBorderStyle: "solid",
        innerBorderColor: "#FF007F",
        innerBorderWidth: 4,
        widgetEdgeStyle: "ribbon-bottom",
        shadowStyle: "glow",
        shadowColor: "#FF007F",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "strong",
        dateFormat: "MM/DD",
        dayFormat: "uppercase",
        timeFormat: "HH:mm",
        colonAnimation: "anim-glow",
        floatingParticles: "sparkles",
        digitAnimation: "pop"
      },
      "glass-pure": {
        topText1: "PURE",
        topText2: "CHILL",
        topSub: "☕",
        fontFamily: "'Comfortaa', sans-serif",
        timeFontSize: 60,
        headerFontSize: 18,
        dateFontSize: 24,
        letterSpacing: 2,
        widgetScale: 1.0,
        textColor: "#2D3748",
        accentColor: "#4299E1",
        bgColor: "#FFFFFF",
        bgOpacity: 50,
        borderColor: "#E2E8F0",
        borderStyle: "solid",
        borderWidth: 2,
        borderRadius: 20,
        innerBorderStyle: "solid",
        innerBorderColor: "#E2E8F0",
        innerBorderWidth: 2,
        widgetEdgeStyle: "normal",
        shadowStyle: "soft",
        shadowColor: "#E2E8F0",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "soft",
        dateFormat: "DD MMMM",
        dayFormat: "capitalize",
        timeFormat: "HH:mm",
        colonAnimation: "anim-pulse",
        floatingParticles: "none",
        digitAnimation: "none"
      }
    };

    // Scale canvas wrapper to fit parent
    function resizeCanvas() {
      const container = document.getElementById('canvas-container');
      const viewport = document.getElementById('canvas-viewport');
      
      // If full screen OBS mode, do not scale inside browser, let layout do it
      if (document.body.classList.contains('obs-mode')) {
        viewport.style.transform = 'none';
        return;
      }

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;
      
      // Target aspect ratio 1920x1080
      const targetWidth = 1920;
      const targetHeight = 1080;
      
      const scaleX = containerWidth / targetWidth;
      const scaleY = containerHeight / targetHeight;
      const scale = Math.min(scaleX, scaleY) * 0.95; // 5% breathing room
      
      viewport.style.transform = `scale(${scale})`;
    }

    // Call resize on load and resize events
    window.addEventListener('resize', resizeCanvas);

    // Initial setups
    window.addEventListener('DOMContentLoaded', () => {
      // Decode options from URL hash if they exist
      loadSettingsFromHash();
      
      // Initialize inputs from loaded settings
      populateInputs();
      
      // Setup live date clock ticker
      tickClock();
      setInterval(tickClock, 1000);
      
      // Initial render & resizing
      applySettings();
      resizeCanvas();
      
      // Enable mouse dragging for clock widget
      setupDraggable();
      
      // Handle keypress 'O' to toggle controls in OBS mode
      document.addEventListener('keydown', (e) => {
        if (e.key === 'o' || e.key === 'O') {
          toggleObsMode(!document.body.classList.contains('obs-mode'));
        }
      });
    });

    // Populate configuration input panel with current settings
    function populateInputs() {
      document.getElementById('input-live-text1').value = settings.topText1;
      document.getElementById('input-live-text2').value = settings.topText2;
      document.getElementById('input-live-sub').value = settings.topSub;
      document.getElementById('input-font').value = settings.fontFamily;
      document.getElementById('input-size-time').value = settings.timeFontSize;
      document.getElementById('input-size-header').value = settings.headerFontSize !== undefined ? settings.headerFontSize : 22;
      document.getElementById('input-size-date').value = settings.dateFontSize !== undefined ? settings.dateFontSize : 30;
      document.getElementById('input-spacing').value = settings.letterSpacing;
      document.getElementById('input-scale').value = settings.widgetScale;
      document.getElementById('input-width-widget').value = settings.widgetWidth !== undefined ? settings.widgetWidth : 200;
      document.getElementById('color-text').value = settings.textColor;
      document.getElementById('color-accent').value = settings.accentColor;
      document.getElementById('color-bg').value = settings.bgColor;
      document.getElementById('input-bg-opacity').value = settings.bgOpacity;
      document.getElementById('input-border-style').value = settings.borderStyle;
      document.getElementById('color-border').value = settings.borderColor;
      document.getElementById('input-border-width').value = settings.borderWidth;
      document.getElementById('input-radius').value = settings.borderRadius;
      document.getElementById('input-inner-style').value = settings.innerBorderStyle !== undefined ? settings.innerBorderStyle : "dotted";
      document.getElementById('color-inner').value = settings.innerBorderColor !== undefined ? settings.innerBorderColor : "#4E1E00";
      document.getElementById('input-inner-width').value = settings.innerBorderWidth !== undefined ? settings.innerBorderWidth : 5;
      document.getElementById('input-edge-style').value = settings.widgetEdgeStyle !== undefined ? settings.widgetEdgeStyle : "normal";
      document.getElementById('input-shadow-style').value = settings.shadowStyle !== undefined ? settings.shadowStyle : "none";
      document.getElementById('color-shadow').value = settings.shadowColor !== undefined ? settings.shadowColor : "#FF85A2";
      document.getElementById('input-show-seconds').checked = settings.showSeconds !== undefined ? settings.showSeconds : false;
      document.getElementById('input-seconds-style').value = settings.secondsStyle !== undefined ? settings.secondsStyle : "superscript";
      document.getElementById('input-glow').value = settings.glowEffect;
      document.getElementById('input-date-format').value = settings.dateFormat;
      document.getElementById('input-day-format').value = settings.dayFormat;
      document.getElementById('input-time-format').value = settings.timeFormat;
      document.getElementById('input-colon-anim').value = settings.colonAnimation;
      document.getElementById('input-particles').value = settings.floatingParticles;
      document.getElementById('input-digit-anim').value = settings.digitAnimation;
      document.getElementById('input-pos-x').value = settings.posX;
      document.getElementById('input-pos-y').value = settings.posY;

      // Update slider values
      updateSliderIndicators();
    }

    function updateSliderIndicators() {
      document.getElementById('val-size-time').innerText = settings.timeFontSize;
      document.getElementById('val-size-header').innerText = settings.headerFontSize !== undefined ? settings.headerFontSize : 22;
      document.getElementById('val-size-date').innerText = settings.dateFontSize !== undefined ? settings.dateFontSize : 30;
      document.getElementById('val-spacing').innerText = settings.letterSpacing;
      document.getElementById('val-scale').innerText = settings.widgetScale.toFixed(1);
      document.getElementById('val-width-widget').innerText = settings.widgetWidth !== undefined ? settings.widgetWidth : 200;
      document.getElementById('val-bg-opacity').innerText = settings.bgOpacity;
      document.getElementById('val-border-width').innerText = settings.borderWidth + 'px';
      document.getElementById('val-radius').innerText = settings.borderRadius;
      document.getElementById('val-inner-width').innerText = (settings.innerBorderWidth !== undefined ? settings.innerBorderWidth : 5) + 'px';
      
      document.getElementById('hex-text').innerText = settings.textColor.toUpperCase();
      document.getElementById('hex-accent').innerText = settings.accentColor.toUpperCase();
      document.getElementById('hex-bg').innerText = settings.bgColor.toUpperCase();
      document.getElementById('hex-border').innerText = settings.borderColor.toUpperCase();
      document.getElementById('hex-inner').innerText = (settings.innerBorderColor || "#4E1E00").toUpperCase();
      document.getElementById('hex-shadow').innerText = (settings.shadowColor || "#FF85A2").toUpperCase();

      // Apply outer border color updates dynamically to sidebar controls
      const borderPickers = document.querySelectorAll('.color-input, .input-text, .select-input, .color-hex-label');
      borderPickers.forEach(el => {
        el.style.borderColor = settings.borderColor;
      });
    }

    // Sync input color changes and trigger render
    function syncColorInput(picker) {
      const id = picker.id;
      const val = picker.value;
      if (id === 'color-text') settings.textColor = val;
      if (id === 'color-accent') settings.accentColor = val;
      if (id === 'color-bg') settings.bgColor = val;
      if (id === 'color-border') settings.borderColor = val;
      if (id === 'color-inner') settings.innerBorderColor = val;
      if (id === 'color-shadow') settings.shadowColor = val;
      
      updateSliderIndicators();
      updateClockSettings();
    }

    // Gather settings from sidebar inputs and re-render
    function updateClockSettings() {
      settings.topText1 = document.getElementById('input-live-text1').value;
      settings.topText2 = document.getElementById('input-live-text2').value;
      settings.topSub = document.getElementById('input-live-sub').value;
      settings.fontFamily = document.getElementById('input-font').value;
      settings.timeFontSize = parseInt(document.getElementById('input-size-time').value);
      settings.headerFontSize = parseInt(document.getElementById('input-size-header').value);
      settings.dateFontSize = parseInt(document.getElementById('input-size-date').value);
      settings.letterSpacing = parseInt(document.getElementById('input-spacing').value);
      settings.widgetScale = parseFloat(document.getElementById('input-scale').value);
      settings.widgetWidth = parseInt(document.getElementById('input-width-widget').value);
      settings.textColor = document.getElementById('color-text').value;
      settings.accentColor = document.getElementById('color-accent').value;
      settings.bgColor = document.getElementById('color-bg').value;
      settings.bgOpacity = parseInt(document.getElementById('input-bg-opacity').value);
      settings.borderStyle = document.getElementById('input-border-style').value;
      settings.borderColor = document.getElementById('color-border').value;
      settings.borderWidth = parseInt(document.getElementById('input-border-width').value);
      settings.borderRadius = parseInt(document.getElementById('input-radius').value);
      settings.innerBorderStyle = document.getElementById('input-inner-style').value;
      settings.innerBorderColor = document.getElementById('color-inner').value;
      settings.innerBorderWidth = parseInt(document.getElementById('input-inner-width').value);
      settings.widgetEdgeStyle = document.getElementById('input-edge-style').value;
      settings.shadowStyle = document.getElementById('input-shadow-style').value;
      settings.shadowColor = document.getElementById('color-shadow').value;
      settings.showSeconds = document.getElementById('input-show-seconds').checked;
      settings.secondsStyle = document.getElementById('input-seconds-style').value;
      settings.glowEffect = document.getElementById('input-glow').value;
      settings.dateFormat = document.getElementById('input-date-format').value;
      settings.dayFormat = document.getElementById('input-day-format').value;
      settings.timeFormat = document.getElementById('input-time-format').value;
      settings.colonAnimation = document.getElementById('input-colon-anim').value;
      settings.floatingParticles = document.getElementById('input-particles').value;
      settings.digitAnimation = document.getElementById('input-digit-anim').value;
      
      const px = parseInt(document.getElementById('input-pos-x').value);
      const py = parseInt(document.getElementById('input-pos-y').value);
      settings.posX = isNaN(px) ? 0 : px;
      settings.posY = isNaN(py) ? 0 : py;

      applySettings();
      updateSliderIndicators();
      saveSettingsToHash();
    }

    // Apply configuration state directly to the preview DOM elements
    function applySettings() {
      const widget = document.getElementById('clock-widget');
      const widgetInner = document.getElementById('clock-widget-inner');
      
      // Typography
      widget.style.fontFamily = settings.fontFamily;
      widget.style.color = settings.textColor;
      
      // Top section styling & separator style
      const liveHeader = document.getElementById('live');
      const currentInnerStyle = settings.innerBorderStyle !== undefined ? settings.innerBorderStyle : "dotted";
      const currentInnerWidth = settings.innerBorderWidth !== undefined ? settings.innerBorderWidth : 5;
      const currentInnerColor = settings.innerBorderColor || "#4E1E00";

      // Remove borders from live header (separators are now top & bottom of time container)
      liveHeader.style.borderBottomStyle = 'none';
      liveHeader.style.borderBottomWidth = '0px';
      liveHeader.style.fontSize = (settings.headerFontSize !== undefined ? settings.headerFontSize : 22) + 'px';
      
      // Header Text Render
      let subTag = settings.topSub ? ` <sup> ${settings.topSub} </sup>` : '';
      liveHeader.innerHTML = `<span class="accent"><b> ${settings.topText1} </b></span> <br/> ${settings.topText2}${subTag}`;
      
      // Accents
      const accents = widget.querySelectorAll('.accent');
      accents.forEach(el => {
        el.style.color = settings.accentColor;
      });

      // Time Sizing, Spacing & separator style (wrapped on the time container as top & bottom borders)
      const timeContainer = document.getElementById('time');
      timeContainer.style.fontSize = settings.timeFontSize + 'px';
      timeContainer.style.letterSpacing = settings.letterSpacing + 'px';
      
      timeContainer.style.borderTopStyle = currentInnerStyle;
      timeContainer.style.borderTopWidth = (currentInnerStyle === 'none') ? '0px' : `${currentInnerWidth}px`;
      timeContainer.style.borderTopColor = currentInnerColor;

      timeContainer.style.borderBottomStyle = currentInnerStyle;
      timeContainer.style.borderBottomWidth = (currentInnerStyle === 'none') ? '0px' : `${currentInnerWidth}px`;
      timeContainer.style.borderBottomColor = currentInnerColor;

      // Date sizing
      const dateContainer = document.getElementById('date');
      dateContainer.style.fontSize = (settings.dateFontSize !== undefined ? settings.dateFontSize : 30) + 'px';

      // Background Opacity Hex conversion
      const opacityHex = Math.round((settings.bgOpacity / 100) * 255).toString(16).padStart(2, '0');
      widgetInner.style.backgroundColor = `${settings.bgColor}${opacityHex}`;

      // Reset bottom padding
      widgetInner.style.paddingBottom = "14px";

      // Frame Edge styles (supports cut banner designs via polygon paths)
      const edge = settings.widgetEdgeStyle !== undefined ? settings.widgetEdgeStyle : "normal";
      if (edge === 'ribbon-bottom') {
        widgetInner.style.paddingBottom = "54px"; // Extra long padding so text has plenty of space
        widgetInner.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 100%, 50% 92%, 0% 100%)";
      } else if (edge === 'ribbon-both') {
        widgetInner.style.clipPath = "polygon(8% 0%, 92% 0%, 100% 50%, 92% 100%, 8% 100%, 0% 50%)";
      } else if (edge === 'ticket') {
        widgetInner.style.clipPath = "polygon(10px 0%, calc(100% - 10px) 0%, 100% 10px, 100% calc(100% - 10px), calc(100% - 10px) 100%, 10px 100%, 0% calc(100% - 10px), 0% 10px)";
      } else if (edge === 'pennant') {
        widgetInner.style.paddingBottom = "60px"; // Extra long padding for pointy pennant
        widgetInner.style.clipPath = "polygon(0% 0%, 100% 0%, 100% 88%, 50% 100%, 0% 88%)";
      } else {
        widgetInner.style.clipPath = "none";
      }

      // Outer border and radius (supports custom SVG contour tracing for shapes)
      updateSvgBorder(edge);

      // Glow effect / Shadow style logic using the custom hex shadowColor
      widget.style.filter = "none";
      widgetInner.style.boxShadow = "none";
      widgetInner.className = ""; // clear helper classes

      const shadow = settings.shadowStyle !== undefined ? settings.shadowStyle : "none";
      const sCol = settings.shadowColor || "#FF85A2";
      if (shadow === 'soft') {
        widget.style.filter = `drop-shadow(0px 8px 16px ${hexToRgba(sCol, 0.35)})`;
      } else if (shadow === 'retro') {
        widget.style.filter = `drop-shadow(5px 5px 0px ${sCol})`;
      } else if (shadow === 'glow') {
        widget.style.filter = `drop-shadow(0px 0px 15px ${sCol})`;
      }

      // Keep legacy glow options if set
      if (settings.glowEffect === 'soft') {
        widgetInner.classList.add('glow-soft');
      } else if (settings.glowEffect === 'strong') {
        widgetInner.classList.add('glow-strong');
      } else if (settings.glowEffect === 'border') {
        widgetInner.style.boxShadow = `0 0 20px ${settings.borderColor}`;
      }

      // Scaling, Width and Translation
      widget.style.width = (settings.widgetWidth !== undefined ? settings.widgetWidth : 200) + 'px';
      widget.style.transform = `scale(${settings.widgetScale})`;
      
      // Update coordinates
      widget.style.left = settings.posX + 'px';
      widget.style.top = settings.posY + 'px';

      // Force instant clock refresh
      tickClock();

      // Manage particles
      setupParticles();
    }

    // Render SVG contour border along custom edge shapes (ribbon, pennant, ticket)
    function updateSvgBorder(edge) {
      const svg = document.getElementById('widget-frame-svg');
      const polygon = document.getElementById('widget-frame-polygon');
      const widgetInner = document.getElementById('clock-widget-inner');
      if (!svg || !polygon || !widgetInner) return;

      if (edge === 'normal' || settings.borderStyle === 'none' || settings.borderWidth === 0) {
        svg.style.display = 'none';
        widgetInner.style.borderStyle = settings.borderStyle;
        widgetInner.style.borderWidth = (settings.borderStyle === 'none') ? '0px' : `${settings.borderWidth}px`;
        widgetInner.style.borderColor = settings.borderColor;
        widgetInner.style.borderRadius = `${settings.borderRadius}px`;
        return;
      }

      // Custom shape with active border: disable rectangular CSS border and render SVG path
      widgetInner.style.border = 'none';
      svg.style.display = 'block';

      // Use exact rendered dimensions
      const W = widgetInner.offsetWidth || settings.widgetWidth || 200;
      const H = widgetInner.offsetHeight || 220;

      svg.setAttribute('width', W);
      svg.setAttribute('height', H);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);

      let points = "";
      if (edge === 'ribbon-bottom') {
        points = `0,0 ${W},0 ${W},${H - 4} ${W / 2},${H * 0.92} 0,${H - 4}`;
      } else if (edge === 'ribbon-both') {
        points = `${W * 0.08},0 ${W * 0.92},0 ${W},${H / 2} ${W * 0.92},${H} ${W * 0.08},${H} 0,${H / 2}`;
      } else if (edge === 'ticket') {
        points = `10,0 ${W - 10},0 ${W},10 ${W},${H - 10} ${W - 10},${H} 10,${H} 0,${H - 10} 0,10`;
      } else if (edge === 'pennant') {
        points = `0,0 ${W},0 ${W},${H * 0.88} ${W / 2},${H - 4} 0,${H * 0.88}`;
      }

      polygon.setAttribute('points', points);
      polygon.setAttribute('stroke', settings.borderColor);
      polygon.setAttribute('stroke-width', settings.borderWidth);

      if (settings.borderStyle === 'dotted') {
        polygon.setAttribute('stroke-linecap', 'round');
        polygon.setAttribute('stroke-linejoin', 'round');
        const gap = Math.max(5, settings.borderWidth * 2.3);
        polygon.setAttribute('stroke-dasharray', `0.1, ${gap}`);
      } else if (settings.borderStyle === 'dashed') {
        polygon.setAttribute('stroke-linecap', 'butt');
        polygon.setAttribute('stroke-linejoin', 'miter');
        polygon.setAttribute('stroke-dasharray', `${settings.borderWidth * 2.8}, ${settings.borderWidth * 2}`);
      } else {
        // solid or double
        polygon.setAttribute('stroke-linecap', 'round');
        polygon.setAttribute('stroke-linejoin', 'round');
        polygon.removeAttribute('stroke-dasharray');
      }
    }

    // Individual character-level animation builder
    function getDigitSpan(id, char) {
      const prev = prevDigits[id];
      let animClass = "";
      if (prev !== undefined && prev !== char) {
        if (settings.digitAnimation === 'pop') {
          animClass = "digit-pop";
        } else if (settings.digitAnimation === 'slide') {
          animClass = "digit-slide";
        } else if (settings.digitAnimation === 'roll') {
          animClass = "digit-roll";
        }
      }
      prevDigits[id] = char;
      return `<span class="digit ${animClass}" onanimationend="this.classList.remove('digit-pop','digit-slide','digit-roll')">${char}</span>`;
    }

    // Interactive clock ticking using dayjs library
    function tickClock() {
      const now = dayjs();
      
      // 1. Time string generation
      const hFormat = settings.timeFormat.includes('hh') ? 'hh' : 'HH';
      const mFormat = 'mm';
      const hStr = now.format(hFormat);
      const mStr = now.format(mFormat);
      const sStr = settings.showSeconds ? now.format('ss') : '';
      const ampm = settings.timeFormat.includes('A') ? `<span class="sep" style="font-size: 0.4em; vertical-align: middle; margin-left: 6px; letter-spacing: 0;">${now.format('A')}</span>` : '';
      
      const newTimeStr = hStr + ":" + mStr + (settings.showSeconds ? ":" + sStr : "") + ampm;
      const colonClass = settings.colonAnimation;
      const timeElement = document.getElementById('time');

      // Build out individual spans for character digit animations
      let hoursHtml = hStr.split('').map((c, i) => getDigitSpan(`h-${i}`, c)).join('');
      let minutesHtml = mStr.split('').map((c, i) => getDigitSpan(`m-${i}`, c)).join('');
      let secondsHtml = "";
      if (settings.showSeconds) {
        const secSize = settings.secondsStyle === 'superscript' ? 'font-size: 0.55em; vertical-align: super; line-height: normal; margin-left: 4px;' : 'font-size: 0.7em; margin-left: 4px;';
        const secDigits = sStr.split('').map((c, i) => getDigitSpan(`s-${i}`, c)).join('');
        // Seconds separator is turned into a dot (period) as requested
        secondsHtml = `<span class="sec-container" style="${secSize}"><span id="sec-colon" style="color: ${settings.accentColor}; font-weight: 800; margin-right: 1px;">.</span>${secDigits}</span>`;
      }

      // Render hours, minutes, colon and optional small seconds block
      timeElement.innerHTML = `${hoursHtml}<span id="colon" class="${colonClass}">:</span>${minutesHtml}${secondsHtml}${ampm}`;

      // Apply dynamic colors to blinking/pulsating colon
      const colon = document.getElementById('colon');
      if (colon) {
        colon.style.color = settings.accentColor;
      }
      const secColon = document.getElementById('sec-colon');
      if (secColon) {
        secColon.style.color = settings.accentColor;
      }

      // 2. Date Formatting
      const dateStr = now.format(settings.dateFormat);
      document.getElementById('date-display').innerText = dateStr;

      // 3. Day of week capitalization
      let dayStr = now.format('dddd');
      if (settings.dayFormat === 'uppercase') {
        dayStr = dayStr.toUpperCase();
      } else if (settings.dayFormat === 'lowercase') {
        dayStr = dayStr.toLowerCase();
      } else if (settings.dayFormat === 'short') {
        dayStr = now.format('ddd').toUpperCase();
      } else if (settings.dayFormat === 'short-low') {
        dayStr = now.format('ddd').toLowerCase();
      } // capitalize is standard browser case

      const dayDisplay = document.getElementById('day-display');
      dayDisplay.innerText = dayStr;
      dayDisplay.style.color = settings.accentColor;
    }

    // Draggable Clock functionality with adaptive OBS mode / 1920x1080 canvas bounds
    function setupDraggable() {
      const widget = document.getElementById('clock-widget');
      const viewport = document.getElementById('canvas-viewport');
      let isDragging = false;
      let startX, startY;
      let initialLeft, initialTop;

      widget.addEventListener('mousedown', (e) => {
        // Prevent drag on inputs/buttons inside
        if (e.target.closest('button') || e.target.closest('input')) return;
        
        isDragging = true;
        widget.style.cursor = 'grabbing';
        
        const isObsMode = document.body.classList.contains('obs-mode');
        const rect = viewport.getBoundingClientRect();
        const scale = isObsMode ? 1.0 : (rect.width / 1920);

        startX = e.clientX / scale;
        startY = e.clientY / scale;
        
        initialLeft = settings.posX;
        initialTop = settings.posY;
        
        e.preventDefault();
      });

      document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        const isObsMode = document.body.classList.contains('obs-mode');
        const rect = viewport.getBoundingClientRect();
        const scale = isObsMode ? 1.0 : (rect.width / 1920);

        const currentX = e.clientX / scale;
        const currentY = e.clientY / scale;

        const dx = currentX - startX;
        const dy = currentY - startY;

        let newLeft = Math.round(initialLeft + dx);
        let newTop = Math.round(initialTop + dy);

        // Constrain to available canvas/browser bounds dynamically with scaling accounted for
        const maxW = isObsMode ? (viewport.clientWidth || window.innerWidth) : 1920;
        const maxH = isObsMode ? (viewport.clientHeight || window.innerHeight) : 1080;

        const scaleFactor = settings.widgetScale || 1.0;
        const widgetWidth = widget.offsetWidth * scaleFactor;
        const widgetHeight = widget.offsetHeight * scaleFactor;
        
        newLeft = Math.max(0, Math.min(maxW - widgetWidth, newLeft));
        newTop = Math.max(0, Math.min(maxH - widgetHeight, newTop));

        settings.posX = newLeft;
        settings.posY = newTop;
        settings.alignPreset = "custom";

        widget.style.left = newLeft + 'px';
        widget.style.top = newTop + 'px';

        // Update form controls if present
        const inputX = document.getElementById('input-pos-x');
        const inputY = document.getElementById('input-pos-y');
        if (inputX) inputX.value = newLeft;
        if (inputY) inputY.value = newTop;
        
        saveSettingsToHash();
      });

      document.addEventListener('mouseup', () => {
        if (isDragging) {
          isDragging = false;
          widget.style.cursor = 'move';
        }
      });
    }

    // Particle manager for cute aesthetics
    let particleInterval = null;
    function setupParticles() {
      const container = document.getElementById('particles-container');
      container.innerHTML = "";
      
      if (particleInterval) {
        clearInterval(particleInterval);
        particleInterval = null;
      }

      if (settings.floatingParticles === 'none') return;

      const particlePool = {
        sparkles: ["✨", "✦", "✧", "⋆"],
        hearts: ["💖", "💝", "🌸", "💕", "♡", "♥"],
        sakura: ["🌸", "💮", "✿", "❀"],
        stars: ["⭐️", "⭐", "🌟", "✨"],
        mixed: ["✨", "💖", "🌸", "⭐️", "🧸", "🎀", "🍡", "🍡", "🍼"]
      };

      const pool = particlePool[settings.floatingParticles] || [];
      if (pool.length === 0) return;

      // Spawner interval
      particleInterval = setInterval(() => {
        const char = pool[Math.floor(Math.random() * pool.length)];
        const particle = document.createElement('span');
        particle.className = 'particle';
        particle.innerText = char;
        
        // Random horizontal spawn position
        particle.style.left = `${Math.random() * 90 + 5}%`;
        
        // Random drift speed & size
        const duration = Math.random() * 2 + 2; // 2s - 4s
        particle.style.animationDuration = `${duration}s`;
        
        const scale = Math.random() * 0.4 + 0.8; // 0.8 - 1.2
        particle.style.fontSize = `${14 * scale}px`;

        container.appendChild(particle);

        // Remove particle after float finishes
        setTimeout(() => {
          particle.remove();
        }, duration * 1000);
      }, 700);
    }

    // Set layout preset placement positions
    function setAlignPreset(preset) {
      settings.alignPreset = preset;
      const widget = document.getElementById('clock-widget');
      const w = settings.widgetWidth || widget.offsetWidth || 200;
      const h = widget.offsetHeight || 220;

      if (preset === 'top-center') {
        settings.posX = Math.round((1920 - w) / 2);
        settings.posY = 50;
      } else if (preset === 'top-left') {
        settings.posX = 50;
        settings.posY = 50;
      } else if (preset === 'top-right') {
        settings.posX = 1920 - w - 50;
        settings.posY = 50;
      } else if (preset === 'bottom-left') {
        settings.posX = 50;
        settings.posY = 1080 - h - 50;
      } else if (preset === 'bottom-right') {
        settings.posX = 1920 - w - 50;
        settings.posY = 1080 - h - 50;
      } else if (preset === 'center') {
        settings.posX = Math.round((1920 - w) / 2);
        settings.posY = Math.round((1080 - h) / 2);
      }

      document.getElementById('input-pos-x').value = settings.posX;
      document.getElementById('input-pos-y').value = settings.posY;
      
      applySettings();
      saveSettingsToHash();
    }

    // Load presets
    function loadPreset(key) {
      const activePreset = presets[key];
      if (!activePreset) return;

      // Update settings but preserve positions
      const posX = settings.posX;
      const posY = settings.posY;
      const alignPreset = settings.alignPreset;

      settings = { ...settings, ...activePreset, posX, posY, alignPreset };
      
      // Update sidebar state
      document.querySelectorAll('.preset-btn').forEach(btn => {
        btn.classList.remove('active');
      });
      const targetBtn = document.querySelector(`.presets-grid button[onclick*="${key}"]`);
      if (targetBtn) {
        targetBtn.classList.add('active');
      }

      populateInputs();
      applySettings();
      saveSettingsToHash();
      showToast(`Loaded ${targetBtn ? targetBtn.innerText : 'preset'} theme! 🌸`);
    }

    // Reset settings to default clock01.html reference
    function resetToRef() {
      settings = {
        topText1: "Live",
        topText2: "English",
        topSub: "(Sub)",
        fontFamily: "'M PLUS Rounded 1c', sans-serif",
        timeFontSize: 65,
        headerFontSize: 22,
        dateFontSize: 30,
        letterSpacing: -1,
        widgetScale: 1.0,
        widgetWidth: 200,
        textColor: "#4E1E00",
        accentColor: "#FF1F78",
        bgColor: "#FFFDF5",
        bgOpacity: 100,
        borderColor: "#4E1E00",
        borderStyle: "dotted",
        borderWidth: 5,
        borderRadius: 10,
        innerBorderStyle: "dotted",
        innerBorderColor: "#4E1E00",
        innerBorderWidth: 5,
        widgetEdgeStyle: "normal",
        shadowStyle: "none",
        shadowColor: "#FF85A2",
        showSeconds: false,
        secondsStyle: "superscript",
        glowEffect: "none",
        dateFormat: "MM/DD",
        dayFormat: "uppercase",
        timeFormat: "HH:mm",
        colonAnimation: "anim-blink",
        floatingParticles: "none",
        digitAnimation: "pop",
        posX: 860,
        posY: 50,
        alignPreset: "top-center"
      };
      
      populateInputs();
      applySettings();
      saveSettingsToHash();
      showToast("Reset to default reference values! 🔄");
    }

    // Change canvas backgrounds to test chroma-key or streaming placement
    function changeCanvasBg(mode) {
      const container = document.getElementById('canvas-container');
      container.className = ""; // clear
      
      if (mode === 'transparent') {
        container.classList.add('bg-obs-transparent');
      } else if (mode === 'greenscreen') {
        container.classList.add('bg-obs-greenscreen');
      }
    }

    // Toggle full screen layout mode for pure OBS rendering
    function toggleObsMode(isObs) {
      if (isObs) {
        document.body.classList.add('obs-mode');
        // Let the viewport fill 100% of browser window
        document.getElementById('canvas-viewport').style.transform = 'none';
        showToast("OBS Fullscreen. Press 'o' key to show options!");
      } else {
        document.body.classList.remove('obs-mode');
        resizeCanvas();
      }
    }

    // Open share modal
    function openShareModal() {
      const modal = document.getElementById('share-modal-backdrop');
      const urlBox = document.getElementById('obs-url-box');
      
      // Build pure state sharing URL
      const shareUrl = `${window.location.origin}${window.location.pathname}${window.location.hash}`;
      urlBox.innerText = shareUrl;
      
      modal.classList.add('active');
    }

    // Close share modal
    function closeShareModal() {
      const modal = document.getElementById('share-modal-backdrop');
      modal.classList.remove('active');
    }

    // Copy URL helper
    function copyObsUrl() {
      const urlBox = document.getElementById('obs-url-box');
      navigator.clipboard.writeText(urlBox.innerText).then(() => {
        showToast("OBS Setup Link copied! 📋🌸");
        closeShareModal();
      }).catch(err => {
        showToast("Error copying link. Please manually highlight and copy.");
      });
    }

    // Download Settings as JSON file backup
    function downloadSettings() {
      try {
        const jsonString = JSON.stringify(settings, null, 2);
        const blob = new Blob([jsonString], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `tokiberry_obs_settings.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast("Settings file downloaded! 💾🌸");
      } catch (e) {
        console.error(e);
        showToast("Error downloading settings backup.");
      }
    }

    // Import Settings from a JSON file backup
    function importSettings(event) {
      const file = event.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const parsed = JSON.parse(e.target.result);
          if (parsed && typeof parsed === 'object') {
            // Apply safety compatibility checks
            if (parsed.headerFontSize === undefined) {
              parsed.headerFontSize = parsed.labelsFontSize !== undefined ? parsed.labelsFontSize : 22;
            }
            if (parsed.dateFontSize === undefined) {
              parsed.dateFontSize = parsed.labelsFontSize !== undefined ? parsed.labelsFontSize : 30;
            }
            if (parsed.innerBorderStyle === undefined) {
              parsed.innerBorderStyle = parsed.borderStyle || "dotted";
              parsed.innerBorderColor = parsed.borderColor || "#4E1E00";
              parsed.innerBorderWidth = parsed.borderWidth !== undefined ? parsed.borderWidth : 5;
            }
            if (parsed.widgetEdgeStyle === undefined) {
              parsed.widgetEdgeStyle = "normal";
            }
            if (parsed.shadowStyle === undefined) {
              parsed.shadowStyle = "none";
            }
            if (parsed.shadowColor === undefined) {
              parsed.shadowColor = parsed.accentColor || "#FF85A2";
            }
            if (parsed.showSeconds === undefined) {
              parsed.showSeconds = false;
            }
            if (parsed.secondsStyle === undefined) {
              parsed.secondsStyle = "superscript";
            }
            if (parsed.widgetWidth === undefined) {
              parsed.widgetWidth = 200;
            }

            // Merge parsed configuration
            settings = { ...settings, ...parsed };

            // Reset file picker value
            event.target.value = "";

            // Populate settings inside sidebar & preview
            populateInputs();
            applySettings();
            saveSettingsToHash();
            showToast("Settings imported successfully! 📂🌸");
            closeShareModal();
          } else {
            showToast("Invalid settings format.");
          }
        } catch (err) {
          console.error(err);
          showToast("Failed to parse file.");
        }
      };
      reader.readAsText(file);
    }

    // Toast helper
    function showToast(msg) {
      const toast = document.getElementById('toast');
      toast.innerText = msg;
      toast.classList.add('active');
      setTimeout(() => {
        toast.classList.remove('active');
      }, 3000);
    }

    // Serialize settings to Base64/Hash
    function saveSettingsToHash() {
      try {
        const stateStr = JSON.stringify(settings);
        const encoded = btoa(unescape(encodeURIComponent(stateStr)));
        window.history.replaceState(null, null, "#" + encoded);
      } catch (e) {
        console.error("Failed to serialize state to hash", e);
      }
    }

    // De-serialize settings from Hash
    function loadSettingsFromHash() {
      const hash = window.location.hash;
      if (!hash || hash.length < 3) return;

      try {
        const cleanHash = hash.substring(1);
        const decoded = decodeURIComponent(escape(atob(cleanHash)));
        const parsed = JSON.parse(decoded);
        
        // Backward compatibility check for old format and legacy labelsFontSize
        if (parsed) {
          if (parsed.headerFontSize === undefined) {
            parsed.headerFontSize = parsed.labelsFontSize !== undefined ? parsed.labelsFontSize : 22;
          }
          if (parsed.dateFontSize === undefined) {
            parsed.dateFontSize = parsed.labelsFontSize !== undefined ? parsed.labelsFontSize : 30;
          }
          if (parsed.innerBorderStyle === undefined) {
            parsed.innerBorderStyle = parsed.borderStyle || "dotted";
            parsed.innerBorderColor = parsed.borderColor || "#4E1E00";
            parsed.innerBorderWidth = parsed.borderWidth !== undefined ? parsed.borderWidth : 5;
          }
          if (parsed.widgetEdgeStyle === undefined) {
            parsed.widgetEdgeStyle = "normal";
          }
          if (parsed.shadowStyle === undefined) {
            parsed.shadowStyle = "none";
          }
          if (parsed.shadowColor === undefined) {
            parsed.shadowColor = parsed.accentColor || "#FF85A2";
          }
          if (parsed.showSeconds === undefined) {
            parsed.showSeconds = false;
          }
          if (parsed.secondsStyle === undefined) {
            parsed.secondsStyle = "superscript";
          }
          if (parsed.widgetWidth === undefined) {
            parsed.widgetWidth = 200;
          }
        }
        
        // Merge with safety fallback
        settings = { ...settings, ...parsed };

        // Check if launching directly into fullscreen OBS mode from a URL trigger
        const params = new URLSearchParams(window.location.search);
        if (params.get('obs') === 'true' || params.get('mode') === 'obs') {
          toggleObsMode(true);
        }
      } catch (e) {
        console.error("Failed to parse settings hash", e);
      }
    }
