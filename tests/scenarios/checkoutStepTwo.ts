export const checkoutStepTwoScenarios = [
    {
        testCase: "Single item overview totals",
        items: [
            {
                item: "sauce-labs-onesie",
                name: "Sauce Labs Onesie",
            },
        ],
        firstName: "Max",
        lastName: "Zils",
        postalCode: "12345",
        subtotal: "$7.99",
        tax: "$0.64",
        total: "$8.63",
        tag: "",
    },
    {
        testCase: "Multiple item overview totals",
        items: [
            {
                item: "sauce-labs-backpack",
                name: "Sauce Labs Backpack",
            },
            {
                item: "sauce-labs-bike-light",
                name: "Sauce Labs Bike Light",
            },
        ],
        firstName: "Max",
        lastName: "Zils",
        postalCode: "12345",
        subtotal: "$39.98",
        tax: "$3.20",
        total: "$43.18",
        tag: "@smoke",
    },
]
