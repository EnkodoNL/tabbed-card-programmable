import {
  LovelaceCard,
  LovelaceCardConfig,
  LovelaceCardEditor,
} from "custom-card-helpers";

declare global {
  interface HTMLElementTagNameMap {
    "tabbed-card-editor": LovelaceCardEditor;
    "hui-error-card": LovelaceCard;
  }

  interface HTMLInputElement {
    configValue?: string;
  }

  interface Window {
    jsyaml?: {
      load: (yaml: string) => any;
      dump: (obj: any) => string;
    };
  }
}

export interface TabbedCardConfig extends LovelaceCardConfig {
  type: string;
  options?: {
    defaultTabIndex?: string | number | undefined;
    [key: string]: any;
  };
  styles?: {
    [key: string]: string;
  };
  attributes?: {
    [key: string]: any;
  };
  tabs: TabConfig[];
}

export interface TabConfig {
  styles?: {
    [key: string]: string;
  };
  attributes?: {
    label?: string;
    icon?: string;
    stacked?: boolean;
    hide?: boolean | string;
    disable?: boolean | string;
    [key: string]: any;
  };
  card: LovelaceCardConfig;
  // Runtime state, resolved from attributes (incl. Jinja templates) in _createTabs
  processedLabel?: string;
  hideTab?: boolean;
  disableTab?: boolean;
}
