/*

Object (đối tượng). mô phỏng 1 đối tượng trong thực tế
VD: đối tượng con mèo, cái xe ô tô, con người, cái bàn...
Gồm 2 thành phần chính:
1. thuộc tính (properties)
2. phương thức (methods)

con mèo: thuộc tính(màu mắt, màu lông, cân nặng...)
        phương thức(bắt chuột, kêu...)
TẠI SAO LẠI SINH RA OBJECT
giúp gom nhóm các thuộc tính, phương thức chung cho đối tượng để dễ quản lý, thao tác


*/
let student = {
    name: "dvu",
    email: "gaconlonton@gmail.com"
};
let product = {
    id: 1,
    price: 5000,
    image: "",
    name: "",
    sayHello(param) {
        console.log("xin chào!");
        
    },

};

let book= {};
book.id="001";
book.authur="nmduc";
book["bookLame"] = "hoa sữa";
console.log(book);
for (const key in book) {
    console.log("key:", book[key]);
}
book.bookName="thống nhất toàn quốc";
book.bookName="mikey"
delete book.bookLame
console.log("book",book);

let a = 5;
let b = a;
a = 11;
console.log("b", b);


let objA = {
    email:"A"
};
let objB = objA;
objA.email="B";
console.log("objB",objB);

