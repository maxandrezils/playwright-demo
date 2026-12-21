export const checkoutCompleteScenarios = [
    {
        testCase: "Complete checkout journey with multiple items",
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
        total: "$43.18",
        tag: "@smoke @visual",
    },
    {
        testCase: "Complete checkout journey with a single item",
        items: [
            {
                item: "sauce-labs-onesie",
                name: "Sauce Labs Onesie",
            },
        ],
        firstName: "Max",
        lastName: "Zils",
        postalCode: "12345",
        total: "$8.63",
        tag: "",
    },
]
