import { defaultTheme, type ThemeName, themeCssVariables, themeNames, themes } from '@cairn/ui';
import { useEffect, useState } from 'react';
import type { AppInfo } from '../../shared/api';
import { strings } from './strings';

function applyTheme(theme: ThemeName): void {
  const root = document.documentElement;
  root.dataset.theme = theme;
  for (const [name, value] of Object.entries(themeCssVariables(theme, 'fieldfare'))) {
    root.style.setProperty(name, value);
  }
}

export function App() {
  const [theme, setTheme] = useState<ThemeName>(defaultTheme);
  const [info, setInfo] = useState<AppInfo | null>(null);

  useEffect(() => applyTheme(theme), [theme]);

  useEffect(() => {
    void window.cairn.app.info().then(setInfo);
  }, []);

  return (
    <main className="app">
      <h1>{strings.appName}</h1>
      <p className="secondary">{strings.tagline}</p>
      <div className="panel">
        <p>{strings.emptyState}</p>
        {info && <p className="secondary">{strings.versionLabel(info.version)}</p>}
        <label>
          {strings.themeLabel}
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value as ThemeName)}
            aria-describedby="theme-hint"
          >
            {themeNames.map((name) => (
              <option key={name} value={name}>
                {themes[name].label}
              </option>
            ))}
          </select>
        </label>
        <p id="theme-hint" className="secondary">
          {themes[theme].bestFor}
        </p>
      </div>
    </main>
  );
}
