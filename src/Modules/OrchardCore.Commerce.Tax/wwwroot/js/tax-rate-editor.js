document.querySelectorAll('.taxRateSettings').forEach((element) => {
    function hideAddressVisibility(value) {
        element.style.setProperty('--tax-address-display', value ? 'none' : 'table-cell');
    }

    const vue = window.Vue.createApp({
        data() {
            return {
                hideAddressColumns: true,
                rates: JSON.parse(element.getAttribute('data-rates')),
            };
        },
        computed: {
            json: (self) => JSON.stringify(self.rates),
        },
        methods: {
            addRow() {
                this.rates.push(JSON.parse(element.getAttribute('data-new-row')));
            },
        },
        watch: {
            hideAddressColumns(value) {
                hideAddressVisibility(value);
            },
        },
    }).mount(element);

    hideAddressVisibility(vue.hideAddressColumns);
});
