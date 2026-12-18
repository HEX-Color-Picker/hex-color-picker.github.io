import type { Dict } from './dict/en';
import en from './dict/en';
import es from './dict/es';
import pt from './dict/pt';
import fr from './dict/fr';
import de from './dict/de';
import it from './dict/it';
import pl from './dict/pl';
import tr from './dict/tr';
import ru from './dict/ru';
import uk from './dict/uk';
import id from './dict/id';
import hi from './dict/hi';
import ar from './dict/ar';
import zh from './dict/zh';
import ja from './dict/ja';
import ko from './dict/ko';
import { localePath, type LocaleCode } from './locales';

export const dicts: Record<LocaleCode, Dict> = { en, es, pt, fr, de, it, pl, tr, ru, uk, id, hi, ar, zh, ja, ko };
export const fill = (s: string, x: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (_, k) => String(x[k] ?? ''));
export * from './locales';
export type { Dict };

import type { WinDict } from './win/en';
import wen from './win/en';
import wes from './win/es';
import wpt from './win/pt';
import wfr from './win/fr';
import wde from './win/de';
import wit from './win/it';
import wpl from './win/pl';
import wtr from './win/tr';
import wru from './win/ru';
import wuk from './win/uk';
import wid from './win/id';
import whi from './win/hi';
import war from './win/ar';
import wzh from './win/zh';
import wja from './win/ja';
import wko from './win/ko';

export const winDicts: Record<LocaleCode, WinDict> = {
  en: wen, es: wes, pt: wpt, fr: wfr, de: wde, it: wit, pl: wpl, tr: wtr,
  ru: wru, uk: wuk, id: wid, hi: whi, ar: war, zh: wzh, ja: wja, ko: wko,
};
export const WINDOWS_DOWNLOAD = 'https://github.com/HEX-Color-Picker/hex-color-picker-windows/releases/latest';
export const WINDOWS_REPO = 'https://github.com/HEX-Color-Picker/hex-color-picker-windows';
export const windowsPath = (code: LocaleCode) => `${localePath(code)}windows/`;
export const SITE_REPO = 'https://github.com/HEX-Color-Picker/hex-color-picker.github.io';
