import { LitElement, html, PropertyValueMap, nothing } from "lit";
import { customElement, state, property } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import { ifDefined } from "lit/directives/if-defined.js";
import {
  HomeAssistant,
  LovelaceCard,
  LovelaceCardConfig,
  LovelaceCardEditor,
} from "custom-card-helpers";
import { TabbedCardConfig, TabConfig } from "./types";
import "./registry-patch.ts";
import "./tabbed-card-editor";
import "@material/web/tabs/tabs.js";
import "@material/web/tabs/primary-tab.js";
import "@material/web/icon/icon.js";

// Types are now imported from types.ts

@customElement("tabbed-card-programmable")
export class TabbedCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property() protected selectedTabIndex = 0;
  @property() private _helpers: any;

  @state() private _config!: TabbedCardConfig;
  @state() private _tabs!: TabConfig[];
  @property() protected _styles = {
    "--md-sys-color-primary": "var(--primary-text-color)",
    "--md-sys-color-on-surface-variant":
      "rgba(var(--rgb-primary-text-color), 0.6)",
    "--md-primary-tab-container-color": "transparent",
    "--md-primary-tab-label-text-font": "var(--app-font-family)",
    "--md-primary-tab-active-indicator-color": "var(--primary-text-color)",
    "--md-primary-tab-icon-color": "rgba(var(--rgb-primary-text-color), 0.6)",
    "--md-primary-tab-active-focus-icon-color": "var(--primary-text-color)",
    "--md-primary-tab-active-focus-label-text-color":
      "var(--primary-text-color)",
    "--md-primary-tab-label-text-size": "var(--ha-font-size-m)",
    "--md-divider-color": "var(--divider-color, #cac4d0)",
    "--md-divider-thickness": "1px",
  };

  private async loadCardHelpers() {
    this._helpers = await (window as any).loadCardHelpers();
  }

  static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement("tabbed-card-editor");
  }

  static getStubConfig() {
    return {
      options: {},
      tabs: [
        {
          card: { type: "entity", entity: "sun.sun" },
          attributes: { label: "Sun" },
        },
      ],
    };
  }

  public setConfig(config: TabbedCardConfig) {
    if (!config) {
      throw new Error("No configuration.");
    }

    this._config = config;

    this._styles = {
      ...this._styles,
      ...this._config.styles,
    };

    this.loadCardHelpers();
  }

  protected willUpdate(
    _changedProperties: PropertyValueMap<any> | Map<PropertyKey, unknown>,
  ): void {
    if (_changedProperties.has("_helpers")) {
      this._createTabs(this._config);
    }
    if (_changedProperties.has("hass") && this._tabs?.length) {
      this._tabs.forEach((tab) => (tab.card.hass = this.hass));
    }
  }

  async _createTabs(config: TabbedCardConfig) {
    const template = config?.options?.defaultTabIndex;
    if (typeof template === "undefined") {
      this.selectedTabIndex = 0;
    } else if (typeof template === "string") {
      const result = await this._renderTemplateOr(
        template || "0",
        "0",
        "defaultTabIndex",
      );
      // Try to parse the result as a number, if it fails, default to 0 (first tab)
      this.selectedTabIndex = parseInt(result) || 0;
    } else {
      this.selectedTabIndex = isFinite(template) ? template : 0;
    }

    const tabs = await Promise.all(
      config.tabs.map(async (tab): Promise<TabConfig> => {
        // Check if tab should be hidden
        let hideTab = false;
        if (tab.attributes?.hide !== undefined) {
          if (typeof tab.attributes.hide === "string") {
            // Check if it's a simple "true" or "false" string
            if (tab.attributes.hide.toLowerCase() === "true") {
              hideTab = true;
            } else if (tab.attributes.hide.toLowerCase() === "false") {
              hideTab = false;
            } else if (
              tab.attributes.hide.includes("{%") ||
              tab.attributes.hide.includes("{{")
            ) {
              // It's a Jinja template, evaluate it
              const hideResult = await this._renderTemplateOr(
                tab.attributes.hide,
                "false",
                "hide",
              );
              hideTab = hideResult.toLowerCase() === "true";
            } else {
              // Some other string, treat as false
              hideTab = false;
            }
          } else {
            hideTab = !!tab.attributes.hide;
          }
        }

        // Check if tab should be disabled
        let disableTab = false;
        if (tab.attributes?.disable !== undefined) {
          if (typeof tab.attributes.disable === "string") {
            // Check if it's a simple "true" or "false" string
            if (tab.attributes.disable.toLowerCase() === "true") {
              disableTab = true;
            } else if (tab.attributes.disable.toLowerCase() === "false") {
              disableTab = false;
            } else if (
              tab.attributes.disable.includes("{%") ||
              tab.attributes.disable.includes("{{")
            ) {
              // It's a Jinja template, evaluate it
              const disableResult = await this._renderTemplateOr(
                tab.attributes.disable,
                "false",
                "disable",
              );
              disableTab = disableResult.toLowerCase() === "true";
            } else {
              // Some other string, treat as false
              disableTab = false;
            }
          } else {
            disableTab = !!tab.attributes.disable;
          }
        }

        // Process label if it's a Jinja template
        let processedLabel = tab?.attributes?.label || "";
        if (
          typeof processedLabel === "string" &&
          (processedLabel.includes("{%") || processedLabel.includes("{{"))
        ) {
          // On error the raw template text stays as the label
          processedLabel = await this._renderTemplateOr(
            processedLabel,
            processedLabel,
            "label",
          );
        }

        // Create tab (even if hidden)
        return {
          styles: tab?.styles,
          attributes: tab?.attributes,
          card: await this._createCard(tab.card),
          processedLabel: processedLabel,
          hideTab,
          disableTab,
        };
      }),
    );

    // Hide/disable/label state lives on each tab object. Promise.all keeps
    // config order, so it cannot drift out of sync with the tab index the way
    // arrays pushed to from inside the async callbacks did.
    this._tabs = tabs;

    // If the selected tab is hidden, find the first visible tab
    if (tabs[this.selectedTabIndex]?.hideTab) {
      const visibleTabIndex = tabs.findIndex((tab) => !tab.hideTab);
      if (visibleTabIndex >= 0) {
        this.selectedTabIndex = visibleTabIndex;
      }
    }

    // If the selected tab is disabled, find the first non-disabled and visible tab
    if (tabs[this.selectedTabIndex]?.disableTab) {
      const selectableTabIndex = tabs.findIndex(
        (tab) => !tab.hideTab && !tab.disableTab,
      );
      if (selectableTabIndex >= 0) {
        this.selectedTabIndex = selectableTabIndex;
      }
    }
  }

  async _createCard(cardConfig: LovelaceCardConfig) {
    const cardElement = await this._helpers.createCardElement(cardConfig);

    cardElement.hass = this.hass;

    cardElement.addEventListener(
      "ll-rebuild",
      (ev: Event) => {
        ev.stopPropagation();
        this._rebuildCard(cardElement, cardConfig);
      },
      { once: true },
    );

    return cardElement;
  }

  async _rebuildCard(
    cardElement: LovelaceCard,
    cardConfig: LovelaceCardConfig,
  ) {
    const newCardElement = await this._helpers.createCardElement(cardConfig);

    cardElement.replaceWith(newCardElement);

    // TODO: figure out a way to update the tabs array with the rebuilt card
    // this._tabs.splice(this._tabs.indexOf(cardElement), 1, newCardElement);
  }

  /**
   * Renders a template once. render_template is a subscription that keeps
   * pushing re-renders, so it is closed after the first result. The first
   * result can arrive before subscribeMessage resolves with the unsubscribe
   * function, hence the `done` flag.
   *
   * Rejects on a syntax error (HA answers the subscribe with an error) and on
   * a render error. The latter needs report_errors (HA 2023.9+): without it HA
   * sends nothing, which would leave both the promise and the subscription open.
   */
  async evaluateJinjaTemplate(
    hass: HomeAssistant,
    template: string,
  ): Promise<string> {
    return new Promise((resolve, reject) => {
      let done = false;
      let unsubscribe: (() => Promise<void>) | undefined;

      const close = () => {
        // Failure to unsubscribe (e.g. connection already gone) is not actionable
        unsubscribe?.().catch(() => undefined);
      };

      hass.connection
        .subscribeMessage(
          (
            msg:
              | { result: string | Record<string, unknown> }
              | { error: string; level: "ERROR" | "WARNING" },
          ) => {
            if (done) return;
            if ("error" in msg) {
              // WARNING (e.g. undefined variable): rendering goes on, a result follows
              if (msg.level !== "ERROR") return;
              done = true;
              reject(new Error(msg.error));
              close();
              return;
            }
            done = true;
            resolve(String(msg.result));
            close();
          },
          {
            type: "render_template",
            template: template,
            report_errors: true,
          },
        )
        .then((unsub: () => Promise<void>) => {
          unsubscribe = unsub;
          if (done) close();
        })
        .catch(reject);
    });
  }

  /**
   * One broken template must not take the whole card down: log it and carry on
   * with the fallback (the value the option has when it is not set).
   */
  private async _renderTemplateOr(
    template: string,
    fallback: string,
    option: string,
  ): Promise<string> {
    try {
      return await this.evaluateJinjaTemplate(this.hass, template);
    } catch (error) {
      console.error(
        `[tabbed-card-programmable] Error evaluating ${option} template, using "${fallback}": ${error}`,
      );
      return fallback;
    }
  }

  private _onTabChange(ev: Event) {
    const mdTabs = ev.target as any;
    const newVisibleIndex = mdTabs.activeTabIndex;

    // Convert visible index to original index
    const visibleTabs = this._tabs
      .map((tab, index) => ({ tab, index }))
      .filter(({ tab }) => !tab.hideTab);

    const newOriginalIndex = visibleTabs[newVisibleIndex]?.index;

    if (newOriginalIndex === undefined) {
      return;
    }

    if (this._tabs[newOriginalIndex].disableTab) {
      // If the new tab is disabled, do not change the selected tab
      // Find the index of the currently selected tab in the visible tabs array
      const currentVisibleIndex = visibleTabs.findIndex(
        ({ index }) => index === this.selectedTabIndex,
      );

      // Reset the activeTabIndex to the current tab
      if (currentVisibleIndex >= 0) {
        // Use setTimeout to avoid immediate reset which might be ignored
        setTimeout(() => {
          mdTabs.activeTabIndex = currentVisibleIndex;
        }, 0);
      }
      return;
    }
    this.selectedTabIndex = newOriginalIndex;
    this.dispatchEvent(
      new CustomEvent("tabbed-card-change", {
        detail: { index: this.selectedTabIndex },
        bubbles: true,
        composed: true,
      }),
    );
  }

  render() {
    if (!this.hass || !this._config || !this._helpers || !this._tabs?.length) {
      return html``;
    }

    // Filter visible tabs for rendering, but maintain original indices
    const visibleTabs = this._tabs
      .map((tab, index) => ({ tab, index }))
      .filter(({ tab }) => !tab.hideTab);

    // If no visible tabs, return empty
    if (visibleTabs.length === 0) {
      return html``;
    }

    // Find the index of the selected tab in the visible tabs array
    const activeVisibleIndex = visibleTabs.findIndex(
      ({ index }) => index === this.selectedTabIndex,
    );

    return html`
      <md-tabs
        @change=${this._onTabChange}
        style=${styleMap(this._styles)}
        .activeTabIndex=${activeVisibleIndex >= 0 ? activeVisibleIndex : 0}
      >
        ${visibleTabs.map(
          ({ tab }) => html`
            <md-primary-tab
              style=${ifDefined(
                styleMap({
                  ...(tab?.styles || {}),
                  // Add styling for disabled tabs
                  ...(tab.disableTab
                    ? {
                        opacity: "0.5",
                        cursor: "not-allowed",
                        "--md-sys-color-primary":
                          "var(--disabled-text-color, rgba(var(--rgb-primary-text-color), 0.5))",
                      }
                    : {}),
                }),
              )}
              ?disabled=${!!tab.disableTab}
              ?inline-icon=${!tab?.attributes?.stacked}
            >
              ${tab?.attributes?.icon
                ? html`<ha-icon
                    slot="icon"
                    icon="${tab?.attributes?.icon}"
                  ></ha-icon>`
                : html``}
              <span
                >${tab?.processedLabel ||
                tab?.attributes?.label ||
                nothing}</span
              >
            </md-primary-tab>
          `,
        )}
      </md-tabs>
      <section>
        <article>
          ${this._tabs.find((_, index) => index == this.selectedTabIndex)?.card}
        </article>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "tabbed-card-programmable": TabbedCard;
  }
}

(window as any).customCards = (window as any).customCards || [];
(window as any).customCards.push({
  type: "tabbed-card-programmable",
  name: "Tabbed Card Programmable",
  description: "A tabbed card of cards. Programmable.",
});
