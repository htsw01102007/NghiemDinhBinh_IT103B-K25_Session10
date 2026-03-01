var skibidi = "mikey";

var myInfo = {
    name: "Son Dang",
    age: 18,
    address: "Ha Noi, VN",
    [skibidi]: "vay la thong nhat toan quoc roi ha",
    getName: function() {
        return this.name;
    }
};

myInfo.email = "nmducdeptrai2701@gmail.com"

console.log(myInfo);

delete myInfo.address;

console.log(myInfo["address"]);

console.log(myInfo.getName());
