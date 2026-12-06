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

type Unsubscribe = () => Promise<void>;

// render_template events; error events only arrive with report_errors
type TemplateMessage =
  | { result: string | Record<string, unknown> }
  | { error: string; level: "ERROR" | "WARNING" };

const isTemplate = (value: unknown): value is string =>
  typeof value === "string" && (value.includes("{%") || value.includes("{{"));

const parseFlag = (rendered: string): boolean =>
  rendered.trim().toLowerCase() === "true";

@customElement("tabbed-card-programmable")
export class TabbedCard extends LitElement {
  @property({ attribute: false }) public hass!: HomeAssistant;
  @property() protected selectedTabIndex = 0;
  @property() private _helpers: any;

  @state() private _config!: TabbedCardConfig;
  @state() private _tabs!: TabConfig[];

  // Live render_template subscriptions for tab attributes, see _subscribeLiveTemplates.
  // Bumping the session makes results that arrive after closing them ignored.
  private _liveTemplates: Promise<Unsubscribe>[] = [];
  private _liveSession = 0;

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

  public connectedCallback() {
    super.connectedCallback();
    // Re-attached, e.g. back to a cached view: the tabs and their cards still
    // exist, only the live templates were closed on disconnect
    if (this._tabs?.length) {
      this._subscribeLiveTemplates();
    }
  }

  public disconnectedCallback() {
    super.disconnectedCallback();
    this._unsubscribeLiveTemplates();
  }

  protected willUpdate(
    _changedProperties: PropertyValueMap<any> | Map<PropertyKey, unknown>,
  ): void {
    // TRIGGER: Rebuild if helpers load OR if the configuration updates
    if (_changedProperties.has("_helpers") || _changedProperties.has("_config")) {
      // Ensure both exist and that tabs are present before creating
      if (this._helpers && this._config && this._config.tabs) {
        this._createTabs(this._config);
      }
    }
    if (_changedProperties.has("hass") && this._tabs?.length) {
      this._tabs.forEach((tab) => (tab.card.hass = this.hass));
    }
  }

  async _createTabs(config: TabbedCardConfig) {
    // Add this safety block at the top
    if (!config || !Array.isArray(config.tabs) || config.tabs.length === 0) {
      this._tabs = [];
      return;
    }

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
        // Global attributes apply to every tab; a tab's own attributes win
        const attributes = { ...config.attributes, ...tab.attributes };
        const label = attributes.label || "";

        const [hideTab, disableTab, processedLabel, card] = await Promise.all([
          this._resolveFlag(attributes.hide, "hide"),
          this._resolveFlag(attributes.disable, "disable"),
          // On error the raw template text stays as the label
          isTemplate(label)
            ? this._renderTemplateOr(label, label, "label")
            : label,
          this._createCard(tab.card),
        ]);

        // Create tab (even if hidden)
        return {
          styles: tab?.styles,
          attributes,
          card,
          processedLabel,
          hideTab,
          disableTab,
        };
      }),
    );

    // Hide/disable/label state lives on each tab object. Promise.all keeps
    // config order, so it cannot drift out of sync with the tab index the way
    // arrays pushed to from inside the async callbacks did.
    this._tabs = tabs;
    this._ensureSelectableTab();
    this._subscribeLiveTemplates();
  }

  /**
   * hide/disable: a boolean, "true"/"false", or a template that renders to
   * "true". Any other string counts as false.
   */
  private async _resolveFlag(value: unknown, option: string): Promise<boolean> {
    if (isTemplate(value)) {
      return parseFlag(await this._renderTemplateOr(value, "false", option));
    }
    if (typeof value === "string") {
      return parseFlag(value);
    }
    return !!value;
  }

  /** Keeps the selection off hidden and disabled tabs. */
  private _ensureSelectableTab() {
    const tabs = this._tabs;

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
   * Opens a render_template subscription: HA sends a result now and again
   * whenever an entity the template uses changes, until unsubscribed.
   *
   * HA's template context has no `user`; like HA's own markdown card, the
   * logged-in user's name is passed in as a variable. report_errors
   * (HA 2023.9+) makes HA report render errors, syntax errors included, as
   * ERROR events: without it a failing render sends nothing at all. The
   * returned promise rejects when HA refuses the subscription itself.
   */
  private _subscribeTemplate(
    template: string,
    onResult: (rendered: string) => void,
    onError: (error: Error) => void,
  ): Promise<Unsubscribe> {
    return this.hass.connection.subscribeMessage(
      (msg: TemplateMessage) => {
        if (!("error" in msg)) {
          onResult(String(msg.result));
        } else if (msg.level === "ERROR") {
          onError(new Error(msg.error));
        }
        // WARNING (e.g. undefined variable): rendering goes on, a result follows
      },
      {
        type: "render_template",
        template,
        variables: { user: this.hass.user?.name },
        report_errors: true,
      },
    );
  }

  /**
   * Renders a template once: the subscription is closed after the first
   * result or error. That can arrive before the subscribe promise resolves,
   * so the unsubscribe waits for it.
   */
  private _renderTemplateOnce(template: string): Promise<string> {
    return new Promise((resolve, reject) => {
      let done = false;
      const settle = (finish: () => void) => {
        if (done) return;
        done = true;
        finish();
        // Failure to unsubscribe (e.g. connection already gone) is not actionable
        subscription.then((unsub) => unsub()).catch(() => undefined);
      };

      const subscription = this._subscribeTemplate(
        template,
        (rendered) => settle(() => resolve(rendered)),
        (error) => settle(() => reject(error)),
      );
      subscription.catch(reject);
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
      return await this._renderTemplateOnce(template);
    } catch (error) {
      console.error(
        `[tabbed-card-programmable] Error evaluating ${option} template, using "${fallback}": ${error}`,
      );
      return fallback;
    }
  }

  /**
   * Keeps template attributes (hide, disable, label) in step with HA state.
   * Runs after the build and on re-attach; disconnectedCallback closes it, so
   * a card in a cached view or a removed card holds no subscriptions. The
   * build already rendered each template once, so the first live result
   * normally changes nothing.
   */
  private _subscribeLiveTemplates() {
    this._unsubscribeLiveTemplates();
    if (!this.isConnected || !this.hass || !this._tabs?.length) {
      return;
    }

    this._tabs.forEach((tab, index) => {
      const { hide, disable, label } = tab.attributes ?? {};
      this._watchTemplate(hide, "hide", (rendered) =>
        this._updateTab(index, { hideTab: parseFlag(rendered) }),
      );
      this._watchTemplate(disable, "disable", (rendered) =>
        this._updateTab(index, { disableTab: parseFlag(rendered) }),
      );
      this._watchTemplate(label, "label", (rendered) =>
        this._updateTab(index, { processedLabel: rendered }),
      );
    });
  }

  private _watchTemplate(
    value: unknown,
    option: string,
    onResult: (rendered: string) => void,
  ) {
    if (!isTemplate(value)) {
      return;
    }

    const session = this._liveSession;
    const isCurrent = () => session === this._liveSession;
    // HA can report one failed render twice (log and result), so only log a
    // failure that differs from the previous one
    let lastError: string | undefined;

    const subscription = this._subscribeTemplate(
      value,
      (rendered) => {
        if (!isCurrent()) return;
        lastError = undefined;
        onResult(rendered);
      },
      (error) => {
        if (!isCurrent() || error.message === lastError) return;
        lastError = error.message;
        console.error(
          `[tabbed-card-programmable] Error updating ${option} template, keeping the last value: ${error}`,
        );
      },
    );
    // A refused subscription was already reported when the tabs were built
    subscription.catch(() => undefined);
    this._liveTemplates.push(subscription);
  }

  private _unsubscribeLiveTemplates() {
    this._liveSession++;
    for (const subscription of this._liveTemplates) {
      subscription.then((unsub) => unsub()).catch(() => undefined);
    }
    this._liveTemplates = [];
  }

  private _updateTab(index: number, patch: Partial<TabConfig>) {
    const tab = this._tabs[index];
    const changed = (Object.keys(patch) as (keyof TabConfig)[]).some(
      (key) => tab?.[key] !== patch[key],
    );
    if (!tab || !changed) {
      return;
    }

    // A new array and tab object, so Lit sees the change
    this._tabs = this._tabs.map((t, i) =>
      i === index ? { ...t, ...patch } : t,
    );
    this._ensureSelectableTab();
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
              <span>${tab?.processedLabel || nothing}</span>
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
