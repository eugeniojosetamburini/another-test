import { Theme } from './settings/types';
import { Variation2ConversionClassic } from './components/generated/Variation2ConversionClassic';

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
      <Variation2ConversionClassic />
    </>
  ); // %EXPORT_STATEMENT%
}

export default App;
