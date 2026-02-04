// Type declarations for importing styles and assets in TypeScript
// Add additional declarations if you import other asset types (images, fonts, etc.).

declare module "*.css";
declare module "*.scss";
declare module "*.module.css";
declare module "*.module.scss";

declare module "*.svg" {
  import * as React from "react";
  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

declare module "*.png";
declare module "*.jpg";
declare module "*.jpeg";
declare module "*.gif";
