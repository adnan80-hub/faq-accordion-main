let plus_faq = document.querySelectorAll(".plus-faq");
let page_faq = document.querySelectorAll(".first-faq");


plus_faq.forEach((ele, ind) => {
    ele.addEventListener("click", function (e) {
        if (page_faq[ind].classList.contains("height-50")) {
            page_faq[ind].classList.remove("height-50")
            page_faq[ind].classList.add("height-150");
            plus_faq[ind].src = "assets/images/icon-minus.svg";
        } else {
            page_faq[ind].classList.remove("height-150");
            page_faq[ind].classList.add("height-50")
            plus_faq[ind].src = "assets/images/icon-plus.svg";
        }
    })
})

