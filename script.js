let products = [
  {
    id: "P01",
    name: "Laptop MacBook Pro M3",
    price: 2000,
    category: "Laptop",
    inStock: true,
  },
  {
    id: "P02",
    name: "Chuột không dây Logitech",
    price: 45,
    category: "Phụ kiện",
    inStock: true,
  },
  {
    id: "P03",
    name: "Bàn phím cơ Keychron",
    price: 95,
    category: "Phụ kiện",
    inStock: false,
  },
  {
    id: "P04",
    name: "Màn hình Dell UltraSharp",
    price: 450,
    category: "Màn hình",
    inStock: true,
  },
  {
    id: "P05",
    name: "Tai nghe Sony WH-1000XM5",
    price: 350,
    category: "Phụ kiện",
    inStock: true,
  },
];

let idSearch = products.find((item) => item.id === "P03");
if (idSearch) {
  console.log(idSearch);
} else {
  console.log("Không tìm thấy");
}

for (let i = 0; i < products.length; i++) {
  if (products[i].price > 0) {
    console.log("Tất cả các phần tử đều lớn hơn 0");
    break;
  } else {
    console.log("Tất cả các phần tử có phần tử không lớn hơn 0");
    break;
  }
}

let display = products.forEach((item) => {
  console.log(`[${item.name} - Giá: ${+item.price}]`);
});
