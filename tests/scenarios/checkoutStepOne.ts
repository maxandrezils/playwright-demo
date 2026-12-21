export const checkoutStepOneScenarios = [
    {
        testCase: "No Values populated",
        firstName: "",
        lastName: "",
        postalCode: "",
        errorMessage: "Error: First Name is required",
        tag: "@visual",
    },
    {
        testCase: "Only first name populated",
        firstName: "Max",
        lastName: "",
        postalCode: "",
        errorMessage: "Error: Last Name is required",
        tag: "@visual",
    },
    {
        testCase: "Postal code not populated.",
        firstName: "Max",
        lastName: "Zils",
        postalCode: "",
        errorMessage: "Error: Postal Code is required",
        tag: "@visual",
    },
]
