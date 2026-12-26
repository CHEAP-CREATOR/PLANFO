window.cutsceneWorlds = {
  ringedWorlds: new Set(['Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Haumea']),
  moonSystems: {
    Earth: [{ name: 'Moon', appearance: 'lunar' }],
    Mars: [{ name: 'Phobos', appearance: 'phobos' }, { name: 'Deimos', appearance: 'deimos' }],
    Jupiter: [
      { name: 'Io', appearance: 'io' },
      { name: 'Europa', appearance: 'europa' },
      { name: 'Ganymede', appearance: 'ganymede' },
      { name: 'Callisto', appearance: 'callisto' }
    ],
    Saturn: [
      { name: 'Titan', appearance: 'titan' },
      { name: 'Enceladus', appearance: 'enceladus' },
      { name: 'Rhea', appearance: 'rhea' },
      { name: 'Mimas', appearance: 'mimas' }
    ],
    Uranus: [{ name: 'Titania', appearance: 'titania' }, { name: 'Oberon', appearance: 'oberon' }],
    Neptune: [{ name: 'Triton', appearance: 'triton' }],
    Pluto: [{ name: 'Charon', appearance: 'charon' }],
    Haumea: [{ name: 'Hiʻiaka', appearance: 'haumea-moon' }, { name: 'Namaka', appearance: 'haumea-moon' }],
    Makemake: [{ name: 'MK 2', appearance: 'makemake-moon' }],
    Eris: [{ name: 'Dysnomia', appearance: 'dysnomia' }]
  },
  appendMoons(world, worldName) {
    const moons = this.moonSystems[worldName];
    if (!moons) return;

    const moonSystem = document.createElement('div');
    moonSystem.className = 'cutscene-moon-system';
    moonSystem.setAttribute('aria-hidden', 'true');

    moons.forEach((moon, index) => {
      const orbit = document.createElement('span');
      orbit.className = 'cutscene-moon-orbit';
      orbit.style.setProperty('--orbit-size', `${145 + index * 24}%`);
      orbit.style.setProperty('--orbit-duration', `${5 + index * 1.4}s`);
      orbit.style.setProperty('--orbit-delay', `${index * -0.7}s`);

      const body = document.createElement('span');
      body.className = `cutscene-moon moon-${moon.appearance}`;
      body.dataset.moon = moon.name;
      orbit.append(body);
      moonSystem.append(orbit);
    });

    world.append(moonSystem);
  }
};
