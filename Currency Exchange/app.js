const { createApp } = Vue;

createApp({
  data() {
    return {
      amount: 0,
      from: "USD",
      to: "EUR",
      result: null,
      fee: 0,
      history: JSON.parse(localStorage.getItem("history")) || [],
      profit: 0,
      currencies: ["USD", "EUR", "GBP", "JPY", "CAD"],

      rates: {
        USD: 1,
        EUR: 0.9,
        GBP: 0.8,
        JPY: 150,
        CAD: 1.3
      },

      dark: true
    };
  },

  methods: {

    convert() {
      if (!this.amount) return;

      let base = this.amount / this.rates[this.from];
      let converted = base * this.rates[this.to];

      // random fee 0.5% - 2%
      let feePercent = (Math.random() * 1.5 + 0.5) / 100;
      this.fee = converted * feePercent;

      this.result = converted - this.fee;

      let transaction = {
        time: new Date().toLocaleString(),
        from: this.from,
        to: this.to,
        amount: this.amount,
        result: this.result,
        fee: this.fee
      };

      this.history.push(transaction);
      localStorage.setItem("history", JSON.stringify(this.history));

      this.calculateProfit();
    },

    calculateProfit() {
      this.profit = this.history.reduce((sum, t) => {
        return sum - t.fee;
      }, 0);
    },

    fluctuate() {
      for (let key in this.rates) {
        let change = (Math.random() * 0.1 - 0.05);
        this.rates[key] += this.rates[key] * change;
      }
    },

    reset() {
      this.history = [];
      this.profit = 0;
      localStorage.removeItem("history");
    },

    toggleTheme() {
      this.dark = !this.dark;
      document.body.classList.toggle("light");
    }

  },

  mounted() {
    this.calculateProfit();
  }

}).mount("#app");