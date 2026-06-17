import { Theme } from './settings/types';
import { Variation3DarkEditorial } from './components/generated/Variation3DarkEditorial';

let theme: Theme = 'light';

function App() {
  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  return (
    <>
      <Variation3DarkEditorial />
    </>);
  // %EXPORT_STATEMENT%
}

export default App;