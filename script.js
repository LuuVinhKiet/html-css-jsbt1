function giaiPhuongTrinhBac1(a, b) {

    console.log(`Phương trình có dạng : ${a}x + (${b}) = 0`);


    if (a == 0) {
        if (b == 0) {
            console.log('Phương trình vô số nghiệm');
        } else {
            console.log('Phương trình vô nghiệm');
        }
    } else {
        const result = -b / a;
        console.log(`Phương trình có 1 nghiệm duy nhất x=${b}/${a} = ${result}`);
    }
}

//giaiPhuongTrinhBac1(2, 3);


function giaiPhuongTrinhBac2(a, b, c) {
    console.log(`Phương trình có dạng : ${a}x^2 + (${b}x)+ ${c} = 0`);
    if (a == 0) {
        //giai ptrinhh bac 1(co the tai su dung ham giai ptrinh bac 1)
        if (b == 0) {
            console.log('Phương trình vô số nghiệm');
        } else {
            console.log('Phương trình vô nghiệm');
        }
    }
    else {
        //Tinh delta
        const delta = Math.pow(b, 2) - 4 * a * c;
        //ktra delta (=0,<0,>0)
        if (delta < 0) {
            console.log(`Phương trình vô nghiệm`);



        } else if (delta == 0) {
            console.log(`Phương trình có nghiệm kép x= -(b/2a)`);
        } else if (delta > 0) {
            x1 = (-b + Math.sqrt(delta)) / (2 * a);
            x2 = (-b - Math.sqrt(delta)) / (2 * x);
            console.log(`Phương trình có 2 nghiệm phân biệt`);
        }

        //in ra ket qua

    }
}
//giaiPhuongTrinhBac2(1,2,3)



//1. tinh nam nhuan
function tinhnamNhuan(year) {
    return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}
let year = 2032;
if (tinhnamNhuan(year)) {
    console.log(year + ' là năm nhuận ');

} else {
    console.log(year + ' không phải là năm nhuận');
}
// 2.Toán Can Chi !!!
function toanCanChi(year) {
    const can = ['Canh', 'Tân', 'Nhâm', 'Quý', 'Giáp', 'Ất', 'Bính', 'Đinh', 'Mậu', 'Kỉ'];
    const chi = ['Thân', 'Dậu', 'Tuất', 'Hợi', 'Tí', 'Sửu', 'Dần', 'Mão', 'Thìn', 'Tỵ', 'Ngọ', 'Mùi'];
    const canIndex = year % 10;
    const chiIndex = year % 12;

    return (`${can[canIndex]} ${chi[chiIndex]}`);
}

console.log(toanCanChi(2005));
// 3.Nhập vào ngày, tháng, năm-> in ra thứ trong tuần của ngày đó
function getInThutrongTuan(ngay, thang, nam) {
    const date = new Date(nam, thang - 1, ngay);
    const tenThu = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
    return tenThu[date.getDay()];
}
const tenThu = getInThutrongTuan(4, 8, 2025);
console.log(`Ngày 4/8/2025 là ${tenThu}`);

// 4.Tìm ước chung lớn nhất
function UCLN(a, b) {
    console.log(`Tim UCLN cua ${a} va ${b}`);

    while (b != 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    console.log(`UCLN la: ${a}`);
    return a;
}
// 5.Tìm bội chung nhỏ nhất
function BCNN(a, b) {
    return (a * b) / UCLN(a, b);
}
const a = 12;
const b = 20;
console.log(`BCNN của ${a} và ${b} là: ${BCNN(a, b)}`);
// 6. Nhập vào 1 số -> in ra dãy số nguyên tố tương ứng (2 3 5 7 11)
function laSoNguyenTo(n) {
    if (n < 2) {
        return false;
    }
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i <= 0) {
            return false;
        }
    }
    return true;
}
function InDaySoNguyenTo(n) {
    console.log(`in ${n} so nguyen to dau tien: `);
    const dem = 0;
    const so = 2;
    if (dem < n) {
        {
            if (laSoNguyenTo(so)) {
                console.log(so);
                dem++
            }
        }
    }
    so++
}


//ban phim
const keys = document.querySelectorAll('.key');

keys.forEach(key => {
    key.addEventListener('mousedown', () => {
        key.classList.add('active');
    });
    key.addEventListener('mouseup', () => {
        key.classList.remove('active');
    });
    key.addEventListener('mouseleave', () => {
        key.classList.remove('active');
    });
});


