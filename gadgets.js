// All Available gadgets in the store

const gadgets = [{
    name: "Asus Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop1.png",
    specs: {
        RAM: "16GB",
        CPU: "Intel Core i5",
        GPU: "NVIDIA RTX 4060",
        Storage: "512GB SSD",
        Display: "15.6-inch FHD (1920X1080)",
        Battery: "20 Hours",
        OS: "Windows 11 Home"
    },
    price: "R 9 999.99"
},
{
    name: "HP Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop2.png",
    specs: {
        RAM: "8GB",
        CPU: "Intel Core i5",
        GPU: "Intel Iris Xe Graphics",
        Storage: "512GB SSD",
        Display: "14-inch FHD (1920X1080)",
        Battery: "18 Hours",
        OS: "Windows 10 Home"
    },
    price: "R 7 999.99"
},
{
    name: "Lenovo Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop3.png",
    specs: {
        RAM: "8GB",
        CPU: "Intel Core i3",
        GPU: "Radeon Graphics Vega 8",
        Storage: "256GB SSD",
        Display: "16-inch FHD (1920X1080)",
        Battery: "18 Hours",
        OS: "Windows 10 Home"
    },
    price: "R 5 999.99"
},
{
    name: "Acer Notebook",
    type: "laptops",
    image: "./Gadget Images/laptop4.png",
    specs: {
        RAM: "16GB",
        CPU: "Intel Core i3",
        GPU: "Intel UHD Graphics",
        Storage: "256GB SSD",
        Display: "15-inch FHD (1920X1080)",
        Battery: "15 Hours",
        OS: "Windows 11 Home"
    },
    price: "R 6 075.00"
},
{
    name: "Dell Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop5.png",
    specs: {
        RAM: "8GB",
        CPU: "Intel Core i5",
        GPU: "Intel Iris Plus Graphics",
        Display: "15-inch FHD (1920X1080)",
        Storage: "256GB",
        Battery: "18 Hours",
        OS: "Windows 11 Home"
    },
    price: "R 5 499.99"
},
{
    name: "HP Pavillion Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop6.png",
    specs: {
        RAM: "16GB",
        CPU: " Intel Core i9",
        GPU: "Intel UHD Graphics",
        Display: "17-inch OLED QHD(2560X1440)",
        Storage: "1TB SSD",
        Battery: "22 Hours",
        OS: "Windows 11 Professional"
    },
    price: "R 11 999.99"
},
{
    name: "Samsung Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop7.png",
    specs: {
        RAM: "8GB",
        CPU: "Intel Core i7",
        GPU: "Intel Iris Xe Graphics",
        Display: "15.5-inch FHD (1920X1080)",
        Storage: "1TB",
        Battery: "14 Hours",
        OS: "Windows 10 Professional"
    },
    price: "R 10 799.99"
},
{
    name: "Proline Laptop",
    type: "laptops",
    image: "./Gadget Images/laptop8.png",
    specs: {
        RAM: "4GB",
        CPU: "Intel Celeron N4020",
        GPU: "Intel Iris Xe Graphics",
        Display: "14-inch HD (1366X768)",
        Storage: "128GB eMMC",
        Battery: "10 Hours",
        OS: "Windows 10 Home"
    },
    price: "R 3 799.99"
},
// Smartphones
{
    name: "iPhone 16 Plus",
    type: "smartphones",
    image: "Gadget Images/phone1.png",
    specs: {
        RAM: "8GB",
        CPU: "A18 chip",
        Display: "6.7-inch OLED XDR",
        Storage: "128GB",
        Camera: "24 MegaPixels",
        Battery: "3561 mAh"
    },
    price: "R 17 999.00"
},
{
    name: "iPhone 16 Pro",
    type: "smartphones",
    image: "Gadget Images/phone2.png",
    specs: {
        RAM: "8GB",
        CPU: "A18 Pro chip",
        Display: "6.3-inch OLED XDR",
        Storage: "256GB",
        Camera: "48 MegaPixels",
        Battery: "4676 mAh"
    },
    price: "R 29 999.00"
},
{
    name: "Huawei Pura 70 Ultra",
    type: "smartphones",
    image: "Gadget Images/phone3.png",
    specs: {
        RAM: "12GB",
        CPU: "Kirin 9010",
        Display: "6.8-inch LTPO OLED",
        Storage: "512GB",
        Camera: "50 MegaPixels",
        Battery: "5200 mAh"
    },
    price: "R 18 999.00"
},
{
    name: "Samsung A55",
    type: "smartphones",
    image: "Gadget Images/phone4.png",
    specs: {
        RAM: "6GB",
        CPU: "Exynos 1480",
        Display: "6.6-inch Super AMOLED",
        Storage: "128GB",
        Camera: "50 MegaPixels",
        Battery: "5000 mAh"
    },
    price: "R 8 499.00"
},
{
    name: "Samsung S25 Ultra",
    type: "smartphones",
    image: "Gadget Images/phone5.png",
    specs: {
        RAM: "12GB",
        CPU: "Snapdragon 8 Elite",
        Display: "6.9-inch Dynamic LTPO AMOLED",
        Storage: "1TB",
        Camera: "200 MegaPixels",
        Battery: "5000 mAh"
    },
    price: "R 33 999.00"
},
{
    name: "Samsung S25 Plus",
    type: "smartphones",
    image: "Gadget Images/phone7.png",
    specs: {
        RAM: "12GB",
        CPU: "Snapdragon 8 Elite",
        Display: "6.7-inch Dynamic LTPO AMOLED",
        Storage: "256GB",
        Camera: "50 MegaPixels",
        Battery: "4900 mAh"
    },
    price: "R 23 499.00"
},
{
    name: "Google Pixel 8 Pro",
    type: "smartphones",
    image: "Gadget Images/phone8.png",
    specs: {
        RAM: "12GB",
        CPU: "Google Tensor G3",
        Display: "6.7-inch LTPO AMOLED",
        Storage: "256GB",
        Camera: "50 MegaPixels",
        Battery: "5050 mAh"
    },
    price: "R 10 999.00"
},
{
    name: "Oppo Reno12",
    type: "smartphones",
    image: "Gadget Images/phone9.png",
    specs: {
        RAM: "12GB",
        CPU: "Mediatek Dimensity 7300 Energy",
        Display: "6.7-inch AMOLED HDR10+",
        Storage: "256GB",
        Camera: "50 MegaPixels",
        Battery: "5000 mAh"
    },
    price: "R 16 999.00"
},
// Gaming gadgets
{
    name: "Xbox Series X",
    type: "consoles",
    image: "Gadget Images/gaming1.png",
    specs: {
        RAM: "16GB GDDR6",
        CPU: "AMD Zen 2",
        GPU: "AMD RDNA 2 12TF",
        Display: "4K-8K HDR 120fps",
        Storage: "1TB NVMe SSD",
        DiskDrive: "4K UHD Blu-Ray",
        Connectivity: "HDMI 2.1, 3x USB 3.1 Gen 1, Ethernet, Wi-Fi 802.11ac"
    },
    price: "R 14 999.00"
},

{
    name: "PlayStation 5",
    type: "consoles",
    image: "Gadget Images/gaming2.png",
    specs: {
        RAM: "16GB GDDR6",
        CPU: "AMD Zen 2 8-Core",
        GPU: "AMD RDNA 2 10.3TF",
        Display: "4K HDR 120fps",
        Storage: "825GB SSD",
        DiskDrive: "4K UHD Blu-Ray",
        Connectivity: "HDMI 2.1, USB-C, 2x USB-A, Ethernet, Wi-Fi 6"
    },
    price: "R 13 999.00"
},
{
    name: "Xbox One",
    type: "consoles",
    image: "Gadget Images/gaming3.png",
    specs: {
        RAM: "8GB DDR3",
        CPU: "AMD Jaguar 8-Core",
        GPU: "AMD GCN 1.31TF",
        Display: "1080p Full HD",
        Storage: "500GB HDD",
        DiskDrive: "Blu-Ray/DVD",
        Connectivity: "HDMI, 3x USB, Ethernet, Wi-Fi"
    },
    price: "R 5 499.00"
},
{
    name: "PlayStation 4",
    type: "consoles",
    image: "Gadget Images/gaming4.png",
    specs: {
        RAM: "8GB GDDR5",
        CPU: "AMD Jaguar 8-Core",
        GPU: "AMD Radeon 1.84TF",
        Display: "1080p Full HD",
        Storage: "500GB HDD",
        DiskDrive: "Blu-Ray/DVD",
        Connectivity: "HDMI, 2x USB, Ethernet, Wi-Fi"
    },
    price: "R 5 799.00"
},
{
    name: "Nintendo Switch 2",
    type: "consoles",
    image: "Gadget Images/gaming5.png",
    specs: {
        RAM: "12GB LPDDR5",
        CPU: "NVIDIA Custom ARM",
        GPU: "NVIDIA Ampere",
        Display: "1080p handheld / 4K docked",
        Storage: "512GB SSD",
        DiskDrive: "Cartridge Slot",
        Connectivity: "HDMI (dock), USB-C, Wi-Fi 6, Bluetooth"
    },
    price: "R 9 999.00"
},
{
    name: "ASUS ROG Ally",
    type: "consoles",
    image: "Gadget Images/gaming7.png",
    specs: {
        RAM: "16GB LPDDR5",
        CPU: "AMD Ryzen Z1 Extreme",
        GPU: "RDNA 3 iGPU",
        Display: "7-inch FHD 120Hz",
        Storage: "512GB SSD",
        DiskDrive: "None",
        Connectivity: "USB-C, microSD, Wi-Fi 6E, Bluetooth 5.2"
    },
    price: "R 13 499.00"
}];

