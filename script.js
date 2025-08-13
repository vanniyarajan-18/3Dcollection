const form = document.getElementById("formin");
const nam = document.getElementById("name");
const addr = document.getElementById("Addr");
const subj = document.getElementById("subj");
const msg = document.getElementById("msg");

var use1 = document.getElementById("use1");
var use2 = document.getElementById("use2");
var use3 = document.getElementById("use3");
var use4 = document.getElementById("use4");

var mail1 = document.getElementById("mail1");
// var mail2 = document.getElementById("mail2");

var sub1 = document.getElementById("sub1");


// nam.addEventListener("onfocus", function() {
//   document.getElementById("msgbox").style.display = "block";
// });
// nam.addEventListener("onblur", function () {
//   document.getElementById("msgbox").style.display = "none";
// });

// addr.addEventListener("onfocus", function() {
//   document.getElementById("msgbox").style.display = "block";
// });
// addr.addEventListener("onblur", function () {
//   document.getElementById("msgbox").style.display = "none";
// });

function valitation() {
  isvalid = true;
  const nam = document.getElementById("name").value;
  const addr = document.getElementById("Addr").value;

  if (!nam) {
    use2.classList.remove("success");
    use1.classList.add("error");
    use2.style.display = "none";
    use1.style.display = "block";
  } else {
    use1.classList.remove("error");
    // use2.classList.add("success");
    use1.style.display = "none";
    // use2.style.display = "block";
    isvalid = false;
  }

  if (nam.length >= 8 && 15 >= nam.length) {
    use2.classList.add("success");
    use3.classList.remove("error");
    use3.style.display = "none";
    use2.style.display = "block";
  } else {
    use3.classList.add("error");
    // use2.classList.remove("success");
    use2.style.display = "none";
    // use3.style.display = "block";
    isvalid = false;
  }

  if (!addr) {
    // mail2.classList.remove("success");
    mail1.classList.add("error");
    // mail2.style.display = "none";
    mail1.style.display = "block";
    // alert("Error");
  } 
  else {
    mail1.classList.remove("error");
    // mail2.classList.add("success");
    mail1.style.display = "none";
    // mail2.style.display = "block";
    // alert("success");
    isvalid = false;
  }

  const subj = document.getElementById("subj").value;

  if (!subj) {
    // mail2.classList.remove("success");
    sub1.classList.add("error");
    // mail2.style.display = "none";
    sub1.style.display = "block";
    // alert("Error");
  } 
  else {
    sub1.classList.remove("error");
    // mail2.classList.add("success");
    sub1.style.display = "none";
    // mail2.style.display = "block";
    // alert("success");
    isvalid = false;
  }
}

form.addEventListener("keyup", () => {
  document.getElementById("msgbox").style.display = "block";
  valitation();

  
});

form.addEventListener("submit", function (e) {
 e.preventDefault();
 var img1=document.getElementById("img1");
 var img2=document.getElementById("img2");
     if (nam.value && addr.value && subj.value) {
       console.log('yes');
       img2.classList.add('d-none');
      img1.classList.remove('d-none');
      img1.classList.add('d-block');


    } else {
      console.log('no')
      img1.classList.add('d-none');
        img2.classList.remove('d-none');
        img2.classList.add('d-block');


    }
});

// function noti(){
// if(!valitation){
//   console.log("dsd");
// }
// else{
//   console.log("hdfg");
// }}
// const count=document.querySelectorAll(".count")
// const speed=97;
// count.forEach((counter)=>{
//   function updata(){
//     const target = Number(counter.getAttribute("data-bs-target"))
//  const count =Number(counter.innerText)
//  const inc =target/speed;
//  if(count < target){
//   counter.innerText = Math.floor(inc + count)
//   setTimeout(updata,1)
//  }else{
//    counter.innerText = target
//  }
//   }
//   updata()
 
// })

  let upto = 0;
        let counts = setInterval(updated, 10);

        function updated() {
            let count = document.getElementById("counter");
            count.innerHTML = ++upto;
            if (upto === 70) {
                clearInterval(counts);
            }
        }

        
  let uptoo = 0;
        let count = setInterval(update, 10);

        function update() {
            let counts = document.getElementById("counters");
            counts.innerHTML = ++uptoo;
            if (uptoo === 100) {
                clearInterval(count);
            }
        }



