const styles = `
    :host {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        --radius: var(--ha-card-border-radius, var(--ha-border-radius-lg, 12px));
    }

    div:first-of-type {
        --ha-card-border-radius: var(--radius) 0 0 var(--radius);
    }

    div:last-of-type {
        --ha-card-border-radius: 0 var(--radius) var(--radius) 0;
    }
`

class JoinedCard extends HTMLElement {
    #sides = []
    #hass
    #preview = false

    constructor() {
        super()
        this.attachShadow({ mode: 'open' })
    }

    setConfig({ left, right }) {
        if (!Array.isArray(left) || !Array.isArray(right)) {
            throw new Error('Both "left" and "right" have to be lists of cards')
        }
        this.config = { left, right }
        this.#build(this.config)
    }

    set hass(hass) {
        this.#hass = hass
        this.#sides.forEach((side) => (side.hass = hass))
    }

    set preview(preview) {
        this.#preview = preview
        this.#sides.forEach((side) => (side.preview = preview))
    }

    async #build(config) {
        const { createCardElement } = await window.loadCardHelpers()
        if (config !== this.config) return

        this.#sides = [config.left, config.right].map((cards) => {
            const side = createCardElement({ type: 'vertical-stack', cards })
            side.preview = this.#preview
            side.hass = this.#hass
            return side
        })
        this.#render()
    }

    #render() {
        const style = document.createElement('style')
        style.textContent = styles

        const wrappers = this.#sides.map((side) => {
            const wrapper = document.createElement('div')
            wrapper.append(side)
            return wrapper
        })
        this.shadowRoot.replaceChildren(style, ...wrappers)
    }
}

customElements.define('joined-card', JoinedCard)
