let squad = [
    { id: 1, name: "Nguyen Van A", goals: 10, position: "FW" },
    { id: 2, name: "Tran Van B", goals: 5, position: "MF" },
    { id: 3, name: "Le Van C", goals: 0, position: "DF" },
    { id: 4, name: "Pham Van D", goals: 12, position: "FW" },
    { id: 5, name: "Dang Van E", goals: 0, position: "GK" }
];
let choose;
do {
    choose = +prompt(` mời nhập lựa chọn:
        1. Hiển thị danh sách đội bóng.
        2. Thêm cầu thủ mới.
        3. Tìm cầu thủ theo id.
        4. Cập nhật thành tích.
        5. Chuyển nhượng cầu thủ.
        0. Thoát chương trình.`);
    switch (choose) {
        case 0:
            console.log("thoát chương trình");

            break;
        case 1:
            displayPlayer();
            break;
        case 2:
            addPlayer();
            break;
        case 3:
            findPlayerById();
            break;
        case 4:
            updateGoal();
            break;
        case 5:
            break;

        default:
            console.log("Lựa chọn không hợp lệ!");
    }
} while (choose != 0);

function displayPlayer() {
    for (let i = 0; i < squad.length; i++) {
        console.log(`Mã: ${squad[i].id} - ${squad[i].name} (${squad[i].position}) : ${squad[i].goals}`);
    }
}

function addPlayer() {
    let name = prompt("Nhập tên cầu thủ");
    let position = prompt("Nhập vị trí");
    let goal = +prompt("số bàn thắng ghi được");
    let id = Math.floor(Math.random()*999999) +Date.now();

    let new_player = {
        id: id,
        name: name,
        goals: goal,
        position: position,
    };
    squad.push(new_player);
    alert("thêm cầu thủ thành công!");
}

function findPlayerById() {
    let id = prompt("mời nhập id cầu thủ cần tìm kiếm!");
    let result = squad.find((item)=>item.id == id);
    if(result){
        console.log("có", result);
    } else {
        console.log(`không tìm thấy cầu thủ với id: ${id}`);
        
    }
}

function updateGoal() {
    let id= prompt("nhập cầu thủ vừa ghi bàn");
    let index_update= squad.findIndex((item)=>{
        return item.id==id;
    })
    if(index_update!=1){
        squad[index_update].goals += 1;
    }else{
        console.log(`khoong tìm thấy cầu thủ với id: ${id}`);
        
    }
}