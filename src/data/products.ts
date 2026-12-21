export interface Product {
    id: number
    slug: string
    name: string
    price: number
    description: string
    image: string
}

export const products: Product[] = [
    {
        id: 4,
        slug: "sauce-labs-backpack",
        name: "Sauce Labs Backpack",
        price: 29.99,
        description:
            "carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.",
        image: "/img/backpack.svg",
    },
    {
        id: 0,
        slug: "sauce-labs-bike-light",
        name: "Sauce Labs Bike Light",
        price: 9.99,
        description:
            "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
        image: "/img/bike-light.svg",
    },
    {
        id: 1,
        slug: "sauce-labs-bolt-t-shirt",
        name: "Sauce Labs Bolt T-Shirt",
        price: 15.99,
        description:
            "Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.",
        image: "/img/bolt-shirt.svg",
    },
    {
        id: 5,
        slug: "sauce-labs-fleece-jacket",
        name: "Sauce Labs Fleece Jacket",
        price: 49.99,
        description:
            "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
        image: "/img/fleece-jacket.svg",
    },
    {
        id: 2,
        slug: "sauce-labs-onesie",
        name: "Sauce Labs Onesie",
        price: 7.99,
        description:
            "Rib snap infant onesie for the junior automation engineer in all of us. Reinforced bottom flap and snaps at the shoulders to keep everything in place.",
        image: "/img/onesie.svg",
    },
    {
        id: 3,
        slug: "test.allthethings()-t-shirt-(red)",
        name: "Test.allTheThings() T-Shirt (Red)",
        price: 15.99,
        description:
            "This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.",
        image: "/img/red-shirt.svg",
    },
]

export function formatPrice(price: number): string {
    return `$${price.toFixed(2)}`
}

export function findProductBySlug(slug: string): Product | undefined {
    return products.find((product) => product.slug === slug)
}

export function findProductById(id: number): Product | undefined {
    return products.find((product) => product.id === id)
}
