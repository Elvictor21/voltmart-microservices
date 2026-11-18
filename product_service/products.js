// Sample electronic products dataset
// Each product includes rich information suitable for an electronics e-commerce store

const sampleProducts = [
    {
        id: 1,
        name: "SonicPro Noise-Canceling Wireless Headphones",
        category: "Audio",
        price: 249.99,
        originalPrice: 299.99,
        rating: 4.8,
        reviewsCount: 142,
        inStock: true,
        stockCount: 18,
        isFeatured: true,
        shortDescription: "Industry-leading active noise cancellation with 40-hour battery life and spatial audio.",
        description: "Immerse yourself in rich, high-fidelity sound with the SonicPro Wireless Headphones. Featuring advanced hybrid active noise cancellation, custom 40mm dynamic drivers, and ultra-comfortable memory foam earcups. Perfect for travel, work, and gaming.",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
        features: [
            "Hybrid Active Noise Cancellation (ANC)",
            "Up to 40 hours of playtime on a single charge",
            "Multipoint Bluetooth 5.3 connection",
            "Fast charging: 10 mins gives 4 hours of listening",
            "Built-in quad beamforming microphones for crystal-clear calls"
        ],
        specs: {
            "Driver Size": "40mm Neodymium",
            "Battery Life": "40 Hours (ANC On)",
            "Connectivity": "Bluetooth 5.3 / 3.5mm Aux",
            "Weight": "250g",
            "Color": "Midnight Black"
        }
    },
    {
        id: 2,
        name: "AeroBook Pro 15.6\" Ultra-Slim Laptop",
        category: "Laptops & Computers",
        price: 1199.99,
        originalPrice: 1349.99,
        rating: 4.9,
        reviewsCount: 89,
        inStock: true,
        stockCount: 8,
        isFeatured: true,
        shortDescription: "Powerful 12-core processor, 16GB RAM, 1TB NVMe SSD, and 120Hz Retina-grade display.",
        description: "Designed for creators, engineers, and power users. The AeroBook Pro combines aerospace-grade aluminum craftsmanship with blazing 12-core processing speed. Experience stunning visuals on the 2.8K 120Hz anti-glare display with all-day battery efficiency.",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&auto=format&fit=crop&q=80",
        features: [
            "Latest Gen 12-Core Processor (up to 4.8 GHz Turbo)",
            "16GB LPDDR5 High-Speed Dual-Channel RAM",
            "1TB PCIe Gen4 NVMe Solid State Storage",
            "15.6-inch 2.8K (2880 x 1800) 120Hz OLED Display",
            "Thunderbolt 4, HDMI 2.1, and SD Card Reader built-in"
        ],
        specs: {
            "Display": "15.6\" OLED, 120Hz, 100% DCI-P3",
            "Processor": "12-Core 4.8GHz",
            "Memory": "16GB RAM",
            "Storage": "1TB NVMe SSD",
            "Battery": "78Wh (Up to 14 Hours)",
            "Weight": "1.42 kg"
        }
    },
    {
        id: 3,
        name: "PulseFit Smartwatch Series 6",
        category: "Wearables",
        price: 189.99,
        originalPrice: 229.99,
        rating: 4.7,
        reviewsCount: 215,
        inStock: true,
        stockCount: 25,
        isFeatured: true,
        shortDescription: "AMOLED always-on display, ECG, blood oxygen monitor, and 50m water resistance.",
        description: "Take charge of your wellness and connectivity. PulseFit Series 6 monitors heart rate variability, sleep stages, stress levels, and over 100 sports workouts with built-in precision GPS and contactless payments.",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
        features: [
            "Vibrant 1.4\" AMOLED Sapphire Glass Touchscreen",
            "Continuous Heart Rate, SpO2, and Sleep Quality Tracking",
            "Built-in Multi-System Dual-Band GPS",
            "5ATM Water Resistant (swimming and shower safe)",
            "7-day battery life with rapid magnetic charger"
        ],
        specs: {
            "Display": "1.4\" AMOLED (454 x 454)",
            "Battery Life": "7 Days Typical Use",
            "Water Resistance": "5ATM (50 meters)",
            "Compatibility": "iOS & Android",
            "Strap": "Hypoallergenic Fluoroelastomer"
        }
    },
    {
        id: 4,
        name: "Apex 4K UHD 27\" IPS Gaming Monitor",
        category: "Laptops & Computers",
        price: 379.99,
        originalPrice: 429.99,
        rating: 4.6,
        reviewsCount: 76,
        inStock: true,
        stockCount: 12,
        isFeatured: false,
        shortDescription: "144Hz refresh rate, 1ms response time, HDR400, and AMD FreeSync Premium Pro.",
        description: "Elevate your visual standards. The Apex 27\" delivers ultra-crisp 4K resolution at 144Hz for fluid gaming, photo editing, and multitasking. Features ergonomic tilt, swivel, and height adjustment.",
        image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80",
        features: [
            "Ultra-Sharp 3840 x 2160 4K UHD Resolution",
            "144Hz Refresh Rate with 1ms GtG Response Time",
            "AMD FreeSync Premium and G-Sync Compatible",
            "VESA DisplayHDR 400 Certified",
            "Ergonomic stand with height, pivot, and tilt adjustments"
        ],
        specs: {
            "Screen Size": "27 Inch",
            "Panel Type": "Fast IPS",
            "Ports": "2x HDMI 2.1, 1x DP 1.4, USB-C 65W PD",
            "Color Gamut": "99% sRGB / 95% DCI-P3",
            "Mount": "VESA 100x100mm"
        }
    },
    {
        id: 5,
        name: "Nova Neo 5G Smartphone (256GB)",
        category: "Smartphones",
        price: 799.99,
        originalPrice: 899.99,
        rating: 4.8,
        reviewsCount: 164,
        inStock: true,
        stockCount: 15,
        isFeatured: true,
        shortDescription: "Triple 108MP camera, Snapdragon 8 chipset, 120Hz Super AMOLED display.",
        description: "Flagship mobile computing in the palm of your hand. Capture professional cinema-grade 4K video, breeze through demanding mobile games, and charge from 0 to 100% in just 30 minutes with 68W HyperCharge.",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80",
        features: [
            "108MP Main Sensor with Optical Image Stabilization (OIS)",
            "Snapdragon 8 Gen Octa-Core High Performance Processor",
            "6.7-inch 120Hz Dynamic AMOLED HDR10+ Display",
            "5000mAh Battery with 68W Fast Turbo Charging",
            "IP68 Dust and Water Resistance"
        ],
        specs: {
            "Display": "6.7\" AMOLED 120Hz",
            "RAM / Storage": "12GB RAM / 256GB Storage",
            "Battery": "5,000 mAh",
            "Camera": "108MP + 12MP Ultra-wide + 10MP Telephoto",
            "OS": "Android with 4 Years of Guaranteed Updates"
        }
    },
    {
        id: 6,
        name: "TactileStrike RGB Mechanical Gaming Keyboard",
        category: "Gaming",
        price: 119.99,
        originalPrice: 149.99,
        rating: 4.7,
        reviewsCount: 93,
        inStock: true,
        stockCount: 22,
        isFeatured: false,
        shortDescription: "Hot-swappable tactile switches, per-key RGB backlighting, and aircraft aluminum frame.",
        description: "Built for gaming enthusiasts and speed typists. Featuring pre-lubed mechanical switches, sound-dampening acoustic silicone pads, double-shot PBT keycaps, and a magnetic detachable wrist rest.",
        image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
        features: [
            "Hot-Swappable 5-pin PCB Compatible with 3-pin and 5-pin switches",
            "Durable Double-Shot PBT Shine-Through Keycaps",
            "Per-Key Customizable 16.8M Color RGB Backlighting",
            "Solid Aircraft-Grade Anodized Aluminum Top Plate",
            "Detachable Braided USB Type-C Cable"
        ],
        specs: {
            "Switch Type": "Tactile Mechanical (50M Keystroke Life)",
            "Layout": "Tenkeyless (87 Keys)",
            "Connectivity": "USB-C Wired / 2.4GHz Wireless / Bluetooth",
            "Polling Rate": "1000Hz (1ms)",
            "Weight": "850g"
        }
    },
    {
        id: 7,
        name: "AirSound True Wireless Earbuds with Wireless Case",
        category: "Audio",
        price: 89.99,
        originalPrice: 119.99,
        rating: 4.5,
        reviewsCount: 180,
        inStock: true,
        stockCount: 30,
        isFeatured: false,
        shortDescription: "Ultra-compact ergonomic fit, deep bass profile, IPX5 sweatproof, 32-hour total case charge.",
        description: "Slip them into your pocket and enjoy music wherever you roam. Featuring seamless instant pairing, intuitive touch gestures for volume and tracks, and clear voice pickup for hands-free calling on the go.",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&auto=format&fit=crop&q=80",
        features: [
            "Custom Tuned 10mm Graphene Drivers",
            "IPX5 Sweat & Water Resistance for Workouts",
            "Touch Controls for Track, Call, and Voice Assistant",
            "Qi-Certified Wireless Charging Case + USB-C",
            "32 Hours Total Playtime (8 hours in buds + 24 in case)"
        ],
        specs: {
            "Bluetooth": "5.3 with AAC Codec Support",
            "Earbud Weight": "4.2g each",
            "Case Battery": "500mAh",
            "Microphones": "Dual ENC Microphones",
            "Color": "Matte White"
        }
    },
    {
        id: 8,
        name: "OmniCharge 100W GaN 4-Port Fast Charger",
        category: "Accessories",
        price: 49.99,
        originalPrice: 65.00,
        rating: 4.9,
        reviewsCount: 310,
        inStock: true,
        stockCount: 45,
        isFeatured: true,
        shortDescription: "Compact Gallium Nitride technology with 3x USB-C and 1x USB-A ports to charge laptops and phones.",
        description: "Replace all your bulky power bricks with one pocket-sized powerhouse. The OmniCharge uses advanced GaN III semiconductor technology to deliver up to 100W PD output, charging a MacBook Pro from 0 to 50% in just 30 minutes.",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&auto=format&fit=crop&q=80",
        features: [
            "High Efficiency Gallium Nitride (GaN III) Architecture",
            "Single Port Up to 100W Max USB-C Power Delivery",
            "Smart Intelligent Power Distribution across 4 devices",
            "Foldable AC prongs for travel convenience",
            "Comprehensive multi-protection against over-voltage and overheating"
        ],
        specs: {
            "Total Wattage": "100W Max",
            "Outputs": "3x USB-C, 1x USB-A",
            "Dimensions": "65 x 65 x 32 mm",
            "Weight": "205g",
            "Safety Certification": "UL, CE, FCC, RoHS"
        }
    }
];


const productCategories = [
    "All",
    "Audio",
    "Laptops & Computers",
    "Smartphones",
    "Wearables",
    "Gaming",
    "Accessories"
];
module.exports = { sampleProducts, productCategories };