import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LS } from 'src/configs/constance';
import { AppReferenceId, LanguageType, ThemeMode } from 'src/global';
import LocalStorage from 'src/services';

export interface ConfigSliceType {
  themeMode: ThemeMode;
  themeLabel: string;
  language: LanguageType;
  referenceId: AppReferenceId | undefined;
}

const initialState: ConfigSliceType = {
  themeMode: 'dark',
  themeLabel: 'themeMode.dark',
  language: 'en',
  referenceId: undefined,
};

const configSlice = createSlice({
  name: 'configSlice',
  initialState: initialState,
  reducers: {
    initLocalStorage: (
      state: ConfigSliceType,
      actions: PayloadAction<Partial<{ themeMode: ThemeMode; language: LanguageType }>>
    ) => {
      const { themeMode, language } = actions.payload;
      if (themeMode) state.themeMode = themeMode;
      state.themeLabel = `themeMode.${state.themeMode}`;
      if (language) state.language = language;
      document.documentElement.setAttribute('data-theme', state.themeMode);
    },
    switchTheme: (
      state: ConfigSliceType,
      actions: PayloadAction<{ themeMode: ThemeMode } | undefined>
    ) => {
      if (actions.payload) {
        const { themeMode } = actions.payload;
        state.themeMode = themeMode;
        LocalStorage.set(LS.THEME, themeMode);
      } else {
        const newTheme = state.themeMode == 'light' ? 'dark' : 'light';
        state.themeMode = newTheme;
        LocalStorage.set(LS.THEME, newTheme);
      }
      state.themeLabel = `themeMode.${state.themeMode}`;
      document.documentElement.setAttribute('data-theme', state.themeMode);
    },
    setLanguage: (state: ConfigSliceType, actions: PayloadAction<LanguageType>) => {
      state.language = actions.payload;
      localStorage.setItem(LS.LANGUAGE, actions.payload);
    },
    setReferenceId: (state: ConfigSliceType, action: PayloadAction<AppReferenceId | undefined>) => {
      state.referenceId = action.payload;
    },
  },
});

export default configSlice.reducer;
export const { initLocalStorage, switchTheme, setLanguage, setReferenceId } = configSlice.actions;
