let i1 = document.querySelector('.t1')
let i2 = document.querySelector('.t2')
let i3 = document.querySelector('.t3')
let bt = document.querySelector('.bt')

bt.onclick = function() {
    let oylik = i2.value * i3.value
    let avans = (oylik / 100) * 40
    let daromat = (oylik / 100) * 12
    let pensiya = (oylik / 100) * 1
    let oxirgi = oylik - (avans + daromat + pensiya)
    let sof_d = avans + oxirgi
    let soat8 = i2.value / 8
    let res = document.querySelector('#res')
    res.innerHTML += `
            <tr>
                <td>${i1.value}</td>
                <td>${i2.value}</td>
                <td>${i3.value}</td>
                <td>${oylik}</td>
                <td>${avans}</td>
                <td>${daromat}</td>
                <td>${pensiya}</td>
                <td>${oxirgi}</td>
                <td>${sof_d}</td>
                <td>${soat8}</td>

            </tr> 
            `
}