import 'styled-components';

declare module 'styled-components' {
  export interface DefaultTheme {
    palette: {
      primary: string;
      background: string;
      surface: string;
      text: string;
      border: string;
    };
  }
}