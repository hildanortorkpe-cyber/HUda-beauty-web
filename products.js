const PRODUCTS = [
    {
        id: 1,
        name: "Easy Bake Loose Powder",
        category: "Face",
        price: 450,
        description: "A silky setting powder for a smooth, flawless finish.",
        image: "images/bake loose powder.jpeg",
        badge: "BESTSELLER",
        featured: 1
    },
    {
        id: 2,
        name: "FauxFilter Foundation",
        category: "Face",
        price: 520,
        description: "Full coverage foundation with a beautiful skin finish.",
        image: "images/fiundation (1).jpeg",
        badge: "ICONIC",
        featured: 1
    },
    {
        id: 3,
        name: "Power Bullet Lipstick",
        category: "Lips",
        price: 280,
        description: "Rich colour with a creamy, comfortable texture.",
        image: "images/lipstick.jpeg",
        badge: "POPULAR",
        featured: 1
    },
    {
        id: 4,
        name: "Liquid Matte Lipstick",
        category: "Lips",
        price: 300,
        description: "A bold matte lip for your unforgettable moments.",
        image: "images/lip matte.jpeg",
        badge: "",
        featured: 1
    },
    {
        id: 5,
        name: "Rose Gold Eyeshadow Palette",
        category: "Eyes",
        price: 650,
        description: "Beautiful shades for soft glam and dramatic looks.",
        image: "images/eyeshadow.jpeg",
        badge: "FAN FAVOURITE",
        featured: 1
    },
    {
        id: 6,
        name: "Legit Lashes Mascara",
        category: "Eyes",
        price: 320,
        description: "Buildable volume and definition for your lashes.",
        image: "images/mascara.jpeg",
        badge: "",
        featured: 0
    },
    {
        id: 7,
        name: "Glowish Skin Tint",
        category: "Face",
        price: 400,
        description: "Lightweight coverage with a fresh, radiant look.",
        image: "images/glowish.jpeg",
        badge: "GLOW",
        featured: 0
    },
    {
        id: 8,
        name: "Lip Contour Pencil",
        category: "Lips",
        price: 180,
        description: "Define and shape your lips with rich colour.",
        image: "images/pencil.jpeg",
        badge: "",
        featured: 0
    },
    {
        id: 9,
        name: "Blush Filter",
        category: "Face",
        price: 350,
        description: "A soft blush for a fresh pop of colour.",
        image: "images/liquid blush.webp",
        badge: "NEW",
        featured: 0
    },
    {
        id: 10,
        name: "Highlighter Palette",
        category: "Face",
        price: 480,
        description: "A luminous glow that catches every light.",
        image: "images/highlighter.jpeg",
        badge: "",
        featured: 0
    },
    {
        id: 11,
        name: "Nude Obsessions Palette",
        category: "Eyes",
        price: 420,
        description: "Everyday nude shades for effortless beauty.",
        image: "images/nude.jpeg",
        badge: "",
        featured: 0
    },
    {
        id: 12,
        name: "Silk Balm",
        category: "Lips",
        price: 250,
        description: "A nourishing lip balm for a soft finish.",
        image: "images/silk balm.jpeg",
        badge: "",
        featured: 0
    },
    {
        id: 13,
        name: "Face Concealer",
        category: "Face",
        price: 330,
        description: "Blendable coverage for a bright, even look.",
        image: "images/concealer.jpeg",
        badge: "",
        featured: 0
    },
    {
        id: 14,
        name: "Liquid Eyeshadow",
        category: "Eyes",
        price: 290,
        description: "A sparkling finish for your special looks.",
        image: "images/liquid eyeshadow.jpeg",
        badge: "",
        featured: 0
    }
];

const CATEGORIES = [...new Set(PRODUCTS.map(product => product.category))];