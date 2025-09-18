
let arr = [];
let obb;
function add(){
  let name = document.getElementById("name").value;
  let price = document.getElementById("price").value;
  let quantity = document.getElementById("quantity").value;

   obb =
   { name1:name,
     price:price,
      quantity:quantity };
  arr.push(obb);
  const index = arr.length - 1;


  document.getElementById("tbody").innerHTML += `
    
          <td>${obb.name1}</td>
          <td>${obb.price}</td>
          <td>${obb.quantity}</td>
          <td><button onclick="delItem(${index})">Delete Phone</button></td>
      </tr>
  `;

  console.clear();
  // console.table(arr);
}

function delItem(index){
  arr.splice(index, 1);
  document.getElementById("tbody").innerHTML = arr.map((item,i)=>`
    <tr>
      <td>${item.name1}</td>
      <td>${item.price}</td>
      <td>${item.quantity}</td>
      <td><button onclick="delItem(${i})">Delete Phone</button></td>
    </tr>
  `).join("");
}

function edit(){
  let num=prompt("ادخل رقم الهاتف المراد تعديل بيناته")
  let name2=prompt("ادخل الاسم الجديد")
  let price2=prompt("ادخل السعر الجديد")
  let quantity2=prompt("ادخل الكمية ")
  let con=num-1;
  console.log(arr[con])

arr[con]={
name1:name2,
price:price2,
quantity:quantity2,
}
  document.getElementById("tbody").innerHTML = arr.map((item,i)=>`
    <tr>
      <td>${item.name1}</td>
      <td>${item.price}</td>
      <td>${item.quantity}</td>
      <td><button onclick="delItem(${i})">Delete Phone</button></td>
    </tr>
  `).join("");
}


