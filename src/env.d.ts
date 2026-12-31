/// <reference path="../.astro/types.d.ts" />

declare namespace astroHTML.JSX {
  interface InputHTMLAttributes {
    webkitdirectory?: boolean | string;
    directory?: boolean | string;
  }
}