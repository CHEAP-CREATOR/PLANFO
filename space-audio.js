(() => {
  const toggle = document.getElementById('spaceAudioToggle');
  const label = document.getElementById('spaceAudioLabel');
  const status = document.getElementById('spaceAudioStatus');
  if (!toggle || !label || !status) return;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const preferenceKey = 'planet-space-audio';
  let audioContext = null;
  let masterGain = null;
  let ambientSound = null;
  let enabled = false;

  function updateControl(isEnabled, message) {
    enabled = isEnabled;
    toggle.setAttribute('aria-pressed', String(isEnabled));
    toggle.setAttribute('aria-label', `${isEnabled ? 'Disable' : 'Enable'} synthesized space audio`);
    label.textContent = `Space audio ${isEnabled ? 'on' : 'off'}`;
    status.textContent = message;
  }

  function readPreference() {
    try {
      return { enabled: window.localStorage.getItem(preferenceKey) === 'on', error: null };
    } catch (error) {
      return { enabled: false, error };
    }
  }

  function savePreference(isEnabled) {
    try {
      window.localStorage.setItem(preferenceKey, isEnabled ? 'on' : 'off');
      return null;
    } catch (error) {
      return error;
    }
  }

  function getAudioContext() {
    if (!AudioContext) throw new Error('Web Audio is not supported in this browser.');
    if (!audioContext) {
      audioContext = new AudioContext();
      masterGain = audioContext.createGain();
      masterGain.gain.value = 0.42;
      masterGain.connect(audioContext.destination);
    }
    return audioContext;
  }

  function createAmbientSound() {
    const now = audioContext.currentTime;
    const output = audioContext.createGain();
    const filter = audioContext.createBiquadFilter();
    const fundamental = audioContext.createOscillator();
    const overtone = audioContext.createOscillator();
    const modulation = audioContext.createOscillator();
    const modulationGain = audioContext.createGain();

    output.gain.setValueAtTime(0, now);
    output.gain.linearRampToValueAtTime(0.13, now + 1.8);
    filter.type = 'lowpass';
    filter.frequency.value = 190;
    fundamental.type = 'sine';
    fundamental.frequency.value = 49;
    overtone.type = 'sine';
    overtone.frequency.value = 73.4;
    modulation.type = 'sine';
    modulation.frequency.value = 0.08;
    modulationGain.gain.value = 0.035;

    fundamental.connect(filter);
    overtone.connect(filter);
    filter.connect(output);
    output.connect(masterGain);
    modulation.connect(modulationGain);
    modulationGain.connect(output.gain);
    fundamental.start(now);
    overtone.start(now);
    modulation.start(now);
    ambientSound = { output, oscillators: [fundamental, overtone, modulation] };
  }

  function stopAmbientSound() {
    if (!ambientSound || !audioContext) return;
    const sound = ambientSound;
    ambientSound = null;
    const stopAt = audioContext.currentTime + 0.45;
    sound.output.gain.cancelScheduledValues(audioContext.currentTime);
    sound.output.gain.setTargetAtTime(0, audioContext.currentTime, 0.08);
    sound.oscillators.forEach((oscillator) => oscillator.stop(stopAt));
  }

  function reportAudioError(error) {
    stopAmbientSound();
    const preferenceError = savePreference(false);
    updateControl(
      false,
      `Audio could not start: ${error.message}${preferenceError ? ` Preference could not be saved: ${preferenceError.message}` : ''}`
    );
    if (masterGain && audioContext) {
      masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.04);
    }
  }

  function enableAudio(preferenceError = null) {
    try {
      const context = getAudioContext();
      context.resume().then(() => {
        if (!enabled) return;
        masterGain.gain.setTargetAtTime(0.42, context.currentTime, 0.06);
        if (!ambientSound) createAmbientSound();
        status.textContent = `Synthetic ambience and travel effects are on.${preferenceError ? ` Audio preference could not be saved: ${preferenceError.message}` : ''}`;
      }).catch(reportAudioError);
    } catch (error) {
      reportAudioError(error);
    }
  }

  function playTravelSound(direction) {
    if (!enabled) return;

    try {
      const context = getAudioContext();
      context.resume().then(() => {
        if (!enabled) return;
        const now = context.currentTime;
        const duration = 1.65;
        const filter = context.createBiquadFilter();
        const noiseGain = context.createGain();
        const noise = context.createBufferSource();
        const tone = context.createOscillator();
        const toneGain = context.createGain();
        const noiseBuffer = context.createBuffer(1, Math.floor(context.sampleRate * duration), context.sampleRate);
        const noiseData = noiseBuffer.getChannelData(0);

        for (let index = 0; index < noiseData.length; index += 1) {
          const fade = 1 - index / noiseData.length;
          noiseData[index] = (Math.random() * 2 - 1) * Math.pow(fade, 0.65);
        }

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(direction === 'return' ? 3200 : 240, now);
        filter.frequency.exponentialRampToValueAtTime(direction === 'return' ? 240 : 3200, now + 1.2);
        noiseGain.gain.setValueAtTime(0.0001, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.19, now + 0.22);
        noiseGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
        tone.type = 'sine';
        tone.frequency.setValueAtTime(direction === 'return' ? 190 : 48, now);
        tone.frequency.exponentialRampToValueAtTime(direction === 'return' ? 48 : 190, now + 1.15);
        toneGain.gain.setValueAtTime(0.0001, now);
        toneGain.gain.exponentialRampToValueAtTime(0.08, now + 0.26);
        toneGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        noise.buffer = noiseBuffer;
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(masterGain);
        tone.connect(toneGain);
        toneGain.connect(masterGain);
        noise.start(now);
        noise.stop(now + duration);
        tone.start(now);
        tone.stop(now + duration);
      }).catch(reportAudioError);
    } catch (error) {
      reportAudioError(error);
    }
  }

  toggle.addEventListener('click', () => {
    if (enabled) {
      stopAmbientSound();
      if (masterGain && audioContext) {
        masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.04);
      }
      updateControl(false, 'Space audio is off.');
      const preferenceError = savePreference(false);
      if (preferenceError) {
        status.textContent = `Space audio is off, but the preference could not be saved: ${preferenceError.message}`;
      }
      return;
    }

    updateControl(true, 'Starting synthetic space ambience.');
    const preferenceError = savePreference(true);
    if (preferenceError) {
      status.textContent = `Starting synthetic space ambience. Preference could not be saved: ${preferenceError.message}`;
    }
    enableAudio(preferenceError);
  });

  const preference = readPreference();
  enabled = preference.enabled;
  updateControl(
    enabled,
    preference.error
      ? `Audio preference could not be read: ${preference.error.message}`
      : enabled
        ? 'Audio is enabled and will start after your next interaction.'
        : 'Sound is off.'
  );
  if (enabled) {
    document.addEventListener('pointerdown', () => {
      if (enabled && !ambientSound) enableAudio();
    }, { once: true });
    document.addEventListener('keydown', () => {
      if (enabled && !ambientSound) enableAudio();
    }, { once: true });
  }

  window.SpaceAudio = { playTravel: playTravelSound };
})();
